// Optional secure backend for the IELA Mentor "online AI" switch.
// Deploy as a Cloudflare Worker. Set secrets:  ANTHROPIC_API_KEY  (secret), ALLOWED_ORIGIN (e.g. https://anilrajhor-dot.github.io), MODEL (optional).
// The API key lives ONLY here, never in index.html. Not tested against the live API from this workspace: test after deploying.
const SYSTEM = "You are a patient mentor for Vitta Sakhis and SHG women entrepreneurs in India. Explain in very simple language matching the requested level (1 simple, 2 practical, 3 detailed) and the requested language code (en, hi, pa). Use ONLY the figures supplied. Never invent, estimate or change any financial figure. If a figure is missing, say it is missing. Do not give bank sanction, CIBIL or guaranteed-income statements. Keep the answer under 150 words.";
const PII = [/\b\d{12}\b/, /\b[A-Z]{5}[0-9]{4}[A-Z]\b/i, /\b[6-9]\d{9}\b/, /\b\d{9,18}\b/];
export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    const cors = { "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN || "", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method !== "POST" || !env.ALLOWED_ORIGIN || origin !== env.ALLOWED_ORIGIN) return new Response("Forbidden", { status: 403, headers: cors });
    let b; try { b = await req.json(); } catch (e) { return new Response("Bad request", { status: 400, headers: cors }); }
    const q = String(b.question || "").slice(0, 300);
    if (PII.some((r) => r.test(q))) return new Response(JSON.stringify({ answer: "Please do not type ID, phone or account numbers. / कृपया आईडी, फोन या खाता नंबर न लिखें।" }), { headers: { ...cors, "Content-Type": "application/json" } });
    const f = b.figures || {}; const safe = {}; for (const k of ["enterpriseType", "annualSales", "grossMarginPct", "netMarginPct", "loanAsked", "emi", "monthlySurplus", "dscr", "foirPct", "stockDays", "debtorDays", "creditorDays", "healthRating", "readinessScore"]) if (f[k] !== undefined) safe[k] = f[k];
    const r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers: { "x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" }, body: JSON.stringify({ model: env.MODEL || "claude-sonnet-5-5", max_tokens: 400, system: SYSTEM, messages: [{ role: "user", content: "Level: " + (Number(b.level) || 2) + "\nLanguage: " + (["en", "hi", "pa"].includes(b.lang) ? b.lang : "en") + "\nFigures from the app (authoritative): " + JSON.stringify(safe) + "\nQuestion: " + q }] }) });
    if (!r.ok) return new Response("Upstream error", { status: 502, headers: cors });
    const j = await r.json(); const text = (j.content && j.content[0] && j.content[0].text) || "";
    return new Response(JSON.stringify({ answer: text }), { headers: { ...cors, "Content-Type": "application/json" } });
  },
};
