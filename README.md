# KnowNow

Answer engine for sales teams: knowledge library, cited Q&A, bulk questionnaire drafting, plans & billing.
Next.js 16 (webpack build) · React 19 · Tailwind 3 · Supabase · Gemini · Stripe payment links.

## Setup
1. Create a Supabase project and run `supabase/schema.sql` in the SQL editor. Enable email auth. In Authentication > URL Configuration set Site URL to your live domain and add `https://YOURDOMAIN/**` to redirect URLs. Paste `supabase/email-templates/*.html` into Authentication > Email Templates.
2. Copy `.env.example` to `.env.local` and fill it in.
3. `npm install && npm run dev`

## Stripe
Payment links: Starter $47, Plus $57, Pro $97 (set in env). Add a webhook endpoint `https://YOURDOMAIN/api/webhook/stripe` for `checkout.session.completed` and set `STRIPE_WEBHOOK_SECRET`. Plans activate only after the signature-verified webhook; plan is matched by amount paid, user by `client_reference_id`.

## Hostinger (Node.js Web App, GitHub integration)
- Framework: Next.js · Node 22 · npm
- Build: `npm run build` (runs `next build --webpack`, avoiding Turbopack native bindings)
- Start: `npm run start` · Output: `.next`
- Set every variable from `.env.example` in the Hostinger dashboard, then connect your domain in hPanel.
