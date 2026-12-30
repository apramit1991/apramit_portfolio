// Questions offered before a conversation starts. `label` becomes the visitor's
// message; `key` routes directly to responses.js (no keyword matching).
export const START_PROMPTS = [
  { key: "why-hire", label: "Why should we hire him?" },
  { key: "best-project", label: "What’s his strongest project?" },
  { key: "failures", label: "What was his toughest call?" },
  { key: "team-leadership", label: "How does he lead a team?" },
  { key: "availability", label: "When could he start?" },
];

// Typed and sent for the visitor when they press "Why hire me?" on the home page.
export const HIRE_PROMPT = { key: "recruiter-summary", label: "Why should I hire Apramit?" };
