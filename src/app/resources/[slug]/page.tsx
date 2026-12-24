import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import Actions from "@/components/Actions";
import Check from "@/components/Check";
import { PAGES } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(PAGES).filter((k) => k.startsWith("resources/")).map((k) => ({ slug: k.split("/")[1] }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const def = PAGES["resources/" + (await params).slug];
  return def ? { title: `${def.title.replace(/\.$/, "")} | KnowNow`, description: def.lead } : {};
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const def = PAGES["resources/" + (await params).slug];
  if (!def) notFound();
  return (
    <PageShell>
      <section className="bg-mist py-20"><div className="mx-auto max-w-4xl px-6"><p className="font-bold uppercase tracking-widest text-magenta">{def.eyebrow}</p><h1 className="h1 mt-3">{def.title}</h1><p className="mt-6 text-xl text-gray-600">{def.lead}</p><Actions /></div></section>
      <section className="mx-auto max-w-4xl space-y-6 px-6 py-16">
        {def.blocks.map((b) => (<div key={b.h} className="card"><h2 className="text-2xl font-bold">{b.h}</h2><p className="mt-3 text-lg text-gray-600">{b.p}</p>{b.points && <ul className="mt-4 grid gap-2 md:grid-cols-3">{b.points.map((p) => <li key={p} className="flex gap-2 rounded-lg bg-cream px-3 py-2 text-sm font-medium"><Check />{p}</li>)}</ul>}</div>))}
      </section>
    </PageShell>
  );
}
