export const NAV = [
  { label: "Product", items: [
    { href: "/product/answer-engine", title: "Answer Engine", desc: "Instant, sourced replies to any buyer question" },
    { href: "/product/questionnaire-autopilot", title: "Questionnaire Autopilot", desc: "Finish RFPs and security reviews in minutes" },
    { href: "/product/chat-assistant", title: "Chat Assistant", desc: "Answers inside Slack and Teams threads" },
    { href: "/product/knowledge-sync", title: "Knowledge Sync", desc: "One searchable home for your company facts" },
    { href: "/product/integrations", title: "Integrations", desc: "Connect the tools your team already uses" } ] },
  { label: "Resources", items: [
    { href: "/resources/blog", title: "Blog", desc: "Playbooks for modern revenue teams" },
    { href: "/resources/guides", title: "Guides", desc: "Step-by-step setup walkthroughs" },
    { href: "/resources/help-center", title: "Help Center", desc: "Answers about using KnowNow" },
    { href: "/resources/security", title: "Security", desc: "How we protect your data" } ] },
  { label: "Company", items: [
    { href: "/company/about", title: "About", desc: "Why we are building KnowNow" },
    { href: "/company/contact", title: "Contact", desc: "Talk to a human" },
    { href: "/company/careers", title: "Careers", desc: "Help us shorten every deal cycle" } ] },
  { label: "Cool Stuff", items: [
    { href: "/cool-stuff", title: "Meet Nova", desc: "Our caped little mascot" },
    { href: "/cool-stuff#changelog", title: "Changelog", desc: "What shipped recently" } ] },
];

export type PageDef = { eyebrow: string; title: string; lead: string; blocks: { h: string; p: string; points?: string[] }[] };

export const PAGES: Record<string, PageDef> = {
  "product/answer-engine": { eyebrow: "Product", title: "Ask anything. Get a sourced answer.", lead: "KnowNow reads your own documents and replies to buyer and teammate questions in seconds, with the passage it relied on shown right beside the reply.",
    blocks: [
      { h: "Grounded in your material", p: "Every response is assembled only from the files you have added. When the knowledge base has no answer, KnowNow says so instead of guessing.", points: ["Citations on every reply", "Honest 'not found' responses", "Confidence indicator per answer"] },
      { h: "Built for speed", p: "Retrieval ranks the most relevant passages first, so reps get what they need while the call is still happening.", points: ["Full-text ranked retrieval", "Per-account isolation", "Saved answer history"] },
      { h: "Reviewable by design", p: "Past answers are stored and searchable, so a subject-matter expert can spot-check what went out and correct the source.", points: ["History of every question", "CSV export", "Source passages stored with each answer"] } ] },
  "product/questionnaire-autopilot": { eyebrow: "Product", title: "Questionnaires that finish themselves.", lead: "Paste a list of RFP, DDQ or security-review questions and receive drafted, cited answers for all of them, ready to review and export.",
    blocks: [
      { h: "Bulk drafting", p: "Submit up to 100 questions at once. Each is answered independently against your knowledge base.", points: ["Paste or upload questions", "One-click draft", "Sources shown per line"] },
      { h: "Review and export", p: "Open any completed questionnaire, read the drafted answers with their sources, and download the whole thing as CSV.", points: ["Per-question sources", "CSV download", "Re-open anytime"] },
      { h: "Where it saves time", p: "Teams stop hunting through old submissions and shared drives. The first draft already exists when the review begins.", points: ["Security reviews", "RFPs and RFIs", "Due-diligence requests"] } ] },
  "product/chat-assistant": { eyebrow: "Product", title: "Answers where conversations happen.", lead: "Bring the same knowledge base into the workspace chat your team uses so questions get settled in-thread.",
    blocks: [
      { h: "Ask in the dashboard today", p: "The Ask workspace gives every user a conversational surface over their documents, with history.", points: ["Instant replies", "Source passages", "Usage meter"] },
      { h: "Team chat connectors", p: "Slack and Teams connectors are on the roadmap. Until they ship, the dashboard and exports cover the same workflows.", points: ["Roadmap item", "Same knowledge base", "Same citations"] } ] },
  "product/knowledge-sync": { eyebrow: "Product", title: "One home for what your company knows.", lead: "Add policies, product notes, past proposals and FAQs once. KnowNow splits them into searchable passages automatically.",
    blocks: [
      { h: "Add content your way", p: "Upload text, Markdown or CSV files, or paste content straight into the library.", points: ["TXT, MD, CSV uploads", "Paste text directly", "Delete anytime"] },
      { h: "Private by default", p: "Row-level security keeps each account's library separate from every other account's.", points: ["Row Level Security", "Per-user isolation", "Server-side AI keys"] } ] },
  "product/integrations": { eyebrow: "Product", title: "Fits the stack you already run.", lead: "KnowNow is built on open building blocks so it can sit alongside your CRM, docs and chat tools.",
    blocks: [
      { h: "Available now", p: "Supabase authentication and storage, Gemini-powered answers, and Stripe-powered billing.", points: ["Email sign-in", "Stripe checkout", "CSV import and export"] },
      { h: "Coming next", p: "Direct connectors for cloud drives and team chat are planned. Tell us which matters most on the contact page.", points: ["Cloud drive sync", "Slack and Teams", "CRM sidebar"] } ] },
  "resources/blog": { eyebrow: "Resources", title: "The KnowNow blog", lead: "Short, practical notes on answering buyers faster.",
    blocks: [
      { h: "Why the first draft matters most", p: "Most questionnaire time is spent starting, not editing. A cited first draft changes the shape of the whole review." },
      { h: "Writing source documents an AI can use", p: "Short paragraphs with clear subjects retrieve better. Put one policy or fact per paragraph and name the product explicitly." },
      { h: "Spot-checking answers without slowing down", p: "Sample a few answers per questionnaire, follow their citations, and fix the underlying source rather than the single reply." } ] },
  "resources/guides": { eyebrow: "Resources", title: "Guides", lead: "Get productive in an afternoon.",
    blocks: [
      { h: "1. Build your library", p: "Open Documents, paste your security overview and product FAQ, and save them.", points: ["Aim for 5 to 10 strong sources", "One topic per document"] },
      { h: "2. Ask your first question", p: "Go to Ask, type a real buyer question, and check the cited passage." },
      { h: "3. Run a questionnaire", p: "Paste questions into Questionnaires, start the draft, review and export CSV." } ] },
  "resources/help-center": { eyebrow: "Resources", title: "Help Center", lead: "Quick answers to common questions.",
    blocks: [
      { h: "Why did I get 'nothing found'?", p: "Your documents likely do not mention the topic. Add or expand a source and ask again." },
      { h: "How are answers counted?", p: "Each question answered counts once against your monthly allowance, which resets every 30 days." },
      { h: "How do I upgrade?", p: "Open Billing in the dashboard and choose a plan. Access activates after payment is confirmed by Stripe." } ] },
  "resources/security": { eyebrow: "Resources", title: "Security at KnowNow", lead: "Your documents are yours.",
    blocks: [
      { h: "Isolation", p: "Every record is protected by Postgres Row Level Security tied to your account.", points: ["Per-user policies", "Server-validated writes"] },
      { h: "Secrets", p: "AI and service keys live only on the server and are never sent to the browser." },
      { h: "Payments", p: "Paid access is activated only after a signature-verified Stripe webhook." } ] },
  "company/about": { eyebrow: "Company", title: "We exist to shorten the wait.", lead: "Buyers ask, sellers dig through folders, deals stall. KnowNow was started to make that digging unnecessary.",
    blocks: [
      { h: "What we believe", p: "The answer already exists somewhere in your company. Software should find it, show where it came from, and get out of the way." },
      { h: "How we build", p: "We favour verifiable output over impressive demos: citations, honest gaps and deterministic usage limits." } ] },
  "company/careers": { eyebrow: "Company", title: "Careers", lead: "We are a small team and not hiring for fixed roles right now.",
    blocks: [{ h: "Say hello anyway", p: "If you love retrieval, sales tooling or crisp product design, send a note through the contact page." }] },
};

export const FAQ = [
  ["Does KnowNow make things up?", "Answers are generated only from passages found in your library. If nothing relevant is found, you are told so."],
  ["What files can I add?", "Plain text, Markdown and CSV files, or text pasted directly. PDF and cloud-drive connectors are planned."],
  ["How is my data separated from others?", "Each row is guarded by Row Level Security so queries only ever return your own data."],
  ["How does billing work?", "Choose a plan through a Stripe payment link. Your plan upgrades once Stripe confirms the payment to our server."],
  ["Can I export answers?", "Yes. Completed questionnaires download as CSV."],
];
