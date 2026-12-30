import { useEffect, useRef, useState } from "react";

import { getCaseStudy } from "@/data/case-studies";
import { profile } from "@/data/profile";
import { START_PROMPTS } from "@/data/prompts";
import { getProject } from "@/data/projects";
import { BackButton, Cover, followLight, Icon, plainClick } from "./pieces";

const q = encodeURIComponent;
const HELLO = "Hi Apramit,\n\nI found your portfolio and would like to talk.";

function WhatsApp({ text = HELLO }) {
  return (
    <a className="sk-button" href={`https://wa.me/${profile.whatsapp}?text=${q(text)}`} target="_blank" rel="noopener noreferrer">
      WhatsApp
    </a>
  );
}

// A bare mailto: does nothing for visitors with no mail app, so email offers
// Gmail and Outlook on the web as well.
function Email({ subject = "Hello from your portfolio", body = HELLO }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  const to = profile.email;
  const ways = [
    ["Gmail", `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${q(subject)}&body=${q(body)}`],
    ["Outlook", `https://outlook.office.com/mail/deeplink/compose?to=${to}&subject=${q(subject)}&body=${q(body)}`],
    ["Mail app", `mailto:${to}?subject=${q(subject)}&body=${q(body)}`],
  ];
  return (
    <span ref={ref} className="sk-email">
      <button type="button" className="sk-button sk-button-main" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        Email
      </button>
      {open && (
        <span className="sk-email-menu">
          {ways.map(([label, href]) => (
            <a key={label} href={href} target={label === "Mail app" ? undefined : "_blank"} rel="noopener noreferrer" onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <span className="sk-email-address">{to}</span>
        </span>
      )}
    </span>
  );
}

const Resume = () => (
  <a className="sk-button" href={profile.resumeUrl} download>
    Download resume
  </a>
);

// What the assistant can't answer goes to the real Apramit, with the question attached.
function Handoff({ msg }) {
  const [copied, setCopied] = useState(false);
  const question = msg.question || "a question that isn't covered in your portfolio";
  const seen = msg.context?.length ? `\nI'd looked at ${msg.context.join(" and ")}.` : "";
  const body = `Hi Apramit,\n\nI asked ${profile.agent.name} on your portfolio: "${question}"${seen}`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${profile.email}\n\n${body}`);
      setCopied(true);
    } catch {
      setCopied(false); // clipboard blocked: the text above can still be selected
    }
  };
  return (
    <div className="sk-pop sk-handoff">
      <blockquote>{body}</blockquote>
      <div className="sk-buttons">
        <Email subject="Question from your portfolio" body={body} />
        <WhatsApp text={body} />
        <button type="button" className="sk-button" onClick={copy}>
          {copied ? "Copied" : "Copy message"}
        </button>
      </div>
    </div>
  );
}

function Proof({ ids, onOpen }) {
  const list = (ids || []).map((id) => [getProject(id), getCaseStudy(id)]).filter(([p, s]) => p && s);
  if (!list.length) return null;
  return (
    <div className="sk-pop sk-proofs">
      {list.map(([project, study]) => (
        <a
          key={project.id}
          href={project.url}
          className="sk-proof"
          onClick={(e) => {
            if (!plainClick(e)) return;
            e.preventDefault();
            onOpen(project.url, e.currentTarget.querySelector(".sk-cover"));
          }}
        >
          <Cover study={study} />
          <span>
            <span className="sk-proof-title">{project.title}</span>
            <span className="sk-proof-text">{project.subtitle}</span>
            <span className="sk-proof-link">Open case study</span>
          </span>
        </a>
      ))}
    </div>
  );
}

function Extra({ msg, onOpen }) {
  switch (msg.type) {
    case "case-study":
      return <Proof ids={msg.projectIds} onOpen={onOpen} />;
    case "gallery":
      return (
        <div className="sk-pop sk-shots">
          {(msg.gallery || []).map((g) => (
            <figure key={g.src}>
              <img src={encodeURI(g.src)} alt={g.caption || ""} loading="lazy" />
              <figcaption>{g.caption}</figcaption>
            </figure>
          ))}
        </div>
      );
    case "metrics":
      return (
        <dl className="sk-pop sk-metrics sk-metrics-chat">
          {msg.metrics.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
      );
    case "resume":
      return (
        <div className="sk-pop sk-buttons">
          <Resume />
        </div>
      );
    case "contact":
      return (
        <div className="sk-pop sk-buttons">
          <Email />
          <WhatsApp />
          <a className="sk-button" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <Resume />
        </div>
      );
    case "recruiter-summary":
      return (
        <ul className="sk-pop sk-list">
          {profile.recruiterSummary.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      );
    case "testimonials":
      return (
        <div className="sk-pop sk-voices">
          {profile.testimonials.map((t) => (
            <figure key={t.name}>
              <blockquote>“{t.quote}”</blockquote>
              <figcaption>
                <img src={encodeURI(t.avatar)} alt="" loading="lazy" />
                <span>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      );
    case "handoff":
      return <Handoff msg={msg} />;
    default:
      return null;
  }
}

function Source({ source, onOpen }) {
  const inside = source.href.startsWith("/case-studies");
  return (
    <a
      className="sk-source"
      href={source.href}
      target={inside ? undefined : "_blank"}
      rel={inside ? undefined : "noopener noreferrer"}
      onClick={(e) => {
        if (!inside || !plainClick(e)) return;
        e.preventDefault();
        onOpen(source.href);
      }}
    >
      From {source.label}
    </a>
  );
}

// `shown` is how many words have been spoken so far; null means the whole answer.
function Answer({ msg, shown, onOpen, film }) {
  const text = shown == null ? msg.text : (msg.text || "").split(" ").slice(0, shown).join(" ");
  return (
    <div className="sk-answer">
      {text && <p>{text}</p>}
      {shown == null && (
        <>
          {msg.bullets?.length > 0 && (
            <ul className="sk-pop sk-list">
              {msg.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
          <Extra msg={msg} onOpen={onOpen} />
          {msg.type === "recruiter-summary" && film.play && (
            <button type="button" className="sk-source sk-watch" onClick={film.play}>
              {film.seen ? "Watch again" : "Hear it from Apramit"}
            </button>
          )}
          {msg.source && <Source source={msg.source} onOpen={onOpen} />}
        </>
      )}
    </div>
  );
}

// What the visitor sees while an answer is on its way. The last line only shows
// when a live answer takes longer than usual.
const STAGES = [
  [0, "Thinking"],
  [2200, "Putting the answer together"],
  [6500, "Still working on it"],
];

function Thinking() {
  const [stage, setStage] = useState(0);
  useEffect(() => {
    const timers = STAGES.slice(1).map(([ms], i) => setTimeout(() => setStage(i + 1), ms));
    return () => timers.forEach(clearTimeout);
  }, []);
  return (
    <div className="sk-thinking" aria-hidden="true">
      <span className="sk-dots">
        <i />
        <i />
        <i />
      </span>
      <span key={stage} className="sk-stage">
        <span>{STAGES[stage][1]}</span>
      </span>
    </div>
  );
}

// Three next questions the visitor hasn't asked yet (five before they start).
export function nextQuestions(messages, askedKeys) {
  const last = messages[messages.length - 1];
  const said = new Set(messages.filter((m) => m.role === "user").map((m) => m.text));
  const pool = [...(last?.prompts || []), ...START_PROMPTS];
  const seen = new Set(["recruiter-summary"]);
  return pool
    .filter((p) => {
      if (seen.has(p.key) || askedKeys.has(p.key) || said.has(p.label)) return false;
      seen.add(p.key);
      return true;
    })
    .slice(0, messages.length ? 3 : 5);
}

export function Chat({ messages, isTyping, speaking, busy, askedKeys, draft, onDraft, onAsk, onBack, onOpen, film, refs }) {
  const talking = messages.length > 0;
  const chips = busy ? [] : nextQuestions(messages, askedKeys);
  const last = messages[messages.length - 1];
  return (
    <section
      ref={refs.chat}
      aria-labelledby="chat-title"
      className={`sk-view sk-chat ${talking ? "is-talking" : ""}`}
      onPointerMove={(e) => {
        const pill = e.target.closest(".sk-chip, .sk-proof, .sk-button, .sk-send");
        if (pill) followLight(e, pill);
      }}
    >
      <BackButton className="sk-say" onClick={onBack} />
      <div aria-hidden="true" className="sk-chat-top" />
      <div className={talking ? "sk-hidden" : "sk-chat-intro sk-say"}>
        <h1 id="chat-title" className="sk-display">
          So, why hire Apramit?
        </h1>
        <p>
          I’m {profile.agent.name}, his AI guide. Ask me the tough questions and I’ll show you the work behind the answers.
        </p>
      </div>
      {talking && (
        <div ref={refs.log} tabIndex={0} role="region" aria-label="Conversation" className="sk-log sk-say">
          <div className="sk-log-inner">
            {messages.map((m) =>
              m.role === "user" ? (
                <p key={m.id} className="sk-question">
                  {m.text}
                </p>
              ) : (
                <Answer key={m.id} msg={m} shown={speaking?.id === m.id ? speaking.shown : null} onOpen={onOpen} film={film} />
              )
            )}
            {isTyping && <Thinking />}
          </div>
        </div>
      )}
      <div className="sk-chat-foot">
        <div className="sk-chips">
          {chips.map((c) => (
            <button key={c.key} type="button" className="sk-chip" onClick={(e) => onAsk(c.label, c.key, e.currentTarget)}>
              {c.label}
            </button>
          ))}
        </div>
        <form
          ref={refs.form}
          className={`sk-ask ${draft.trim() ? "is-ready" : ""}`}
          onSubmit={(e) => {
            e.preventDefault();
            onAsk(draft, undefined, e.currentTarget);
          }}
        >
          <input
            ref={refs.input}
            aria-label={`Ask ${profile.agent.name} about Apramit`}
            autoComplete="off"
            maxLength={500}
            value={draft}
            onChange={(e) => onDraft(e.target.value)}
            placeholder="Ask about his work, skills or availability"
          />
          <button type="submit" className="sk-send" aria-label={profile.ui.sendLabel}>
            <Icon name="send" size={22} />
          </button>
        </form>
        <div aria-live="polite" className="sk-hidden">
          {isTyping ? "Thinking" : !busy && last?.role === "assistant" ? last.text : ""}
        </div>
      </div>
    </section>
  );
}
