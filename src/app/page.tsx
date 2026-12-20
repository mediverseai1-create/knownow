import Link from "next/link";
import PageShell from "@/components/PageShell";
import Mascot from "@/components/Mascot";
import Pricing from "@/components/Pricing";
import { FAQ } from "@/lib/content";

const STEPS = [["Add what you know", "Paste or upload policies, product notes and past proposals."], ["Ask or import questions", "Type one question or paste an entire questionnaire."], ["Review cited drafts", "Check the source passage, adjust, export."]];
const FEATURES = [["Sourced answers", "Every reply points to the passage it came from."], ["Questionnaire autopilot", "Draft up to 100 answers in one run."], ["Answer history", "Search everything you have ever answered."], ["Plan-based limits", "Clear monthly allowances with a live usage meter."], ["Private by design", "Row Level Security isolates every account."], ["CSV export", "Hand finished drafts to anyone."]];
const QUOTES = [["We stopped dreading security reviews. The first draft is just there.", "Maya R., Solutions Engineer"], ["Reps ask a question and get the policy paragraph with its source.", "Jon A., Sales Ops"], ["The honest 'not found' replies are why we trust it.", "Priya S., RevOps Lead"]];

export default function Home() {
  return (
    <PageShell>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-[1280px] items-center gap-6 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <h1 className="h1">The Answer Engine for Revenue Teams</h1>
            <p className="mt-8 max-w-lg text-xl leading-8 text-gray-700">Reply to buyer questions in seconds. Turn RFPs and security questionnaires into first drafts in minutes. KnowNow gives deals a faster route to yes.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/signup" className="btn btn-dark">Start Free Trial ›</Link>
              <Link href="/signup" className="btn btn-line">Sign up</Link>
              <Link href="/login" className="btn btn-line">Sign in</Link>
            </div>
          </div>
          <Mascot className="w-full" />
        </div>
      </section>

      <section className="border-y border-gray-100 bg-mist py-10">
        <p className="mb-4 text-center text-sm font-semibold uppercase tracking-widest text-gray-500">Built for teams that answer a lot of questions</p>
        <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-x-12 gap-y-3 px-6 text-xl font-bold text-gray-400">{["Sales", "Presales", "Security", "Legal", "RevOps", "Support"].map((x) => <span key={x}>{x}</span>)}</div>
      </section>

      <section className="mx-auto grid max-w-[1280px] items-center gap-12 px-6 py-24 md:grid-cols-2">
        <div className="rounded-3xl bg-magenta p-8 pt-12">
          <div className="space-y-4 rounded-t-xl bg-white p-6 shadow-xl">
            <div><b className="text-sm">Dana Cole</b><p className="text-gray-700">We&apos;re trialling the product. Do you encrypt data at rest?</p></div>
            <div><b className="text-sm">KnowNow</b><p className="text-gray-700">Yes. Customer data is encrypted at rest and in transit, per the Security Overview [1].</p></div>
          </div>
        </div>
        <div>
          <h2 className="h2">Settle rep questions in the dashboard, or soon in chat</h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">Give reps the facts they need to move a deal along. KnowNow responds with context-aware replies built from your own library, and shows exactly where each one came from.</p>
          <Link href="/product/chat-assistant" className="btn btn-dark mt-8">Explore the assistant ›</Link>
          <Link href="/pricing" className="mt-8 flex items-center justify-between rounded-2xl bg-cream p-5">
            <span><b>3x faster first drafts</b><br /><span className="text-sm text-gray-600">See what each plan includes</span></span><span className="grid h-10 w-10 place-items-center rounded-lg border border-ink">›</span>
          </Link>
        </div>
      </section>

      <section className="bg-mist py-24">
        <div className="mx-auto max-w-[1280px] px-6">
          <h2 className="h2 text-center">From blank questionnaire to cited draft</h2>
          <div className="mt-14 grid gap-6 md:grid-cols-3">{STEPS.map(([t, d], i) => <div key={t} className="card"><div className="mb-4 grid h-10 w-10 place-items-center rounded-full bg-ink font-bold text-white">{i + 1}</div><h3 className="text-xl font-bold">{t}</h3><p className="mt-2 text-gray-600">{d}</p></div>)}</div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1280px] items-center gap-12 px-6 py-24 md:grid-cols-2">
        <div>
          <h2 className="h2">Automate RFPs, DDQs and security reviews</h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">Drop in the whole list and get drafted, sourced answers for each line. Review, tweak the source if needed, and export to CSV.</p>
          <Link href="/product/questionnaire-autopilot" className="btn btn-dark mt-8">See Autopilot ›</Link>
        </div>
        <div className="card space-y-3 bg-cream">
          {["Do you perform annual penetration tests?", "How long do you retain customer data?", "Is SSO supported?"].map((q) => <div key={q} className="rounded-lg bg-white p-4"><b className="text-sm">{q}</b><div className="mt-2 h-2 w-4/5 rounded bg-gray-200" /><div className="mt-1.5 h-2 w-3/5 rounded bg-gray-200" /></div>)}
          <p className="text-xs text-gray-500">Illustration. Real answers come from your documents.</p>
        </div>
      </section>

      <section className="bg-ink py-24 text-white">
        <div className="mx-auto max-w-[1280px] px-6">
          <h2 className="h2 text-center">Everything in one calm workspace</h2>
          <div className="mt-14 grid gap-6 md:grid-cols-3">{FEATURES.map(([t, d]) => <div key={t} className="rounded-2xl border border-white/15 p-6"><h3 className="text-xl font-bold">{t}</h3><p className="mt-2 text-gray-400">{d}</p></div>)}</div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-6 py-24">
        <h2 className="h2 text-center">What teams tell us</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">{QUOTES.map(([q, a]) => <figure key={a} className="card bg-cream"><blockquote className="text-lg">“{q}”</blockquote><figcaption className="mt-4 text-sm text-gray-600">{a} <span className="text-gray-400">(illustrative)</span></figcaption></figure>)}</div>
      </section>

      <section className="bg-mist py-24" id="pricing">
        <div className="mx-auto max-w-[1280px] px-6"><h2 className="h2 mb-12 text-center">Simple monthly plans</h2><Pricing /></div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-24">
        <h2 className="h2 mb-10 text-center">Questions, answered</h2>
        {FAQ.map(([q, a]) => <details key={q} className="border-b py-4"><summary className="cursor-pointer text-lg font-semibold">{q}</summary><p className="mt-2 text-gray-600">{a}</p></details>)}
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-[1280px] rounded-3xl bg-gradient-to-br from-ink to-[#2b1a4a] p-14 text-center text-white">
          <h2 className="h2">Ready to answer faster?</h2>
          <p className="mx-auto mt-4 max-w-xl text-gray-300">Create a free account and ask your first question in minutes.</p>
          <div className="mt-8 flex justify-center gap-3"><Link href="/signup" className="btn bg-white text-ink">Sign up free</Link><Link href="/login" className="btn border border-white/40 text-white">Sign in</Link></div>
        </div>
      </section>
    </PageShell>
  );
}
