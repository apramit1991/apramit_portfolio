import { cn } from "@/lib/utils";
import { profile } from "@/data/profile";

// The AI guide's mark: a Sun Temple chariot wheel (Arka = "sun", the -ark of Konark). States are
// pure CSS (chat.css): idle turns slowly, thinking spins up, answering settles
// with a glint, handoff pauses the wheel and Apramit's monogram joins.
const r2 = (n) => Math.round(n * 100) / 100;
const SPOKES = Array.from({ length: 8 }, (_, i) => {
  const a = (i * Math.PI) / 4;
  return [r2(24 + 4.5 * Math.cos(a)), r2(24 + 4.5 * Math.sin(a)), r2(24 + 14 * Math.cos(a)), r2(24 + 14 * Math.sin(a))];
});
const NOTCHES = Array.from({ length: 16 }, (_, i) => {
  const a = (i * Math.PI) / 8 + Math.PI / 16;
  return [r2(24 + 15.6 * Math.cos(a)), r2(24 + 15.6 * Math.sin(a))];
});

export function AgentMark({ state = "idle", className = "" }) {
  return (
    <span aria-hidden="true" data-state={state} className={cn("agent-mark", className)}>
      <svg viewBox="0 0 48 48">
        <circle className="agent-glint" cx="24" cy="24" r="21" />
        <g className="agent-wheel" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          <circle cx="24" cy="24" r="17.5" />
          <circle cx="24" cy="24" r="14" strokeWidth="1.4" />
          {SPOKES.map(([x1, y1, x2, y2]) => (
            <line key={`${x1}-${y1}`} x1={x1} y1={y1} x2={x2} y2={y2} />
          ))}
          {NOTCHES.map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="0.9" fill="currentColor" stroke="none" />
          ))}
        </g>
        <circle cx="24" cy="24" r="4" fill="currentColor" />
      </svg>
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
