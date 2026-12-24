import PageShell from "@/components/PageShell";
import EngineVisual from "@/components/EngineVisual";
import Pricing from "@/components/Pricing";
import Actions from "@/components/Actions";
import { FAQ } from "@/lib/content";

const STEPS = [["AI analyzes", "It reads your policies, product documentation and past proposals, then isolates the passages relevant to each question."], ["AI decides", "It determines whether that evidence supports an answer, and reports the gap when it does not."], ["AI automates", "It drafts cited responses for a single question or an entire questionnaire, ready for expert review."]];
const OUTCOMES = [["Revenue velocity", "Keep deals moving: buyer questions get cited answers while the conversation is still live."], ["Lower response cost", "Questionnaire automation hands experts a drafted response, so their hours go to review."], ["Reduced risk", "Citations and explicit gap reporting let reviewers verify claims before they reach a buyer."], ["Faster decisions", "Teams see the source behind each answer and act without chasing colleagues."], ["Institutional memory", "Answers and sources are saved, searchable and exportable across review cycles."], ["Controlled access", "Database access rules keep each account's knowledge isolated."]];
const TEAMS = ["Sales", "Presales", "Security", "Legal", "RevOps", "Procurement"];

export default function Home() {
  return (
    <PageShell>
      <section className="mx-auto grid max-w-[1280px] items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-28">
        <div>
          <h1 className="h1">The AI Answer Engine for B2B Revenue Teams</h1>
          <p className="mt-8 max-w-lg text-xl leading-8 text-gray-700">KnowNow AI analyzes your company knowledge, decides what the evidence supports and automates cited responses to buyer questions, RFPs and security reviews.</p>
          <Actions />
        </div>
        <EngineVisual />
      </section>

      <section className="border-y border-gray-100 bg-mist py-10">
        <p className="mb-4 px-6 text-center text-sm font-semibold uppercase tracking-widest text-gray-500">Built for the teams that carry enterprise deals</p>
        <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-x-12 gap-y-3 px-6 text-xl font-bold text-gray-400">{TEAMS.map((x) => <span key={x}>{x}</span>)}</div>
      </section>

      <section className="mx-auto max-w-[1280px] px-6 py-24">
        <h2 className="h2 text-center">AI is the engine, from question to cited answer</h2>
        <div className="mt-14 grid gap-6 md:grid-cols-3">{STEPS.map(([t, d], i) => <div key={t} className="card"><div className="mb-4 grid h-10 w-10 place-items-center rounded-full bg-ink font-bold text-white">{i + 1}</div><h3 className="text-xl font-bold">{t}</h3><p className="mt-2 text-gray-600">{d}</p></div>)}</div>
      </section>

      <section className="bg-mist py-24">
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-6 md:grid-cols-2">
          <div>
            <h2 className="h2">Clear RFPs, DDQs and security reviews at pipeline speed</h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">Submit up to 100 questions in one run. AI analyzes each against your Knowledge Base, drafts the response and attaches its sources. Your experts approve instead of starting from a blank page.</p>
          </div>
          <div className="card space-y-3 !bg-cream">
            {["Do you perform annual penetration tests?", "How long do you retain customer data?", "Is single sign-on supported?"].map((q) => <div key={q} className="rounded-lg bg-white p-4"><b className="text-sm">{q}</b><div className="mt-2 h-2 w-4/5 rounded bg-gray-200" /><div className="mt-1.5 h-2 w-3/5 rounded bg-gray-200" /></div>)}
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 text-white">
        <div className="mx-auto max-w-[1280px] px-6">
          <h2 className="h2 text-center">Outcomes your revenue organization can measure</h2>
          <div className="mt-14 grid gap-6 md:grid-cols-3">{OUTCOMES.map(([t, d]) => <div key={t} className="rounded-2xl border border-white/15 p-6"><h3 className="text-xl font-bold">{t}</h3><p className="mt-2 text-gray-400">{d}</p></div>)}</div>
        </div>
      </section>

      <section className="bg-mist py-24" id="pricing">
        <div className="mx-auto max-w-[1280px] px-6"><h2 className="h2 mb-12 text-center">Plans that scale with deal volume</h2><Pricing /></div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-24">
        <h2 className="h2 mb-10 text-center">What decision-makers ask</h2>
        {FAQ.map(([q, a]) => <details key={q} className="border-b py-4"><summary className="cursor-pointer text-lg font-semibold">{q}</summary><p className="mt-2 text-gray-600">{a}</p></details>)}
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-[1280px] rounded-3xl bg-gradient-to-br from-ink to-[#2b1a4a] px-6 py-14 text-center text-white">
          <h2 className="h2">Put AI on every buyer question</h2>
          <p className="mx-auto mt-4 max-w-xl text-gray-300">Turn the knowledge your company already owns into answers that move revenue.</p>
          <div className="flex justify-center"><Actions light /></div>
        </div>
      </section>
    </PageShell>
  );
}
