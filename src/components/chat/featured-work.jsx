import { ArrowRight } from "lucide-react";

import { goTo } from "@/lib/router";
import { projects } from "@/data/projects";

// Shown on the empty landing so the first frame always presents real work
// (not a blank canvas) in both themes. Each card is a same-tab SPA link to
// its case-study workspace.
export function FeaturedWork() {
  return (
    <section aria-label="Featured work" className="mt-5 sm:mt-6">
      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
        Featured work
      </p>
      {/* phones: compact rows (thumb left) so all three fit; sm+: three columns */}
      <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:mt-3 sm:grid-cols-3 sm:gap-4">
        {projects.map((p) => (
          <a
            key={p.id}
            href={p.url}
            onClick={(e) => goTo(p.url, e)}
            className="group flex overflow-hidden rounded-2xl border border-line bg-elevated shadow-card transition-colors hover:border-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-surface sm:flex-col"
          >
            <div className="flex w-24 shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br from-[#eef0f8] to-[#e4e7f2] p-2 dark:from-[#101b30] dark:to-[#0c1526] sm:aspect-[5/2] sm:w-auto sm:p-2.5">
              <img
                src={encodeURI(p.image)}
                alt={p.imageAlt}
                loading="lazy"
                className="max-h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex min-w-0 flex-1 flex-col px-3 py-2.5 sm:p-4">
              <p className="truncate font-mono text-[10px] uppercase tracking-[0.1em] text-accent-ink">
                {p.eyebrow}
              </p>
              <h3 className="mt-1 flex items-center gap-1.5 font-display text-[17px] font-semibold tracking-tight text-ink-1">
                {p.title}
                <ArrowRight
                  className="h-4 w-4 text-accent-ink transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </h3>
              <p className="mt-0.5 text-[13px] leading-5 text-ink-2">{p.subtitle}</p>
              <div className="mt-2 hidden flex-wrap gap-x-3 gap-y-0.5 sm:flex">
                {p.metrics.slice(0, 2).map((m) => (
                  <span key={m.label} className="whitespace-nowrap text-[12px] text-ink-3">
                    <span className="font-display font-semibold text-ink-1">{m.value}</span>{" "}
                    {m.label}
                  </span>
                ))}
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
