import { useEffect, useRef } from "react";

import { profile } from "@/data/profile";
import { PRIMARY_PROMPTS } from "@/data/prompts";
import { AgentThinking } from "./agent-mark";
import { ChatMessage } from "./chat-message";
import { FeaturedWork } from "./featured-work";
import { PromptChips } from "./suggested-prompts";

export function ChatThread({ messages, isTyping, onPrompt, scrollBoxRef, initialScrollTop, erasing = false }) {
  const endRef = useRef(null);
  const boxRef = useRef(null);
  const restoredRef = useRef(false);
  const hasActivity = messages.length > 0 || isTyping;

  // expose the scroll container so the router can save its position
  useEffect(() => {
    if (scrollBoxRef) scrollBoxRef.current = boxRef.current;
  });

  useEffect(() => {
    if (!restoredRef.current) {
      restoredRef.current = true;
      // returning from a case study: restore the saved spot instead of
      // auto-scrolling to the latest message
      if (initialScrollTop != null && boxRef.current) {
        boxRef.current.scrollTop = initialScrollTop;
        return;
      }
    }
    if (!hasActivity) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    endRef.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "end" });
  }, [messages, isTyping, hasActivity, initialScrollTop]);

  const last = messages[messages.length - 1];
  const followUps = !isTyping && last?.role === "assistant" ? last.prompts : null;

  return (
    <div ref={boxRef} className="min-h-0 flex-1 overflow-y-auto px-4 sm:px-6">
      <div className="mx-auto w-full max-w-[860px] pb-6 pt-3 sm:pt-5">
        {/* compact on purpose: all three featured projects fit the first screen */}
        <header className="mb-6">
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink-1 sm:text-4xl">
            {profile.greeting.title}
          </h1>
          <p className="mt-2 max-w-[78ch] text-[14px] leading-6 text-ink-2 sm:text-[15px] sm:leading-7">
            {profile.greeting.body}
          </p>
          <PromptChips
            className="mt-3 sm:mt-4"
            items={PRIMARY_PROMPTS}
            onSelect={onPrompt}
            disabled={isTyping}
            label="Suggested prompts"
          />
          {/* On the empty landing, show real work so the first frame is never
              a blank canvas (the top gallery-thumbnail critique). Hidden once
              a conversation starts so the thread stays clean. */}
          {!hasActivity && <FeaturedWork />}
        </header>

        <div role="log" aria-live="polite" className="space-y-6">
          {messages.map((msg, i) => (
            <ChatMessage key={msg.id} msg={msg} erasing={erasing} index={i} />
          ))}
          {isTyping && <AgentThinking />}
        </div>

        {followUps?.length > 0 && (
          <div className="mt-4 sm:pl-11">
            <PromptChips
              items={followUps}
              onSelect={onPrompt}
              label={profile.ui.chipGroupLabel}
            />
          </div>
        )}
        <div ref={endRef} aria-hidden="true" />
      </div>
    </div>
  );
}
