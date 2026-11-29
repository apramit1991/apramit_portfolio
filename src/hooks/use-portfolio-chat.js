import { useCallback, useEffect, useReducer, useRef } from "react";

import { getResponder } from "@/lib/conversation-engine";
import { responseMap, fallback } from "@/data/responses";
import { getProject } from "@/data/projects";

const initialState = {
  messages: [],
  isTyping: false,
  recruiterMode: false,
};

// Conversation survives route changes in memory; sessionStorage covers hard
// refreshes and case-study deep links, so "Back to conversation" never resets.
const STORAGE_KEY = "portfolio-chat-v1";

function initState() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "null");
    if (saved?.messages?.length) {
      return { ...initialState, messages: saved.messages, recruiterMode: !!saved.recruiterMode };
    }
  } catch {
    // corrupted/blocked storage — start fresh
  }
  return initialState;
}

function reducer(state, action) {
  switch (action.type) {
    case "SEND":
      return { ...state, messages: [...state.messages, action.message], isTyping: true };
    case "RECEIVE":
      return { ...state, messages: [...state.messages, action.message], isTyping: false };
    case "RECRUITER":
      return { ...state, recruiterMode: action.on };
    case "RESET":
      return { ...initialState, recruiterMode: state.recruiterMode };
    default:
      return state;
  }
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function assistantMessage(spec) {
  return { id: crypto.randomUUID(), role: "assistant", type: spec.type || "text", at: Date.now(), ...spec };
}

// Project titles the visitor has seen in this chat, for the handoff message.
function discussedProjects(messages) {
  const ids = new Set();
  for (const m of messages) {
    (m.projectIds || []).forEach((id) => ids.add(id));
    const hit = m.source?.href?.match(/^\/case-studies\/([\w-]+)/);
    if (hit) ids.add(hit[1]);
  }
  return [...ids].map((id) => getProject(id)?.title).filter(Boolean).slice(0, 3);
}

export function usePortfolioChat() {
  const [state, dispatch] = useReducer(reducer, undefined, initState);
  const messagesRef = useRef(state.messages);
  messagesRef.current = state.messages;

  useEffect(() => {
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ messages: state.messages.slice(-40), recruiterMode: state.recruiterMode })
      );
    } catch {
      // storage full/blocked — conversation still lives in memory
    }
  }, [state.messages, state.recruiterMode]);
  // Typing flow lives in this event handler (never a mount effect) so
  // StrictMode's double-invoke can't double-post messages.
  const busyRef = useRef(false);
  const responderRef = useRef(null);

  const send = useCallback(async (text, promptKey) => {
    const clean = (text || "").trim();
    if (!clean || busyRef.current) return;
    busyRef.current = true;

    dispatch({
      type: "SEND",
      message: { id: crypto.randomUUID(), role: "user", type: "text", text: clean },
    });

    if (!responderRef.current) responderRef.current = getResponder();
    let spec;
    const started = performance.now();
    try {
      spec = await responderRef.current.respond({ text: clean, promptKey });
    } catch {
      spec = fallback; // engine failure → portfolio stays browsable
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // ~2–3s so the composer's "thinking" gradient is visible before the reply
    // lands (reduced-motion stays short — the morph is frozen for them anyway).
    // Subtract time already spent so a real LLM call (which has its own latency)
    // isn't double-delayed — scripted answers still get the full morph.
    const target = reduced ? 800 : Math.min(2200 + clean.split(/\s+/).length * 40, 3000);
    await sleep(Math.max(0, target - (performance.now() - started)));

    const handoff =
      spec.type === "handoff" ? { question: clean, context: discussedProjects(messagesRef.current) } : {};
    dispatch({ type: "RECEIVE", message: assistantMessage({ ...spec, ...handoff }) });
    busyRef.current = false;
  }, []);

  const setRecruiterMode = useCallback(
    (on) => {
      dispatch({ type: "RECRUITER", on });
      // Recruiter mode posts its summary immediately — no fake user message,
      // no typing simulation (spec: prioritize scanability over storytelling).
      if (on && !busyRef.current) {
        dispatch({ type: "RECEIVE", message: assistantMessage(responseMap["recruiter-summary"]) });
      }
    },
    []
  );

  const reset = useCallback(() => {
    if (busyRef.current) return;
    dispatch({ type: "RESET" });
  }, []);

  return { ...state, send, setRecruiterMode, reset };
}
