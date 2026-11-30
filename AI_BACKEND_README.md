# Optional online AI for the Mentor

The app works fully offline. The online AI is an optional extra and needs a server you control, so the API key is never in `index.html`.

1. Create a free Cloudflare account, then Workers > Create > paste `ai-backend-worker.js`.
2. Settings > Variables: add secret `ANTHROPIC_API_KEY`, variable `ALLOWED_ORIGIN` = `https://anilrajhor-dot.github.io` (your GitHub Pages origin), optional `MODEL`.
3. Deploy. Copy the worker URL.
4. In the app: Smart Advisor > Mentor > "Optional online AI": paste the URL and tick the consent box.

What is sent: the typed question (max 300 characters) and about 14 summary numbers (sales, margins, EMI, DSCR, FOIR, days, ratings). Never names, Aadhaar, PAN, mobile, bank or address. The worker also rejects questions that look like ID or phone numbers.
If the server is off or fails, the app shows the offline answer instead.
Status: written but NOT tested against the live API from this workspace. Please test once after deploying.
