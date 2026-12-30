// Data-driven project registry — add a case study here (plus entries in
// responses.js/prompts.js) and the UI needs zero changes.
export const projects = [
  {
    id: "vow",
    title: "VOW Agent",
    eyebrow: "CTV AdTech · Agentic AI · B2B SaaS",
    subtitle: "An AI agent that plans and optimises CTV campaigns",
    description:
      "Designed an AI agent that turns a brief into a signed CTV media plan, then optimises live campaigns, with autonomy the advertiser controls and every change logged. In beta; launching June 2027.",
    tags: ["CTV AdTech", "Agentic AI", "B2B SaaS"],
    metrics: [
      { value: "4", label: "Milestones" },
      { value: "16+", label: "User journeys" },
      { value: "3", label: "Autonomy levels" },
    ],
    url: "/case-studies/vow",
    ctaLabel: "Read the case study",
    image: "/assets/vow/hero.webp",
    imageAlt: "VOW Agent screens: inventory selection, media plan sign-off and change log",
  },
  {
    id: "fitlyn",
    title: "Fitlyn",
    eyebrow: "B2B SaaS · Product UX · AI Workflows",
    subtitle: "Gym ERP — action-first operations platform",
    description:
      "An action-first platform to simplify dues, renewals, communication, and reporting — using real user insights and AI-assisted workflows.",
    tags: ["B2B SaaS", "Product UX", "AI Workflows"],
    metrics: [
      { value: "4", label: "Paying gyms" },
      { value: "6", label: "Core screens designed" },
    ],
    url: "/case-studies/fitlyn",
    ctaLabel: "Read the case study",
    image: "/assets/fitlyn/desktop-mock.png",
    imageAlt: "Fitlyn desktop dashboard mockup",
  },
  {
    id: "tradeup",
    title: "Trade Up",
    eyebrow: "Fintech · Mobile Product · UX Strategy",
    subtitle: "Mobile trading, redesigned for confidence",
    description:
      "A later redesign of Wave 2, a trading app with 1M+ downloads, to simplify onboarding, portfolio visibility, and decision-making.",
    tags: ["Fintech", "Mobile Product", "UX Strategy"],
    metrics: [
      { value: "2", label: "Steps to place a trade" },
      { value: "1M+", label: "Downloads of the original app, Wave 2" },
      { value: "4.2/5", label: "Play Store rating of the original app" },
    ],
    url: "/case-studies/tradeup",
    ctaLabel: "Read the case study",
    image: "/assets/tradeup-case/hero-trade-desk.webp",
    imageAlt: "A hand holding a phone with a trading app open",
  },
];

export function getProject(id) {
  return projects.find((p) => p.id === id) || null;
}
