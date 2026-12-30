import { BackButton, Cover, plainClick } from "./pieces";

function Figure({ src, alt, caption, children }) {
  return (
    <figure className="sk-figure">
      {children || <img src={encodeURI(src)} alt={alt || caption || ""} loading="lazy" />}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

function BeforeAfter({ before, after }) {
  return (
    <div className="sk-versus">
      <div>
        <h5>Before</h5>
        <p>{before}</p>
      </div>
      <div>
        <h5>After</h5>
        <p>{after}</p>
      </div>
    </div>
  );
}

function Decision({ title, context, why, tradeoff, result, before, after }) {
  const reasons = [
    ["Why", why],
    ["Trade-off", tradeoff],
    ["Result", result],
  ].filter(([, text]) => text);
  return (
    <div className="sk-decision">
      <h4>{title}</h4>
      {context && <p>{context}</p>}
      {(before || after) && <BeforeAfter before={before} after={after} />}
      <dl>
        {reasons.map(([term, text]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Block({ block }) {
  switch (block.type) {
    case "text":
      return <p>{block.body}</p>;
    case "image":
      return <Figure {...block} />;
    case "video":
      return (
        <Figure caption={block.caption}>
          <video
            src={encodeURI(block.src)}
            poster={block.poster ? encodeURI(block.poster) : undefined}
            controls
            muted
            playsInline
            loop
            preload="none"
            aria-label={block.label || block.caption}
          />
        </Figure>
      );
    case "gallery":
      return (
        <div className="sk-gallery">
          {(block.items || []).map((item) => (
            <Figure key={item.src} {...item} />
          ))}
        </div>
      );
    case "insight":
      return (
        <div className="sk-insight">
          {block.title && <h4>{block.title}</h4>}
          <p className="sk-insight-finding">{block.finding}</p>
          {block.implication && <p>{block.implication}</p>}
        </div>
      );
    case "decision":
      return <Decision {...block} />;
    case "comparison":
      return <BeforeAfter before={block.before} after={block.after} />;
    case "quote":
      return (
        <figure className="sk-quote">
          <blockquote>“{block.text}”</blockquote>
          {block.attribution && <figcaption>{block.attribution}</figcaption>}
          {block.context && <p>{block.context}</p>}
        </figure>
      );
    case "outcomes":
      return (
        <div className="sk-outcomes">
          {(block.groups || []).map((g) => (
            <div key={g.heading}>
              <h4>{g.heading}</h4>
              <ul className="sk-list">
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
    default:
      return null;
  }
}

function Facts({ study }) {
  const m = study.metadata || {};
  const rows = [
    ["My role", m.role],
    ["Platform", m.platform],
    ["Industry", m.industry],
    ["Timeline", m.duration],
    ["Status", m.status],
  ].filter(([, value]) => value);
  return (
    <dl className="sk-facts sk-word">
      {rows.map(([term, value]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function CaseStudy({ study, next, upLabel, onUp, onNext, refs }) {
  return (
    <article ref={refs.project} aria-labelledby="study-title" className="sk-view sk-project">
      <Cover study={study} innerRef={refs.hero} className="sk-hero" alt={study.heroImageAlt} eager />
      <BackButton className="sk-word" onClick={onUp}>
        {upLabel}
      </BackButton>
      <div className="sk-project-body">
        <h1 id="study-title" ref={refs.projectTitle} tabIndex={-1} className="sk-project-title sk-word">
          {study.title}
        </h1>
        <p className="sk-project-lead sk-word">{study.valueProp}</p>
        <dl className="sk-metrics sk-word">
          {study.metrics.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
        <Facts study={study} />

        <section className="sk-story sk-word">
          <h2>Summary</h2>
          <div className="sk-blocks">
            <p>{study.summary}</p>
            <h4>Key decisions</h4>
            <ul className="sk-list">
              {study.recruiterSummary.keyDecisions.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <h4>What I learned</h4>
            <p>{study.recruiterSummary.learned}</p>
          </div>
        </section>

        {study.sections.map((s) => (
          <section key={s.id} id={s.id} className="sk-story sk-word">
            <h2>{s.label}</h2>
            <div className="sk-blocks">
              <h3>{s.title}</h3>
              {s.intro && <p>{s.intro}</p>}
              {s.blocks.map((b, i) => (
                <Block key={i} block={b} />
              ))}
            </div>
          </section>
        ))}

        <a
          href={`/case-studies/${next.slug}`}
          className="sk-next"
          onClick={(e) => {
            if (!plainClick(e)) return;
            e.preventDefault();
            onNext();
          }}
        >
          <Cover study={next} innerRef={refs.next} />
          <span className="sk-word">
            <span className="sk-next-label">Next case study</span>
            <span className="sk-next-title">{next.title}</span>
          </span>
        </a>
      </div>
    </article>
  );
}
