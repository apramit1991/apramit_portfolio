// Rename the agent here; every UI string below follows.
const AGENT = "Arka";

export const profile = {
  name: "Apramit Pradhan",
  monogram: "AP",
  avatar: "/assets/apramit-head-cutout-v2.webp",
  role: "AI Product Designer",
  location: "Bhubaneswar, India",
  email: "pradhan.apramit@gmail.com",
  whatsapp: "918879795095", // wa.me format: country code + number, no "+"
  linkedin: "https://www.linkedin.com/in/apramit-pradhan/",
  resumeUrl: "/assets/Apramit-Pradhan-Resume.pdf",
  classicUrl: "/classic.html",
  availability: "Open to Product Design Manager roles · Replies within 24 hours",
  // The chat agent. Arka = Sanskrit "sun" (the -ark of Konark, Odisha); speaks about Apramit
  // in the third person, cites its sources, and hands off what it can't answer.
  agent: {
    name: AGENT,
    tagline: "AI guide to Apramit's work",
  },
  greeting: {
    title: "Hi, I'm Apramit.",
    lead: "AI Product Designer with 12+ years of experience simplifying complex workflows for enterprise teams.",
    body: `AI Product Designer with 12+ years turning complex systems into clear, scalable products across AI, enterprise SaaS and data-heavy dashboards. Ask ${AGENT}, my portfolio guide, anything about my work.`,
  },
  highlights: [
    { value: "1M+", label: "Wave 2 downloads" },
    { value: "4", label: "paying gyms on Fitlyn" },
    { value: "5+", label: "people led and mentored" },
  ],
  recruiterSummary: {
    intro: "No fluff — here's the scan-friendly version.",
    bullets: [
      "AI Product Designer · Bhubaneswar, India · open to Product Design Manager roles",
      "12+ years — enterprise SaaS, AI-driven interfaces, data-intensive dashboards",
      "Domains: fintech, gaming, agri-tech — plus CTV advertising and fitness operations",
      "Shipped at scale: Wave 2 trading app — 1M+ downloads, 4.2/5 Play Store, 150+ brokerages",
      "Fitlyn (Gym ERP): action-first dues, renewals and reminders · 4 gyms became paying customers",
      "VOW Agent (CTV AdTech, in beta, launching June 2027): AI agent for planning and optimising campaigns · 4 milestones · 16+ journeys · advertiser-controlled autonomy",
      "Specializations: complex workflow simplification · dashboard & analytics UX · AI product experiences · design systems & team alignment",
      "Tools: Figma, Adobe XD, AI workflow tools (Claude Design, ChatGPT, Claude, UX Pilot, Lovable) · front-end background (HTML/CSS/JS)",
      "Certs: Google UX Design Professional (2022) · UXcel Product Designer (2025)",
    ],
  },
  testimonials: [
    {
      name: "Suvanjeet Ojha",
      role: "Manager - AI/ML | Worked with Apramit on the same team",
      avatar: "/assets/suvanjit.png",
      quote:
        "Apramit's creativity and user-centered approach made a huge impact on our projects. His ability to solve complex UX challenges and deliver intuitive solutions was inspiring. A true team player and a pleasure to work with!",
    },
    {
      name: "Deeksha Thakur",
      role: "Product Scrum Lead | Managed Apramit directly",
      avatar: "/assets/deeksha (1).jpeg",
      quote:
        "Apramit is a key contributor to our growing team, bringing exceptional UX design skills and a keen eye for detail. He worked on multiple client and internal product design preparations using Adobe XD and Figma, delivering high-quality designs that enhanced user experiences.",
    },
    {
      name: "Sharwan Singh",
      role: "Products @Sapiens | Managed Apramit directly",
      avatar: "/assets/sharwan.jpeg",
      quote:
        "I had the privilege of working closely with Apramit Pradhan on several high-impact projects, and I can confidently say he is an exceptional UX/UI designer. Apramit has an innate ability to take complex concepts and translate them into clean, intuitive, and user-friendly designs that consistently exceeded expectations both for our team and our clients.",
    },
  ],
  ui: {
    composerPlaceholder: `Ask ${AGENT}…`,
    sendLabel: "Send message",
    typingLabel: `${AGENT} is looking through the case studies`,
    resumeButton: "Download resume (PDF)",
    chipGroupLabel: "Suggested follow-up questions",
    promptsHeader: "Try asking",
    newChat: "Start a new chat",
    imageFallbackAlt: "Screen preview unavailable — the full case study has everything.",
  },
};
