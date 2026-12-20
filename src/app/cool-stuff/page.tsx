import PageShell from "@/components/PageShell"; import Mascot from "@/components/Mascot";
const LOG = [["Dec 2026", "Questionnaire Autopilot supports up to 100 questions per run."], ["Nov 2026", "Answer history with source passages."], ["Oct 2026", "Public launch of the free plan."]];
export const metadata = { title: "Cool Stuff — KnowNow" };
export default function C() {
  return (<PageShell>
    <section className="mx-auto grid max-w-[1280px] items-center gap-8 px-6 py-24 md:grid-cols-2"><div><h1 className="h1">Meet Nova</h1><p className="mt-6 text-xl text-gray-600">Nova is our caped, rocket-powered mascot. It stands for what we want every answer to feel like: quick, friendly and a little bit heroic.</p></div><Mascot className="w-full" /></section>
    <section id="changelog" className="mx-auto max-w-3xl px-6 pb-24"><h2 className="h2 mb-8">Changelog</h2>{LOG.map(([d, t]) => <div key={d} className="card mb-4"><b>{d}</b><p className="text-gray-600">{t}</p></div>)}</section>
  </PageShell>);
}
