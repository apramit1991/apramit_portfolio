// What a reader without JavaScript gets, which includes most AI crawlers. Run at
// build time by the staticPages plugin in vite.config.js; never sent to the browser.
// Every fact comes from src/data, so these pages can't drift from the live site.
import { renderToStaticMarkup } from "react-dom/server";

import { getCaseStudy, getNextCaseStudy } from "@/data/case-studies";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { responseMap } from "@/data/responses";
import { CaseStudy } from "@/skein/case-study";
import { Icon } from "@/skein/pieces";

const SITE = "https://apramit.in";
const PERSON = `${SITE}/#person`;
const abs = (path) => SITE + encodeURI(path);
const say = (key) => responseMap[key].text;

const INTRO = `${profile.name} is an AI product designer and UX designer based in ${profile.location}, with 12+ years of experience across enterprise SaaS, fintech, gaming and data-heavy dashboards. He designs AI agents, dashboards and complex workflows, and is open to Product Design Manager roles as well as contract and freelance work.`;

const QUESTIONS = [
  [`Who is ${profile.name}?`, "about-me"],
  ["What AI products has he designed?", "ai-experience"],
  ["Why hire him?", "why-hire"],
  ["Which industries has he worked in?", "industries"],
  ["What is his design process?", "design-process"],
  ["How does he approach dashboards?", "dashboards"],
  ["Does he build design systems?", "design-systems"],
  ["Has he led a team?", "team-leadership"],
  ["How did he move from engineering to design?", "career-story"],
  ["Which tools does he use?", "tools"],
  ["Is he available, and does he work remotely?", "availability"],
];

const results = (p) => p.metrics.map((m) => `${m.value} ${m.label.toLowerCase()}`).join(" · ");

function Projects() {
  return (
    <ul className="sk-list">
      {projects.map((p) => (
        <li key={p.id}>
          <a href={p.url}>{p.title}</a>: {p.description} ({results(p)})
        </li>
      ))}
    </ul>
  );
}

function Story({ title, children }) {
  return (
    <section className="sk-story">
      <h2>{title}</h2>
      <div className="sk-blocks">{children}</div>
    </section>
  );
}

const Contact = () => (
  <p>
    <a href={`mailto:${profile.email}`}>{profile.email}</a> · <a href={profile.linkedin}>LinkedIn</a> ·{" "}
    <a href={profile.resumeUrl}>Resume (PDF)</a>
  </p>
);

function About() {
  return (
    <main className="sk-screen">
      <article className="sk-view sk-project sk-about">
        <a href="/" className="sk-back">
          <Icon name="back" size={20} />
          Portfolio
        </a>
        <div className="sk-project-body">
          <h1 className="sk-project-title">{profile.name}</h1>
          <p className="sk-project-lead">{INTRO}</p>
          <dl className="sk-facts">
            {[
              ["Role", profile.role],
              ["Based in", `${profile.location} (works remotely)`],
              ["Open to", "Product Design Manager roles, contract and freelance"],
            ].map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <Story title="Case studies">
            <Projects />
          </Story>
          <Story title="Experience">
            <ul className="sk-list">
              {responseMap["experience-timeline"].bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <p>{say("credentials")}</p>
          </Story>
          <Story title="Questions">
            {QUESTIONS.map(([question, key]) => (
              <div key={key}>
                <h3>{question}</h3>
                <p>{say(key)}</p>
              </div>
            ))}
          </Story>
          <Story title="Colleagues">
            {profile.testimonials.map((t) => (
              <figure key={t.name}>
                <blockquote>“{t.quote}”</blockquote>
                <figcaption>
                  {t.name}, {t.role}
                </figcaption>
              </figure>
            ))}
          </Story>
          <Story title="Contact">
            <Contact />
          </Story>
        </div>
      </article>
    </main>
  );
}

const Home = () => (
  <main>
    <h1>
      {profile.name}, {profile.role}
    </h1>
    <p>{INTRO}</p>
    <h2>Case studies</h2>
    <Projects />
    <h2>Why hire Apramit?</h2>
    <p>{say("why-hire")}</p>
    <h2>Contact</h2>
    <Contact />
    <p>
      <a href="/about">More about {profile.name}</a>
    </p>
  </main>
);

const Study = ({ study }) => (
  <main>
    <CaseStudy study={study} next={getNextCaseStudy(study.slug)} upLabel="All case studies" refs={{}} />
    <nav>
      Designed by <a href="/about">{profile.name}</a>, {profile.role}. <a href="/">Portfolio</a>
    </nav>
  </main>
);

/* ---- structured data ---- */

const person = {
  "@type": "Person",
  "@id": PERSON,
  name: profile.name,
  url: `${SITE}/`,
  image: abs(profile.avatar),
  description: INTRO,
  jobTitle: [profile.role, "UX Designer"],
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Bhubaneswar", addressRegion: "Odisha", addressCountry: "IN" },
  sameAs: [profile.linkedin],
  knowsAbout: [
    "AI product design",
    "AI agent UX",
    "UX design",
    "Product design",
    "Dashboard and analytics UX",
    "Enterprise SaaS UX",
    "Fintech UX",
    "Design systems",
  ],
  hasCredential: [
    ["Google UX Design Professional Certificate", "Google"],
    ["UXcel Product Designer", "UXcel"],
  ].map(([name, by]) => ({
    "@type": "EducationalOccupationalCredential",
    name,
    recognizedBy: { "@type": "Organization", name: by },
  })),
};
const website = {
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  url: `${SITE}/`,
  name: `${profile.name}, ${profile.role}`,
  about: { "@id": PERSON },
};
const studyData = (s) => [
  {
    "@type": "Article",
    headline: `${s.title}: ${s.eyebrow}`,
    description: s.summary,
    image: abs(s.heroImage),
    url: abs(`/case-studies/${s.slug}`),
    mainEntityOfPage: abs(`/case-studies/${s.slug}`),
    keywords: s.categories?.join(", "),
    author: { "@type": "Person", "@id": PERSON, name: profile.name, url: `${SITE}/about` },
  },
  {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: profile.name, item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: s.title, item: abs(`/case-studies/${s.slug}`) },
    ],
  },
];

/* ---- what the build asks for ---- */

export function page(path) {
  const slug = path.match(/^\/case-studies\/([\w-]+)/)?.[1];
  const study = slug && getCaseStudy(slug);
  const [body, data] = study
    ? [<Study study={study} />, studyData(study)]
    : path.startsWith("/about")
      ? [<About />, [{ "@type": "ProfilePage", url: `${SITE}/about`, mainEntity: person }]]
      : path === "/index.html" || path === "/"
        ? [<Home />, [website, person]]
        : [];
  if (!body) return null;
  return {
    html: renderToStaticMarkup(body),
    data: JSON.stringify({ "@context": "https://schema.org", "@graph": data }).replace(/</g, "\\u003c"),
  };
}

export const llms = () => `# ${profile.name}

> ${INTRO}

- [About](${SITE}/about): experience, skills, credentials and common questions
- [Resume](${abs(profile.resumeUrl)}): PDF
- [LinkedIn](${profile.linkedin})
- Email: ${profile.email}

## Case studies

${projects.map((p) => `- [${p.title}](${SITE}${p.url}): ${p.description} ${results(p)}`).join("\n")}

## Experience

${responseMap["experience-timeline"].bullets.map((b) => `- ${b}`).join("\n")}

## Questions

${QUESTIONS.map(([q, key]) => `### ${q}\n\n${say(key)}`).join("\n\n")}
`;
