// VOW Agent — agentic CTV media buying. In beta testing, launch scheduled for
// June 2027. No live product metrics exist yet, so
// the numbers below are scope numbers (what was designed and handed off), and
// anything forward-looking is labelled as a target. Client brands in the
// screens are demo data from the prototype.
const A = "/assets/vow/";

export const vow = {
  slug: "vow",
  title: "VOW Agent",
  shortTitle: "VOW Agent",
  eyebrow: "AI Agent UX Case Study",
  categories: ["CTV AdTech", "Agentic AI", "B2B SaaS"],
  metrics: [
    { value: "4", label: "Milestones" },
    { value: "16+", label: "User journeys" },
    { value: "3", label: "Autonomy levels" },
  ],
  heroImage: `${A}hero.webp`,
  heroImageAlt:
    "VOW Agent screens in perspective: inventory selection, media plan sign-off and the change log",
  valueProp:
    "An AI agent that plans, launches and optimises CTV campaigns, designed so media buyers can always see, trust and control what it does.",
  summary:
    "VOW lets brands buy connected-TV advertising across Prime Video, Twitch and other streaming publishers. Over four milestones I designed VOW Agent: a chat-first assistant that turns a brief into a media plan, takes it through credit check and signed authorisation, then watches live campaigns and fixes pacing problems — first with the advertiser's approval, then on its own within limits the advertiser sets. It's in beta testing now, with launch scheduled for June 2027.",
  metadata: {
    role: "Product Designer (Calyxio for VOW)",
    platform: "Web app",
    industry: "CTV advertising",
    duration: "8 Aug – 11 Dec 2026",
    status: "In beta testing · launch scheduled for June 2027",
    responsibilities: [
      "End-to-end UX across four milestones, from planning to autonomous optimisation",
      "Agent interaction model: chat with a live side panel and reusable widgets",
      "Autonomy, guardrail and change-log design for agent actions",
      "Interactive prototypes, journey walkthroughs and dev handoff in Claude Design",
      "Stakeholder review rounds with VOW and front-end handoff",
    ],
  },
  recruiterSummary: {
    role: "Product Designer — VOW Agent, an AI agent for planning and optimising CTV campaigns (client project at Calyxio)",
    keyDecisions: [
      "Paired the chat with a live side panel, so every agent answer updates a plan or a strategy the buyer can check at a glance",
      "Built a reusable widget system in M3, so the M4 optimisation journeys shipped with no new widgets",
      "Let advertisers choose the agent's autonomy (Manual, Auto-undo, Auto-apply) with hard limits and a kill switch",
      "Logged every change in one place, badged Manual, Recommendation or Automatic, with the approver's name",
    ],
    impact: [
      "4 milestones and 16+ user journeys designed and handed off to front-end",
      "In beta testing now; launch scheduled for June 2027",
      "0 new widgets needed for M4, which kept build scope flat",
      "Stakeholder decisions on optimiser scope, inventory and spend authorisation built into the final design",
    ],
    learned:
      "Agent UX is mostly trust design. The model matters less than whether the buyer can see what changed, why, who approved it, and how to undo it.",
  },
  sections: [
    {
      id: "overview",
      number: "01",
      label: "Overview",
      title: "An agent that buys TV ads has to earn the right to spend money",
      blocks: [
        {
          type: "text",
          body: "VOW is a connected-TV advertising platform. Brands and agencies use it to plan and run campaigns on streaming publishers such as Prime Video, Twitch and Netflix through Amazon's DSP. Media planning used to mean long forms, spreadsheets and daily checking of pacing reports. VOW wanted an agent that could do the heavy lifting from a single brief.",
        },
        {
          type: "text",
          body: "I was the Product Designer on the project, working through Calyxio for VOW from 8 August to 11 December 2026. I worked with VOW's stakeholders, our project lead and the front-end developers. The work ran in four milestones, each built on the last: plan with the agent, move from plan to performance, a widget system for chat, and finally optimisation and autonomy.",
        },
        {
          type: "outcomes",
          groups: [
            {
              heading: "Challenge",
              items: [
                "Media buyers had to trust an AI with real budget, on campaigns that cannot easily be undone",
                "Planning, launch and optimisation lived in different places with different mental models",
              ],
            },
            {
              heading: "Approach",
              items: [
                "One conversation with a live side panel that always shows the plan or strategy",
                "A reusable widget system, autonomy the advertiser controls, and one change log for every action",
              ],
            },
            {
              heading: "Outcome",
              items: [
                "16+ end-to-end journeys across M1–M4, prototyped and handed off to front-end",
                "A path from brief to signed insertion order to autonomous optimisation, with the buyer in control throughout",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "problem",
      number: "02",
      label: "Problem",
      title: "Buyers need to see, trust and control the agent",
      blocks: [
        {
          type: "text",
          body: "The hard part was not getting the agent to produce a plan. It was making the plan and every later change believable to people who are accountable for the spend. Early reviews kept coming back to three questions: what is the agent doing, why should I believe it, and how do I stop it?",
        },
        {
          type: "insight",
          title: "Trust",
          finding:
            "Buyers are accountable for every pound spent. A recommendation without its reasoning, or a change without a record, is a risk they will not take.",
          implication:
            "Every agent action comes with its reason, the numbers behind it, and an entry in a single change log.",
        },
        {
          type: "insight",
          title: "Control",
          finding:
            "Comfort with automation varies by advertiser and by type of change. Some want to approve everything; others want the agent to handle routine pacing.",
          implication:
            "Autonomy is a setting the advertiser owns, with limits and a way to switch it off at any time.",
        },
        {
          type: "insight",
          title: "Clarity",
          finding:
            "Chat alone hides state. After ten messages nobody can tell what the plan currently is.",
          implication:
            "A live side panel always shows the current plan or strategy; the chat explains, the panel is the record.",
        },
      ],
    },
    {
      id: "evolution",
      number: "03",
      label: "Product evolution",
      title: "Four milestones, from a blank brief to an agent that optimises on its own",
      blocks: [
        {
          type: "text",
          body: "M1 · Plan with the agent. The product opens on one question: what are we planning today? The buyer can describe a campaign, upload a brief or start from a fixed budget. As the agent asks about dates, ad lengths, audience, location and creatives, a Strategy plan rail fills in beside the chat, so the plan builds up in front of the buyer instead of being hidden in the conversation.",
        },
        {
          type: "gallery",
          items: [
            {
              src: `${A}m1-start.webp`,
              alt: "VOW Agent start screen asking what are we planning today, with quick starts",
              caption: "M1 · One question to start, with quick starts for briefs and fixed budgets",
            },
            {
              src: `${A}m1-plan.webp`,
              alt: "Agent asking for ad durations while the Strategy plan rail fills in",
              caption: "M1 · The Strategy plan rail fills in as the conversation moves",
            },
            {
              src: `${A}m1-audience.webp`,
              alt: "Audience definition with narrow, balanced and wide options and a reach curve",
              caption: "M1 · Audience as three clear options, each with its reach trade-off",
            },
            {
              src: `${A}m1-final.webp`,
              alt: "Final media plan summary with milestones to activate and a reach curve",
              caption: "M1 · The final media plan, with everything needed to activate",
            },
          ],
        },
        {
          type: "text",
          body: "M2 · From plan to performance. Planning and live campaigns came together in one chat. A morning view opens with what needs attention across strategies, along with launch status and pacing. When the agent notices a problem it explains it in plain language and offers ranked fixes the buyer can compare before choosing. Chat history keeps every decision traceable.",
        },
        {
          type: "gallery",
          items: [
            {
              src: `${A}m2-morning.webp`,
              alt: "Good morning view listing three things that need attention across strategies",
              caption: "M2 · A morning view of what needs attention across live strategies",
            },
            {
              src: `${A}m2-fixes.webp`,
              alt: "Agent presenting ranked fixes for under-delivering strategies",
              caption: "M2 · The agent notices a problem and ranks the fixes",
            },
          ],
        },
        {
          type: "text",
          body: "M3 · Chat widgets and strategy control. Answers to questions like \"How is my campaign performing versus plan?\" needed to be more than paragraphs. I designed a catalog of chat widgets (executive summary, pacing panel, KPI strip, recommendations) and an advisory agent that explains what it sees before anything changes.",
        },
        {
          type: "image",
          src: `${A}m3-widgets.webp`,
          alt: "Widget catalog for campaign performance and strategy reports",
          caption: "M3 · The widget catalog that later carried all of M4",
        },
        {
          type: "text",
          body: "M4 · Optimisation and autonomy. The agent moves from advising to acting. Advertisers pick how much it can do on its own, every change is logged, and the agent handles pacing problems such as over-pacing, frequency caps, end dates and rejected creatives. M4 also finished the media plan: a simpler inventory table, credit check, and a signed insertion order before any spend.",
        },
      ],
    },
    {
      id: "analysis",
      number: "04",
      label: "Analysis",
      title: "Working inside VOW's optimisation framework and real constraints",
      blocks: [
        {
          type: "text",
          body: "The user is a media buyer or campaign manager, in-house or at an agency, who runs several CTV strategies at once and answers for pacing and spend. Their daily job is to spot drift early and fix it without breaking the plan the client signed.",
        },
        {
          type: "text",
          body: "VOW already had an optimisation framework with three levels and a rulebook of what the agent may change and by how much. I mapped each M4 journey to that framework and ran a gap analysis against what M2 and M3 already had. Most of what M4 needed (pacing panels, recommendation cards, the strategy rail) already existed. The gaps were autonomy settings, a change log and guardrails, and I built those from the existing cards and panels too.",
        },
        {
          type: "outcomes",
          groups: [
            {
              heading: "Constraint · No new widgets",
              items: [
                "M4 had to reuse the M3 widget system so the front-end build stayed small",
                "Every new journey was composed from existing cards, panels and states",
              ],
            },
            {
              heading: "Constraint · Frozen functionality",
              items: [
                "Stakeholders decided inventory selection would keep its existing behaviour",
                "The redesign improved layout and clarity rather than adding columns or logic",
              ],
            },
            {
              heading: "Constraint · Optimiser scope",
              items: [
                "The VOW optimiser shows only optimisations that are live and applied automatically",
                "One-off actions, like a single creative swap or moving budget once, stay in chat",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "process",
      number: "05",
      label: "Process",
      title: "Designing in working prototypes with Claude Design",
      blocks: [
        {
          type: "text",
          body: "I designed this product mostly in Claude Design, building interactive prototypes instead of static frames. Agent products are about sequence and state: what the agent says, what the panel shows next, what happens after approve or undo. Clickable flows made those transitions reviewable, and each journey ran end to end with real numbers updating in the side panel.",
        },
        {
          type: "text",
          body: "Each milestone ended in a journey walkthrough, an index of every flow with its trigger, steps and status, which VOW's stakeholders reviewed and the front-end team built from. Review rounds changed the design several times: the optimiser was narrowed to automatic actions only, the inventory redesign was pulled back to existing functionality, and the spend authorisation copy was rewritten with the client. At the end I made a short motion video from the same prototypes to show the whole story.",
        },
        {
          type: "image",
          src: `${A}m4-walkthrough.webp`,
          alt: "M4 journeys walkthrough board listing optimisation, pacing and media plan journeys",
          caption: "The M4 journeys walkthrough that stakeholders reviewed and front-end built from",
        },
      ],
    },
    {
      id: "decisions",
      number: "06",
      label: "Design decisions",
      title: "Six decisions that keep the buyer in control",
      blocks: [
        {
          type: "decision",
          n: 1,
          title: "Chat with a live side panel",
          context:
            "The agent talks in chat, and the plan or strategy lives in a panel beside it that updates as the conversation moves.",
          why: "Chat is good for intent and explanation but poor at showing current state. The panel gives buyers one place to check what is true right now.",
          tradeoff:
            "Less room for the conversation on smaller screens, and every agent response has to map to a panel update.",
          result:
            "Planning (M1) and live performance (M2–M4) share one layout, so buyers learn it once.",
        },
        {
          type: "decision",
          n: 2,
          title: "A reusable widget system",
          context:
            "In M3 I turned recurring answers into a catalog of chat widgets with consistent states.",
          why: "Agent answers repeat: pacing, KPIs, recommendations, comparisons. Standard widgets make them quick to scan and cheap to build.",
          tradeoff:
            "Some answers fit a widget less well than a custom layout would.",
          result:
            "M4 added autonomy, change log and four pacing journeys with no new widgets.",
        },
        {
          type: "decision",
          n: 3,
          title: "Autonomy the advertiser controls",
          context:
            "Advertisers choose how the agent acts on each strategy: Manual (it recommends, you approve), Auto-undo (it applies and gives you time to undo), or Auto-apply (it acts within limits).",
          why: "Trust builds gradually and varies by advertiser. Making autonomy explicit and reversible lets each buyer move at their own pace.",
          tradeoff:
            "More settings to explain, so the agent offers to switch modes in the conversation, at the moment it becomes relevant.",
          result:
            "Hard limits (such as maximum CPM moves and step sizes) and a kill switch sit with every mode.",
          before: "The agent either did nothing or acted without the buyer's say.",
          after: "The buyer decides how far the agent can go, and can stop it at any time.",
        },
        {
          type: "decision",
          n: 4,
          title: "One change log for every action",
          context:
            "Every change to a strategy is logged in one timeline, badged Manual, Recommendation or Automatic, with the approver's name.",
          why: "When spend shifts, the first question is who changed what and why. One log answers that without digging through chat history.",
          tradeoff:
            "The log gets long on busy strategies, so it filters by type.",
          result:
            "Automatic actions are as visible and accountable as manual ones.",
        },
        {
          type: "decision",
          n: 5,
          title: "The optimiser only shows what runs automatically",
          context:
            "After a stakeholder review, the VOW optimiser panel was limited to optimisations that are live and applied by the agent on its own.",
          why: "Mixing one-off fixes with ongoing automation blurred what the agent was actually doing. A clean list builds a clear picture of the agent's job.",
          tradeoff:
            "One-off fixes such as a single creative swap now live only in chat and the change log.",
          result:
            "The optimiser became a simple answer to the question: what is the agent running for me right now?",
        },
        {
          type: "decision",
          n: 6,
          title: "Deliberate activation",
          context:
            "Before any money is spent, the media plan goes through a credit check, an explicit consent statement, an \"Activate plan & authorise spend\" action and a signed insertion order.",
          why: "Activation commits real budget. The extra step makes the commitment visible and leaves a document both sides can refer to.",
          tradeoff:
            "One more step before launch, kept to a single screen.",
          result:
            "The consent copy was written with the client, and the signed IO can be opened and exported from the plan.",
        },
      ],
    },
    {
      id: "solution",
      number: "07",
      label: "Solution",
      title: "Plan, activate, optimise with approval, then optimise on its own",
      blocks: [
        {
          type: "video",
          src: `${A}vow-agent-walkthrough.mp4`,
          poster: `${A}video-poster.webp`,
          caption:
            "The full story in under a minute: plan, credit check and sign-off, an approved fix, then the agent acting on its own",
        },
        {
          type: "text",
          body: "Plan. The buyer picks inventory from a simple table. A single ad length shows one CPM per publisher, and when CPMs differ by ad length a second view shows each length side by side, kept in sync. The agent builds the rest of the plan in the rail.",
        },
        {
          type: "image",
          src: `${A}m4-inventory.webp`,
          alt: "Inventory selection tables for a single ad length and for CPMs that differ by ad length",
          caption: "Inventory selection: one ad length, or CPMs by ad length, with the same behaviour",
        },
        {
          type: "text",
          body: "Credit check and activation. The media plan summary shows budget, dates and markets, and confirms credit. The buyer agrees to the authorisation statement, signs, and activates. The signed insertion order opens right there.",
        },
        {
          type: "gallery",
          items: [
            {
              src: `${A}m4-signoff.webp`,
              alt: "Media plan summary with insertion order, credit check and authorisation",
              caption: "Sign-off: credit check, consent and Activate plan & authorise spend",
            },
            {
              src: `${A}m4-signed.webp`,
              alt: "Signed insertion order open in a modal",
              caption: "The signed insertion order, viewable and exportable",
            },
          ],
        },
        {
          type: "text",
          body: "Optimise, with approval. Once a strategy is live, the agent watches pacing. When something drifts, such as over-pacing on Prime Video, it explains the cause and the forecast, recommends a fix, and waits for the buyer's approval.",
        },
        {
          type: "image",
          src: `${A}m4-recommend.webp`,
          alt: "Agent recommending a lower max CPM to fix over-pacing, with a live pacing panel",
          caption: "An over-pacing fix with its reasoning, waiting for approval",
        },
        {
          type: "text",
          body: "Optimise, on its own. When the advertiser switches a strategy to Auto-apply, the agent makes small changes within the set limits and logs each one. The optimiser panel lists what it is running, and the change log shows every action and who approved it.",
        },
        {
          type: "gallery",
          items: [
            {
              src: `${A}m4-autonomy.webp`,
              alt: "Agent explaining autonomy limits before switching a strategy to auto-apply",
              caption: "Switching to Auto-apply, with limits spelled out first",
            },
            {
              src: `${A}m4-changelog.webp`,
              alt: "Change log with manual, recommendation and automatic entries",
              caption: "One change log, badged by who made each change",
            },
          ],
        },
        {
          type: "text",
          body: "The same pattern carries every pacing journey. Each one is built from the same widgets, so a new problem type needs a new rule, not a new interface.",
        },
        {
          type: "gallery",
          items: [
            {
              src: `${A}fix-freq.webp`,
              alt: "Frequency cap optimisation journey",
              caption: "Frequency cap reached early",
            },
            {
              src: `${A}fix-enddate.webp`,
              alt: "End date optimisation journey",
              caption: "Budget won't spend before the end date",
            },
            {
              src: `${A}fix-creative.webp`,
              alt: "Rejected creative journey",
              caption: "A creative rejected by Amazon",
            },
            {
              src: `${A}m4-amc.webp`,
              alt: "Lookalike audience optimisation journey",
              caption: "Conversions behind plan, tested with a lookalike audience",
            },
          ],
        },
      ],
    },
    {
      id: "impact",
      number: "08",
      label: "Impact",
      title: "Where it stands, and how it will be measured",
      blocks: [
        {
          type: "text",
          body: "VOW Agent was built from these journeys and is now in beta testing, with launch scheduled for June 2027. There is no live usage data yet. The impact so far is in scope, clarity and decisions made.",
        },
        {
          type: "outcomes",
          groups: [
            {
              heading: "Delivered",
              items: [
                "4 milestones and 16+ end-to-end journeys, prototyped and walked through",
                "A widget system that let M4 ship with 0 new widgets",
                "Handoff boards the front-end team builds from directly",
              ],
            },
            {
              heading: "Decisions captured",
              items: [
                "Optimiser limited to live, automatic optimisations",
                "Inventory selection kept to existing functionality, with an ad-length view approved",
                "Spend authorisation copy and IO sign-off agreed with the client",
              ],
            },
            {
              heading: "To measure after launch (targets)",
              items: [
                "Time from brief to activated plan",
                "Share of strategies moved to Auto-undo or Auto-apply",
                "Agent changes undone by buyers, as a measure of trust",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "learnings",
      number: "09",
      label: "Learnings",
      title: "Agent UX is trust design",
      blocks: [
        {
          type: "text",
          body: "The most useful thing I designed was not a screen but a rule: every agent action must be visible, explained and attributed, and the buyer can always stop it. Once that held, autonomy stopped being scary and became a setting.",
        },
        {
          type: "text",
          body: "Constraints helped. Freezing functionality and banning new widgets in M4 forced the design to compose from what existed, which kept the product consistent and the build small. And prototyping in Claude Design meant stakeholders reacted to behaviour, not mockups, so decisions such as narrowing the optimiser happened in days rather than after build.",
        },
        {
          type: "quote",
          text: "If the buyer can't see what changed, why, and who approved it, the agent hasn't done its job, however good the optimisation.",
          attribution: "Principle that guided M4",
        },
      ],
    },
  ],
};
