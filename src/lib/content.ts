export const NAV = [
  { label: "Platform", items: [
    { href: "/product/answer-engine", title: "Answer Engine", desc: "AI that analyzes your documents and cites its evidence" },
    { href: "/product/questionnaire-automation", title: "Questionnaire Automation", desc: "AI drafts for RFPs, DDQs and security reviews" },
    { href: "/product/knowledge-base", title: "Knowledge Base", desc: "The governed source behind every answer" } ] },
  { label: "Resources", items: [
    { href: "/resources/guides", title: "Guides", desc: "Deploy KnowNow across your team" },
    { href: "/resources/help-center", title: "Help Center", desc: "Answers on usage, limits and billing" },
    { href: "/resources/security", title: "Security", desc: "How company data is protected" } ] },
];

export type PageDef = { eyebrow: string; title: string; lead: string; blocks: { h: string; p: string; points?: string[] }[] };

export const PAGES: Record<string, PageDef> = {
  "product/answer-engine": { eyebrow: "Platform", title: "AI that answers with evidence.", lead: "KnowNow analyzes your company documents, decides which passages support a response, and writes a cited answer in seconds.",
    blocks: [
      { h: "Analyzes your knowledge", p: "The AI reads your policies, product notes and past proposals and isolates the passages that bear on each question.", points: ["Passage-level analysis", "Acronym and synonym handling", "Scoped to your account"] },
      { h: "Decides what it can support", p: "When your documents do not contain the answer, KnowNow states that plainly. Unsupported claims never reach a buyer by default.", points: ["Evidence-based answers", "Clear gap reporting", "Numbered citations"] },
      { h: "Keeps reviewers in control", p: "Answers are saved with their sources, so subject-matter experts can verify what went out and strengthen the underlying document.", points: ["Searchable history", "CSV export", "Stored source passages"] } ] },
  "product/questionnaire-automation": { eyebrow: "Platform", title: "Automate the questionnaire queue.", lead: "Submit up to 100 RFP, DDQ or security review questions. AI drafts a cited response to each one, ready for expert review.",
    blocks: [
      { h: "Automates the first draft", p: "Every question is analyzed independently against your Knowledge Base, so your experts start from a draft and spend their time on judgment.", points: ["Up to 100 questions per run", "Citations on supported answers", "Gaps flagged clearly"] },
      { h: "Accelerates review", p: "Open a completed questionnaire, check each answer against its sources and export the set as CSV for the buyer's format.", points: ["Per-question sources", "CSV export", "Saved for reuse"] },
      { h: "Protects deal velocity", p: "Procurement and security reviews stop waiting on one person who remembers where the last answer lives.", points: ["Security reviews", "RFPs and RFIs", "Due diligence requests"] } ] },
  "product/knowledge-base": { eyebrow: "Platform", title: "One governed source for every answer.", lead: "Add policies, product notes and past proposals once. KnowNow structures them into passages the AI can analyze and cite.",
    blocks: [
      { h: "Ingest in minutes", p: "Upload text, Markdown or CSV files, or paste content directly. Documents become available to the AI immediately.", points: ["TXT, MD and CSV files", "Direct text entry", "Remove sources at any time"] },
      { h: "Isolated by design", p: "Database access rules separate each account's documents from every other account.", points: ["Row Level Security", "Per-account isolation", "Server-side AI credentials"] } ] },
  "resources/guides": { eyebrow: "Resources", title: "Deploy KnowNow in an afternoon.", lead: "Three steps from account creation to a reviewed, cited questionnaire.",
    blocks: [
      { h: "1. Build the Knowledge Base", p: "Add your security overview, product documentation and strongest past responses.", points: ["Start with five to ten sources", "One topic per document"] },
      { h: "2. Validate with Ask AI", p: "Ask a real buyer question and check the cited passage against what your experts would say." },
      { h: "3. Automate a questionnaire", p: "Paste the question list, generate drafts, review the citations and export to CSV." } ] },
  "resources/help-center": { eyebrow: "Resources", title: "Help Center", lead: "Direct answers on how the platform behaves.",
    blocks: [
      { h: "Why did the AI report that it found nothing?", p: "Your documents do not cover the topic. Add or expand a source, then ask again." },
      { h: "How are answers counted?", p: "Each question processed counts once against the monthly allowance, which resets every 30 days." },
      { h: "How does an upgrade take effect?", p: "Choose a plan and pay through Stripe using your account email. The new limits apply once Stripe confirms the payment." } ] },
  "resources/security": { eyebrow: "Resources", title: "Security built into the platform.", lead: "Company knowledge stays scoped to the account that added it.",
    blocks: [
      { h: "Data isolation", p: "Every customer record is protected by Postgres Row Level Security tied to the signed-in account.", points: ["Per-account policies", "Server-validated writes"] },
      { h: "Credential handling", p: "AI and service credentials remain on the server and are never sent to the browser." },
      { h: "Verified billing", p: "Paid limits activate only after a signature-verified payment notification from Stripe." } ] },
};

export const FAQ = [
  ["How does the AI decide what to answer?", "It analyzes the passages in your Knowledge Base and answers only when they support a response. Otherwise it reports the gap."],
  ["Which content can we add?", "Plain text, Markdown and CSV files, or text entered directly."],
  ["How is company data separated?", "Database access rules restrict every query to the account that owns the records."],
  ["How does billing work?", "Paid plans are monthly subscriptions through Stripe. Limits upgrade once Stripe confirms the payment."],
  ["Can we export answers?", "Yes. Questionnaires and answer history export as CSV."],
];
