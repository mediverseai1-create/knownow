import PageShell from "@/components/PageShell"; import Pricing from "@/components/Pricing"; import { FAQ } from "@/lib/content";
export const metadata = { title: "Pricing | KnowNow" };
export default function P() {
  return (<PageShell>
    <section className="mx-auto max-w-[1280px] px-6 py-20"><h1 className="h1 text-center">Pricing built around deal volume</h1><p className="mx-auto mb-14 mt-5 max-w-2xl text-center text-xl text-gray-600">Every plan runs the same AI answer engine. Choose the capacity your revenue team needs.</p><Pricing />
    <div className="mx-auto mt-20 max-w-3xl">{FAQ.map(([q, a]) => <details key={q} className="border-b py-4"><summary className="cursor-pointer text-lg font-semibold">{q}</summary><p className="mt-2 text-gray-600">{a}</p></details>)}</div></section>
  </PageShell>);
}
