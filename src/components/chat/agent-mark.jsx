import { cn } from "@/lib/utils";
import { profile } from "@/data/profile";

// The AI guide's mark: the Silk orb (Arka = "sun"). Pure CSS in chat.css —
// no canvas, so it can sit next to every message. States: idle, thinking,
// answering, handoff (Apramit's monogram joins).
export function AgentMark({ state = "idle", className = "" }) {
  return (
    <span aria-hidden="true" data-state={state} className={cn("agent-mark", className)}>
      <span className="agent-halo" />
      <span className="agent-orb">
        <i className="b" />
        <i className="p" />
        <i className="r" />
        <i className="f" />
      </span>
      <span className="agent-badge">A</span>
    </span>
  );
}

// Shared "thinking" row for the thread, the Ask drawer and the rail.
export function AgentThinking({ size = "h-8 w-8" }) {
  return (
    <div className="flex items-center gap-3">
      <AgentMark state="thinking" className={size} />
      <p className="text-[14px] italic text-ink-3">{profile.ui.typingLabel}…</p>
    </div>
  );
}

// "<agent name> · AI" label above every agent message.
export function AgentLabel() {
  return (
    <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
      {profile.agent.name}
      <span className="rounded border border-line-strong px-1 py-px text-[9px] leading-none tracking-[0.08em]">
        AI
      </span>
    </p>
  );
}
