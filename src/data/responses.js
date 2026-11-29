// Scripted response map. Every fact here is verified against the live
// case studies — do not add metrics/claims that aren't in them.
// Voice: Arka, the AI guide, speaks about Apramit as "he" and only from these facts.
// Message types: text | case-study | gallery | metrics | resume | contact | recruiter-summary | handoff
// Optional `source: { label, href }` renders a "From …" chip under the answer.

export const responseMap = {
  "best-project": {
    type: "case-study",
    projectIds: ["fitlyn"],
    text: "Fitlyn, a gym ERP he designed end to end, from problem discovery through implementation alignment. It's his clearest proof that design drives revenue: the action-first platform converted 4 gym clients into paying customers. It's also where he built his AI-assisted design workflow. Here's the case study.",
    prompts: [
      { label: "How did he research it?", key: "fitlyn-research" },
      { label: "Show me the screens", key: "fitlyn-screens" },
      { label: "What was the impact?", key: "fitlyn-impact" },
      { label: "See all projects", key: "all-projects" },
    ],
  },
  "fitlyn-research": {
    type: "gallery",
    gallery: [
      { src: "/assets/fitlyn/persona-owner.png", caption: "Gym owner persona" },
      { src: "/assets/fitlyn/ia.png", caption: "Information architecture" },
    ],
    text: "Indian gym owners were running operations across registers, Excel, WhatsApp and memory, but the real problem was not knowing what needed action today. He mapped five breakdowns: membership tracking chaos, payment follow-ups, renewal leakage, scattered communication and zero reporting visibility. Then he ran three iteration studies, on action-first visibility, navigation structure, and AI usage versus product judgment.",
    source: {"label":"Fitlyn case study · Research","href":"/case-studies/fitlyn#research"},
    prompts: [
      { label: "Show me the screens", key: "fitlyn-screens" },
      { label: "What was the impact?", key: "fitlyn-impact" },
      { label: "His overall process", key: "design-process" },
      { label: "How he uses AI", key: "ai-experience" },
    ],
  },
  "fitlyn-screens": {
    type: "gallery",
    gallery: [
      { src: "/assets/fitlyn/dashboard.PNG", caption: "Dashboard — action-first command center" },
      { src: "/assets/fitlyn/memberships.PNG", caption: "Member Management" },
      { src: "/assets/fitlyn/plans.PNG", caption: "Membership Plans" },
      { src: "/assets/fitlyn/payment.PNG", caption: "Payments" },
      { src: "/assets/fitlyn/messaging.PNG", caption: "Messaging" },
      { src: "/assets/fitlyn/reports.PNG", caption: "Reports" },
    ],
    text: "Six final screens, all built around one principle: show what needs action today. The Dashboard is an action-first command center; Member Management, Plans, Payments, Messaging and Reports each close a specific operational gap he found in discovery.",
    source: {"label":"Fitlyn case study · Solution","href":"/case-studies/fitlyn#solution"},
    prompts: [
      { label: "What was the impact?", key: "fitlyn-impact" },
      { label: "The research behind it", key: "fitlyn-research" },
      { label: "Next project: Trade Up", key: "tradeup" },
      { label: "All projects", key: "all-projects" },
    ],
  },
  "fitlyn-impact": {
    type: "metrics",
    metrics: [
      { value: "40%", label: "Less manual work" },
      { value: "25%", label: "Increase in renewals" },
      { value: "60%", label: "Faster reporting" },
    ],
    text: "Fitlyn changed how gyms run day to day: owners got operational clarity and revenue visibility instead of memory and spreadsheets. The clearest signal it worked: 4 gym clients converted to paying customers.",
    source: {"label":"Fitlyn case study · Impact","href":"/case-studies/fitlyn#impact"},
    prompts: [
      { label: "Next: Trade Up", key: "tradeup" },
      { label: "Next: VOW Agent", key: "vow" },
      { label: "Why hire him?", key: "why-hire" },
      { label: "His process", key: "design-process" },
    ],
  },
  tradeup: {
    type: "case-study",
    projectIds: ["tradeup"],
    text: "Trade Up is an action-driven mobile trading experience he designed to simplify onboarding, portfolio visibility and decision-making. The core tension was making markets easier to read without reducing depth: speed mattered, but trust mattered more in the moments before action. It's live across 150+ brokerages.",
    prompts: [
      { label: "How did he approach it?", key: "tradeup-process" },
      { label: "Show me the screens", key: "tradeup-screens" },
      { label: "Industries he's covered", key: "industries" },
      { label: "All projects", key: "all-projects" },
    ],
  },
  "tradeup-process": {
    type: "gallery",
    gallery: [
      { src: "/assets/tradeup-case/aarav-persona.PNG", caption: "Aarav — retail investor persona" },
      { src: "/assets/tradeup-case/quote.png", caption: "The user quote that anchored the design" },
    ],
    text: "He started with research around one retail investor, Aarav, whose words shaped everything: \"I want to feel in control, but not overwhelmed.\" From there: flow definition, screen refinement, then validation and UAT. The two solutions he's proudest of are Quick Trade Mode, which gets you from intent to trade in 2 steps, and Smart Alerts.",
    source: {"label":"Trade Up case study · Research","href":"/case-studies/tradeup#research"},
    prompts: [
      { label: "Show me the screens", key: "tradeup-screens" },
      { label: "His overall process", key: "design-process" },
      { label: "Next: VOW Agent", key: "vow" },
    ],
  },
  "tradeup-screens": {
    type: "gallery",
    gallery: [
      { src: "/assets/tradeup-case/Market.png", caption: "Market" },
      { src: "/assets/tradeup-case/Portfolio (1).png", caption: "Portfolio" },
      { src: "/assets/tradeup-case/Watchlist.png", caption: "Watchlist" },
      { src: "/assets/tradeup-case/Rewards.png", caption: "Rewards" },
    ],
    text: "The core of the experience: Market, Portfolio, Watchlist and Rewards. Every screen balances density with readability, with enough market context to decide and never so much that it erodes confidence before action.",
    source: {"label":"Trade Up case study · Solution","href":"/case-studies/tradeup#solution"},
    prompts: [
      { label: "How did he approach it?", key: "tradeup-process" },
      { label: "Next: VOW Agent", key: "vow" },
      { label: "Dashboards & data UX", key: "dashboards" },
      { label: "All projects", key: "all-projects" },
    ],
  },
  vow: {
    type: "case-study",
    projectIds: ["vow"],
    text: "VOW Agent is an AI agent for connected-TV advertising. Over four milestones (Aug–Dec 2026) he designed how it turns a brief into a media plan, takes it through credit check and a signed insertion order, then watches live campaigns and fixes pacing problems: first with the buyer's approval, then on its own within limits the advertiser sets. The core problem was trust. Buyers need to see, trust and control an agent that spends real budget. It's in beta testing now, with launch scheduled for June 2027.",
    prompts: [
      { label: "How did he approach it?", key: "vow-approach" },
      { label: "His AI design POV", key: "ai-experience" },
      { label: "Next: Fitlyn", key: "best-project" },
      { label: "All projects", key: "all-projects" },
    ],
  },
  "vow-approach": {
    type: "text",
    text: "He paired the chat with a live side panel so the plan or strategy is always visible, built a reusable widget system in M3 so M4 shipped with no new widgets, and made autonomy a setting the advertiser owns (Manual, Auto-undo or Auto-apply) with hard limits and a kill switch. Every change lands in one change log, badged Manual, Recommendation or Automatic, with the approver's name. He designed it mostly in Claude Design as interactive prototypes, so stakeholders reviewed behaviour, not static frames. It's still in beta (launch is scheduled for June 2027), so he reports scope rather than invented metrics.",
    source: {"label":"VOW Agent case study · Design decisions","href":"/case-studies/vow#decisions"},
    prompts: [
      { label: "His AI design POV", key: "ai-experience" },
      { label: "Why hire him?", key: "why-hire" },
      { label: "All projects", key: "all-projects" },
      { label: "Contact", key: "contact" },
    ],
  },
  "all-projects": {
    type: "case-study",
    projectIds: ["vow", "fitlyn", "tradeup"],
    compact: true,
    text: "Three case studies with one through-line: he takes operationally messy domains and turns them into action-first products. VOW Agent (AI agent for CTV advertising), Fitlyn (gym operations) and Trade Up (retail trading), each grounded in real workflows, with outcomes reported honestly.",
    prompts: [
      { label: "Which is his best?", key: "best-project" },
      { label: "VOW Agent", key: "vow" },
      { label: "Trade Up", key: "tradeup" },
      { label: "Industries he's covered", key: "industries" },
    ],
  },
  industries: {
    type: "text",
    text: "He's designed across fintech (Wave 2 trading app, 1M+ downloads), gaming (casino systems and real-time operator dashboards at IGT), agri-tech (Farm2Plate at Paramount), CTV advertising (VOW Agent), fitness operations (Fitlyn), and banking, insurance and logistics at Birlasoft. The pattern: complex, data-intensive domains where clarity and speed of decision-making are the product.",
    source: {"label":"Apramit's resume","href":"/assets/Apramit-Pradhan-Resume.pdf"},
    prompts: [
      { label: "All projects", key: "all-projects" },
      { label: "Experience timeline", key: "experience-timeline" },
      { label: "Dashboards & data UX", key: "dashboards" },
      { label: "Why hire him?", key: "why-hire" },
    ],
  },
  "design-process": {
    type: "text",
    text: "Every case study follows the same six phases: Problem Discovery → UX Strategy → Information Architecture → Prototype & Exploration → Validation & Iteration → Implementation Alignment. It isn't a borrowed framework; it's how Fitlyn and Trade Up actually ran. The constant: start with what users need to act on, validate with real iteration studies, and stay involved through build.",
    prompts: [
      { label: "Fitlyn research", key: "fitlyn-research" },
      { label: "Trade Up process", key: "tradeup-process" },
      { label: "How he uses AI", key: "ai-experience" },
      { label: "Design systems", key: "design-systems" },
    ],
  },
  "ai-experience": {
    type: "text",
    text: "AI is his strongest differentiator, on both sides of the work. Designing AI products: on VOW Agent, an AI agent for CTV advertising, he made autonomy a setting the advertiser owns (Manual, Auto-undo or Auto-apply) with hard limits, a kill switch and one change log, so every agent action is visible, explained, attributed and reversible. Designing with AI: on Fitlyn he ran an AI workflow toolkit (ChatGPT, Claude, UX Pilot, Lovable) and studied where AI speeds things up and where product judgment must lead. His bar: usable, explainable, grounded in real workflow needs.",
    source: {"label":"VOW Agent case study · Design decisions","href":"/case-studies/vow#decisions"},
    prompts: [
      { label: "VOW Agent case study", key: "vow" },
      { label: "Fitlyn case study", key: "best-project" },
      { label: "His process", key: "design-process" },
      { label: "Why hire him?", key: "why-hire" },
    ],
  },
  dashboards: {
    type: "text",
    text: "Dashboards are one of his specializations, and his view is simple: a dashboard should answer \"what needs action today\", not just display data. He's applied that to Fitlyn's action-first command center, real-time casino operator dashboards at IGT, VOW Agent's morning view of what needs attention across live campaigns, and Trade Up's portfolio views, where readability had to survive real market density.",
    prompts: [
      { label: "Fitlyn dashboard screens", key: "fitlyn-screens" },
      { label: "VOW Agent case study", key: "vow" },
      { label: "Trade Up screens", key: "tradeup-screens" },
      { label: "Why hire him?", key: "why-hire" },
    ],
  },
  "why-hire": {
    type: "metrics",
    metrics: [
      { value: "12+", label: "Years experience" },
      { value: "1M+", label: "App downloads" },
      { value: "4.2/5", label: "Play Store rating" },
      { value: "3+", label: "Complex domains" },
    ],
    text: "Three reasons. He ships outcomes, not screens: 1M+ downloads, 4 paying B2B clients, measurable workflow gains. He specializes where it's hardest: complex workflows, dashboards, AI product UX and design systems. And people who've worked with him say it best: \"an innate ability to take complex concepts and translate them into clean, intuitive, user-friendly designs\" (Sharwan Singh, Products @ Sapiens).",
    prompts: [
      { label: "Recruiter mode ⚡", key: "recruiter-summary" },
      { label: "Testimonials", key: "testimonials" },
      { label: "Download resume", key: "resume" },
      { label: "Contact", key: "contact" },
    ],
  },
  "experience-timeline": {
    type: "resume",
    bullets: [
      "UI/UX Designer III · IGT (Jun 2025–Mar 2026) — casino systems, operator dashboards, real-time monitoring",
      "UI/UX Designer · Paramount Software Solutions (Jul 2023–Apr 2025) — Farm2Plate agri-tech, SAFe Agile",
      "Technical Lead · Birlasoft (Dec 2019–Jul 2023) — banking, insurance, logistics; design systems",
      "Independent Product Design Consultant (Nov 2018–Dec 2019) — ecommerce conversion",
      "Senior Software Engineer · 63 moons (May 2016–Nov 2018) — Wave 2 trading app, 1M+ downloads",
      "Software Engineer · Capgemini (Mar 2014–Apr 2016) — frontend HTML/CSS/JS",
    ],
    text: "12+ years and six roles, from engineering to design leadership:",
    prompts: [
      { label: "Credentials & awards", key: "credentials" },
      { label: "Testimonials", key: "testimonials" },
      { label: "Why hire him?", key: "why-hire" },
      { label: "Contact", key: "contact" },
    ],
  },
  testimonials: {
    type: "testimonials",
    text: "Here's what people who've worked with him say:",
    prompts: [
      { label: "Why hire him?", key: "why-hire" },
      { label: "Experience timeline", key: "experience-timeline" },
      { label: "Contact", key: "contact" },
    ],
  },
  credentials: {
    type: "text",
    text: "Certifications: UXcel Product Designer (2025), Google UX Design Professional Certificate (2022), and Certified Usability Analyst (in progress). Recognition: Young Guns Fast-Track at IIT Bombay (2022), the Farm2Plate Customer Delight award, and Star of the Month (May 2024). Foundation: B.Tech in Computer Science (2009–2013), which is why he speaks fluent engineer.",
    source: {"label":"Apramit's resume","href":"/assets/Apramit-Pradhan-Resume.pdf"},
    prompts: [
      { label: "Experience timeline", key: "experience-timeline" },
      { label: "Why hire him?", key: "why-hire" },
      { label: "Download resume", key: "resume" },
    ],
  },
  resume: {
    type: "resume",
    text: "Here's his resume: 12+ years across enterprise SaaS, AI-driven interfaces and data-intensive dashboards. He's open to Product Design Manager roles. Grab the PDF below; he usually replies within 24 hours.",
    prompts: [
      { label: "Experience timeline", key: "experience-timeline" },
      { label: "Why hire him?", key: "why-hire" },
      { label: "Contact", key: "contact" },
    ],
  },
  contact: {
    type: "contact",
    text: "He's open to Product Design Manager roles and usually replies within 24 hours. Email him at pradhan.apramit@gmail.com, message him on WhatsApp, connect on LinkedIn, or grab his resume below.",
    prompts: [
      { label: "Download resume", key: "resume" },
      { label: "Why hire him?", key: "why-hire" },
      { label: "Best project", key: "best-project" },
    ],
  },
  "agent-about": {
    type: "text",
    text: "I'm Arka, an AI guide. Arka is Sanskrit for \"sun\", the \"ark\" in Konark, Odisha's Sun Temple, near where Apramit is based. I answer from his case studies and resume, show where each answer comes from, and pass anything I can't answer to him.",
    prompts: [
      { label: "About Apramit", key: "about-me" },
      { label: "Best project", key: "best-project" },
      { label: "Contact", key: "contact" },
    ],
  },
  "about-me": {
    type: "text",
    text: "Apramit is a Lead Product Designer based in Bhubaneswar, India, with 12+ years across enterprise SaaS, AI-driven interfaces and data-intensive dashboards, in fintech, gaming and agri-tech. His one-liner: he turns complex systems into intuitive, scalable products that improve clarity, speed and decision-making. He specializes in complex workflow simplification, dashboard and analytics UX, AI product experiences, and design systems.",
    source: {"label":"Apramit's resume","href":"/assets/Apramit-Pradhan-Resume.pdf"},
    prompts: [
      { label: "His process", key: "design-process" },
      { label: "Industries", key: "industries" },
      { label: "Why hire him?", key: "why-hire" },
      { label: "Contact", key: "contact" },
    ],
  },
  "design-systems": {
    type: "text",
    text: "Design systems are one of his four specializations, and for him they're about team alignment, not just component libraries. As Technical Lead at Birlasoft he built and maintained design systems across banking, insurance and logistics products, keeping multiple teams shipping consistently. His engineering background (HTML/CSS/JS) helps him build systems developers actually adopt.",
    source: {"label":"Apramit's resume","href":"/assets/Apramit-Pradhan-Resume.pdf"},
    prompts: [
      { label: "His process", key: "design-process" },
      { label: "Experience timeline", key: "experience-timeline" },
      { label: "Why hire him?", key: "why-hire" },
    ],
  },
  availability: {
    type: "text",
    text: "He's open to Product Design Manager roles and works remote-first from Bhubaneswar, India (IST), and he's collaborated across time zones for years. He's also open to contract or freelance work, not just full-time. His notice period is roughly 60–90 days. The fastest way forward is a quick email; he usually replies within 24 hours.",
    prompts: [
      { label: "Why hire him?", key: "why-hire" },
      { label: "Download resume", key: "resume" },
      { label: "Contact", key: "contact" },
      { label: "Experience timeline", key: "experience-timeline" },
    ],
  },
  "team-leadership": {
    type: "text",
    text: "He's led and mentored teams of 5+, most formally as Technical Lead at Birlasoft, where he kept multiple product teams (banking, insurance, logistics) shipping consistently through shared design systems. Day to day that means partnering closely with PMs and engineers, aligning stakeholders around the user problem before pixels, and coaching designers on turning complex workflows into something usable. His engineering background lets him meet developers where they are, which makes that alignment far less lossy.",
    source: {"label":"Apramit's resume","href":"/assets/Apramit-Pradhan-Resume.pdf"},
    prompts: [
      { label: "Design systems", key: "design-systems" },
      { label: "Why hire him?", key: "why-hire" },
      { label: "Experience timeline", key: "experience-timeline" },
      { label: "Testimonials", key: "testimonials" },
    ],
  },
  failures: {
    type: "text",
    text: "His hardest call on VOW Agent was a tradeoff: how far the agent should act on its own. Letting it optimise freely would have been faster, but buyers won't hand real budget to an agent they can't see or stop. So autonomy became a setting the advertiser owns (Manual, Auto-undo or Auto-apply) with hard limits, a kill switch and a change log, trading some speed for trust. The cost was more settings to explain, so the agent offers to switch modes in the conversation at the moment it becomes relevant. His rule when speed and trust conflict in a decision-heavy product: protect trust.",
    source: {"label":"VOW Agent case study · Design decisions","href":"/case-studies/vow#decisions"},
    prompts: [
      { label: "VOW Agent case study", key: "vow" },
      { label: "His AI design POV", key: "ai-experience" },
      { label: "His process", key: "design-process" },
      { label: "Why hire him?", key: "why-hire" },
    ],
  },
  "career-story": {
    type: "text",
    text: "He started as a software engineer at Capgemini, then 63 moons, where he helped build the Wave 2 trading app (1M+ downloads). Writing front-end code, he kept gravitating to the \"why is this confusing?\" questions more than the \"how do I build it?\" ones, so he moved into design deliberately: an independent product-design consultancy, then design roles at Birlasoft, Paramount and IGT. That engineering foundation is now his edge: he designs systems developers actually adopt, and he speaks fluent engineer in every handoff. His working style: start with what the user needs to act on, validate with real iteration, and stay involved through build.",
    source: {"label":"Apramit's resume","href":"/assets/Apramit-Pradhan-Resume.pdf"},
    prompts: [
      { label: "Experience timeline", key: "experience-timeline" },
      { label: "Why hire him?", key: "why-hire" },
      { label: "His process", key: "design-process" },
      { label: "About Apramit", key: "about-me" },
    ],
  },
  tools: {
    type: "text",
    text: "Figma is home base for design, prototyping and dev handoff, with Adobe XD from earlier work. He uses an AI workflow toolkit (ChatGPT, Claude, UX Pilot, Lovable) where it genuinely speeds things up, and he's deliberate about where product judgment has to lead instead. Underneath is a front-end background (HTML/CSS/JS) that keeps his prototypes realistic and his handoffs buildable. Methods: workflow mapping, persona and IA work, iteration studies, and validation and UAT, all visible in the case studies.",
    prompts: [
      { label: "How he uses AI", key: "ai-experience" },
      { label: "His process", key: "design-process" },
      { label: "Design systems", key: "design-systems" },
      { label: "Fitlyn research", key: "fitlyn-research" },
    ],
  },
  greeting: {
    type: "text",
    text: "Hi, I'm Arka, Apramit's portfolio guide. Ask me about his projects, process or experience, or tap a prompt below. In a hurry? Recruiter mode gives you the 90-second version.",
    prompts: [
      { label: "Best project", key: "best-project" },
      { label: "About Apramit", key: "about-me" },
      { label: "Recruiter mode ⚡", key: "recruiter-summary" },
      { label: "Why hire him?", key: "why-hire" },
    ],
  },
  "salary-redirect": {
    type: "handoff",
    text: "Compensation is something he'd rather discuss directly once there's a fit, so I won't put a number on it. I can pass your question to him.",
    prompts: [
      { label: "Contact", key: "contact" },
      { label: "Download resume", key: "resume" },
      { label: "Why hire him?", key: "why-hire" },
    ],
  },
  "recruiter-summary": {
    type: "recruiter-summary",
    text: "No fluff — here's the scan-friendly version.",
    prompts: [
      { label: "Download resume", key: "resume" },
      { label: "Contact Apramit", key: "contact" },
      { label: "Best project", key: "best-project" },
    ],
  },
};

// Ordered — specific before generic, first match wins. Case-insensitive.
// New topics (availability/team/failures/career/tools) sit above the generic
// project/experience catch-alls so their synonyms win before broader rules.
export const keywordRules = [
  { match: /^\s*(hi|hello|hey|namaste|yo)\b/i, responseKey: "greeting" },
  { match: /salar|compensation|\bctc\b|\bpay\b|\brate\b|budget|package|expectation/i, responseKey: "salary-redirect" },
  { match: /remote|relocat|on.?site|hybrid|notice period|freelance|contract|availab|start date|when can you (start|join)|work authoriz|visa|\bwfh\b|time.?zone/i, responseKey: "availability" },
  { match: /\bfail|failure|mistake|went wrong|didn.?t work|regret|\bredo\b|trade.?off|tough(est)? (call|decision)|hard(est)? (call|decision)|weakness/i, responseKey: "failures" },
  { match: /\bteam\b|\blead(er|ing|ership)?\b|mentor|manag(e|ing|ement)|report to|\breports\b|stakeholder|cross.?functional|collaborat|work(ed|ing)? with (pm|engineer|dev|product)/i, responseKey: "team-leadership" },
  { match: /\bvow\b|\bctv\b|connected.?tv|ad.?tech|advertis|media (plan|buy)|agentic|\bagents?\b/i, responseKey: "vow" },
  { match: /fitlyn|gym|erp/i, responseKey: "best-project" },
  { match: /trade|trading|fintech|stock|invest/i, responseKey: "tradeup" },
  { match: /dashboard|analytic|data.?viz/i, responseKey: "dashboards" },
  { match: /testimonial|reference|recommend/i, responseKey: "testimonials" },
  { match: /cert|credential|award|education|degree/i, responseKey: "credentials" },
  { match: /\bai\b|artificial intelligence|machine learning|\bllm\b/i, responseKey: "ai-experience" },
  { match: /\btool|figma|adobe|\bxd\b|prototyp|hand.?off|accessib|\ba11y\b|software (do you|you use)|tech stack|methodolog/i, responseKey: "tools" },
  { match: /design system/i, responseKey: "design-systems" },
  { match: /why design|why did you (switch|move|transition)|switch(ed)? (to|from)|transition|journey|became? a designer|get into design|from engineering|engineer.*design|design.*engineer|working style|your story/i, responseKey: "career-story" },
  { match: /process|method|research|approach/i, responseKey: "design-process" },
  { match: /resume|\bcv\b|download/i, responseKey: "resume" },
  { match: /experience|career|timeline|background|history|worked/i, responseKey: "experience-timeline" },
  { match: /hire|why you|value|strength|superpower|\bfit\b/i, responseKey: "why-hire" },
  { match: /contact|email|interview|reach|call|linkedin|touch/i, responseKey: "contact" },
  { match: /industr|domain|sector/i, responseKey: "industries" },
  { match: /all projects|portfolio|everything|other project/i, responseKey: "all-projects" },
  { match: /recruiter|90 sec|summary|tl;?dr/i, responseKey: "recruiter-summary" },
  { match: /best|favou?rite|proud|project|work|case stud/i, responseKey: "best-project" },
  { match: /\barka\b|are you (a |an )?(bot|ai|real|human)|who am i (talking|speaking) to/i, responseKey: "agent-about" },
  { match: /about|who are you|yourself|bio/i, responseKey: "about-me" },
];

// Anything the agent can't answer becomes a handoff card to the real Apramit.
export const fallback = {
  type: "handoff",
  text: "That isn't in his portfolio, so I won't guess. I can pass it to him with the context of this chat.",
  prompts: [
    { label: "About Apramit", key: "about-me" },
    { label: "All projects", key: "all-projects" },
    { label: "Why hire him?", key: "why-hire" },
    { label: "Recruiter mode ⚡", key: "recruiter-summary" },
    { label: "Contact", key: "contact" },
  ],
};
