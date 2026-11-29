import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Copy, Mail } from "lucide-react";

import { getProject } from "@/data/projects";
import { profile } from "@/data/profile";
import { goTo } from "@/lib/router";
import { Avatar } from "./avatar";
import { CaseStudyCard } from "./case-study-card";
import { GalleryCard } from "./gallery-card";
import { MetricsRow } from "./metrics-row";
import { AgentLabel, AgentMark } from "./agent-mark";
import {
  ContactCard,
  RecruiterSummaryCard,
  ResumeCard,
  TestimonialsCard,
} from "./info-cards";

const primaryBtn =
  "inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-[#0b1626] transition-colors hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-elevated";
const secondaryBtn =
  "inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-line-strong px-4 py-2.5 text-sm font-semibold text-ink-1 transition-colors hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-elevated";

// Where an answer came from: a case-study section (in-app) or the resume PDF.
function SourceChip({ source }) {
  const internal = source.href.startsWith("/case-studies");
  return (
    <a
      href={source.href}
      onClick={internal ? (e) => goTo(source.href, e) : undefined}
      target={internal ? undefined : "_blank"}
      rel={internal ? undefined : "noopener noreferrer"}
      className="inline-flex min-h-[32px] items-center gap-1.5 rounded-full border border-line-strong bg-surface-2 px-3 py-1 font-mono text-[11.5px] text-ink-2 transition-colors hover:bg-surface-hover hover:text-ink-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
    >
      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      From {source.label}
    </a>
  );
}

// What the agent can't answer goes to the real Apramit, with the chat's context.
function HandoffCard({ msg }) {
  const [copied, setCopied] = useState(false);
  const question = msg.question || "a question that isn't covered in your portfolio";
  const seen = msg.context?.length ? `\nI'd looked at ${msg.context.join(" and ")}.` : "";
  const body = `Hi Apramit,\n\nI asked ${profile.agent.name} on your portfolio: "${question}"${seen}`;
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
    "Question from your portfolio"
  )}&body=${encodeURIComponent(body)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${profile.email}\n\n${body}`);
      setCopied(true);
    } catch {
      setCopied(false); // clipboard blocked — the text stays selectable below
    }
  };

  return (
    <div className="max-w-[540px] space-y-3 rounded-2xl border border-line-strong bg-elevated p-4 shadow-card">
      <div className="flex items-center gap-3">
        <Avatar className="h-9 w-9" />
        <div>
          <p className="font-display text-[15px] font-semibold text-ink-1">Ask the real Apramit</p>
          <p className="text-[12px] text-ink-3">Replies within 24 hours</p>
        </div>
      </div>
      <p className="select-all font-mono text-[12px] text-ink-2">To: {profile.email}</p>
      <blockquote className="m-0 whitespace-pre-wrap rounded-xl border border-line bg-surface-2 px-3 py-2.5 text-[14px] leading-6 text-ink-2">
        {body}
      </blockquote>
      <div className="flex flex-wrap gap-2">
        <a href={mailto} className={primaryBtn}>
          <Mail className="h-4 w-4" aria-hidden="true" />
          Email Apramit
        </a>
        <button type="button" onClick={copy} className={secondaryBtn}>
          <Copy className="h-4 w-4" aria-hidden="true" />
          {copied ? "Copied" : "Copy message"}
        </button>
      </div>
    </div>
  );
}

function RichContent({ msg }) {
  switch (msg.type) {
    case "case-study": {
      const list = (msg.projectIds || []).map(getProject).filter(Boolean);
      if (!list.length) return null; // missing project id → text-only, never crash
      return (
        <div className="space-y-4">
          {list.map((p) => (
            <CaseStudyCard key={p.id} project={p} compact={Boolean(msg.compact)} />
          ))}
        </div>
      );
    }
    case "gallery":
      return <GalleryCard items={msg.gallery} />;
    case "metrics":
      return (
        <div className="rounded-2xl border border-line bg-elevated p-5 shadow-card">
          <MetricsRow metrics={msg.metrics} />
        </div>
      );
    case "resume":
      return <ResumeCard />;
    case "contact":
      return <ContactCard />;
    case "recruiter-summary":
      return <RecruiterSummaryCard />;
    case "testimonials":
      return <TestimonialsCard />;
    case "handoff":
      return <HandoffCard msg={msg} />;
    default:
      return null;
  }
}

// A reply that just arrived plays the "answering" glint once, then rests.
function useMarkState(msg) {
  const fresh = msg.at && Date.now() - msg.at < 2000;
  const [state, setState] = useState(msg.type === "handoff" ? "handoff" : fresh ? "answering" : "idle");
  useEffect(() => {
    if (state !== "answering") return undefined;
    const t = setTimeout(() => setState("idle"), 1600);
    return () => clearTimeout(t);
  }, [state]);
  return state;
}

function AgentMessage({ msg, anim }) {
  const markState = useMarkState(msg);
  return (
    <motion.div {...anim} className="flex gap-3">
      <AgentMark state={markState} className="h-8 w-8" />
      <div className="min-w-0 flex-1 space-y-3">
        <AgentLabel />
        {msg.text && (
          <p className="max-w-[65ch] text-[15px] leading-7 text-ink-1">{msg.text}</p>
        )}
        {msg.bullets?.length > 0 && (
          <ul className="m-0 max-w-[65ch] list-none space-y-1.5 p-0">
            {msg.bullets.map((b) => (
              <li key={b} className="flex gap-2.5 text-[15px] leading-7 text-ink-2">
                <span
                  aria-hidden="true"
                  className="mt-[13px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent-strong"
                />
                {b}
              </li>
            ))}
          </ul>
        )}
        <RichContent msg={msg} />
        {msg.source && <SourceChip source={msg.source} />}
      </div>
    </motion.div>
  );
}

export function ChatMessage({ msg, erasing = false, index = 0 }) {
  const reduce = useReducedMotion();
  const anim = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 8 },
        // erasing: fade + blur + drift up, lightly staggered so the thread
        // reads as being progressively wiped before "New conversation" clears it
        animate: erasing
          ? { opacity: 0, y: -14, filter: "blur(6px)" }
          : { opacity: 1, y: 0, filter: "blur(0px)" },
        transition: erasing
          ? { duration: 0.35, ease: "easeIn", delay: Math.min(index, 8) * 0.05 }
          : { duration: 0.25, ease: "easeOut" },
      };

  if (msg.role === "user") {
    return (
      <motion.div {...anim} className="flex justify-end">
        <p className="max-w-[85%] rounded-2xl rounded-br-md bg-[var(--bubble-user-bg)] px-4 py-2.5 text-[15px] leading-7 text-[var(--bubble-user-text)] sm:max-w-[70%]">
          {msg.text}
        </p>
      </motion.div>
    );
  }

  return <AgentMessage msg={msg} anim={anim} />;
}
