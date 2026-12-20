import { notFound } from "next/navigation";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { PAGES } from "@/lib/content";
import ContactForm from "@/components/ContactForm";

export function generateStaticParams() {
  return Object.keys(PAGES).filter((k) => k.startsWith("company/")).map((k) => ({ slug: k.split("/")[1] }));
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const isContact = slug === "contact";
  const def = isContact ? { eyebrow: "Company", title: "Talk to us", lead: "Questions, feedback or a connector you need? Send a note and we will reply by email.", blocks: [] } : PAGES["company/" + slug];
  if (!def) notFound();
  return (
    <PageShell>
      <section className="bg-mist py-24"><div className="mx-auto max-w-4xl px-6"><p className="font-bold uppercase tracking-widest text-magenta">{def.eyebrow}</p><h1 className="h1 mt-3">{def.title}</h1><p className="mt-6 text-xl text-gray-600">{def.lead}</p>
        {!isContact && <Link href="/signup" className="btn btn-dark mt-8">Start Free Trial ›</Link>}</div></section>
      <section className="mx-auto max-w-4xl space-y-6 px-6 py-20">
        {def.blocks.map((b) => (<div key={b.h} className="card"><h2 className="text-2xl font-bold">{b.h}</h2><p className="mt-3 text-lg text-gray-600">{b.p}</p>{b.points && <ul className="mt-4 grid gap-2 md:grid-cols-3">{b.points.map((p) => <li key={p} className="rounded-lg bg-cream px-3 py-2 text-sm font-medium">✓ {p}</li>)}</ul>}</div>))}
        {isContact && <ContactForm />}
      </section>
    </PageShell>
  );
}
