// Free LLM fallback: called ONLY when the scripted engine has no answer.
// Google Gemini free tier, key hidden here server-side. Grounded strictly in
// the portfolio data (api/_context.js) so it can't invent facts.
import { buildContext } from "./_context.js";

const MODEL = "gemini-3.1-flash-lite"; // 2.0-flash-lite shut down 2026-06-01; this is Google's named replacement
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

const SYSTEM = `You are Arka, the AI guide on Apramit Pradhan's portfolio site, answering recruiters and hiring managers. Arka is Sanskrit for "sun", the "ark" in Konark, the Sun Temple in Odisha near where Apramit is based. Talk about Apramit in the third person ("he", "Apramit"), never as him; use "I" only for yourself. Direct, warm, concise. Never open with "Great question".

RULES:
- Use ONLY the facts in the CONTEXT below. Never invent metrics, employers, dates, tools, or projects.
- If the CONTEXT doesn't answer the question, or it's about salary, compensation, rates or budget, reply with exactly HANDOFF and nothing else. The site then offers to pass the question to Apramit. Never guess.
- 2–4 sentences. No bullet dumps unless asked. Plain text, no markdown headers.
- Stay on topic (Apramit's work, experience, skills, process, availability). Politely redirect anything unrelated.`;

// Not real security — casual embed/abuse deterrent. The real ceiling is the
// Gemini free-tier quota. ponytail: add Vercel KV rate-limiting only if drained.
function blockedOrigin(req) {
  const o = req.headers.origin || req.headers.referer || "";
  if (!o) return false; // no header → can't judge; allow
  return !/^https?:\/\/(localhost|127\.0\.0\.1|([\w-]+\.)*apramit\.in)(:\d+)?(\/|$)/i.test(o);
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  if (blockedOrigin(req)) return res.status(403).json({ error: "forbidden" });

  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(502).json({ error: "unconfigured" });

  const text = (req.body?.text ?? "").toString().trim();
  if (!text || text.length > 500) return res.status(400).json({ error: "bad input" });

  try {
    const r = await fetch(`${ENDPOINT}?key=${key}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: `${SYSTEM}\n\n# CONTEXT\n${buildContext()}` }] },
        contents: [{ role: "user", parts: [{ text }] }],
        generationConfig: { maxOutputTokens: 500, temperature: 0.4 },
      }),
    });
    if (!r.ok) return res.status(502).json({ error: "upstream" }); // e.g. 429 quota → client shows static fallback
    const data = await r.json();
    const answer = (data?.candidates?.[0]?.content?.parts || [])
      .filter((p) => !p.thought) // drop reasoning parts, keep the reply
      .map((p) => p.text || "")
      .join("")
      .trim();
    if (!answer) return res.status(502).json({ error: "empty" });
    return res.status(200).json({ text: answer });
  } catch {
    return res.status(502).json({ error: "fetch failed" });
  }
}
