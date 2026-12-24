import Link from "next/link";
import { serverClient } from "@/lib/supabase";
import { planById } from "@/lib/plans";
export default async function Overview() {
  const sb = await serverClient(); const { data: { user } } = await sb.auth.getUser();
  const [{ data: p }, d, a, q, { data: recent }] = await Promise.all([
    sb.from("profiles").select("plan,answers_used,full_name").eq("id", user!.id).single(),
    sb.from("documents").select("id", { count: "exact", head: true }),
    sb.from("answers").select("id", { count: "exact", head: true }),
    sb.from("questionnaires").select("id", { count: "exact", head: true }),
    sb.from("answers").select("id,question,created_at").order("created_at", { ascending: false }).limit(5),
  ]);
  const plan = planById(p?.plan ?? "free");
  const stats = [["Knowledge documents", d.count ?? 0, `of ${plan.docs}`], ["AI answers this period", p?.answers_used ?? 0, `of ${plan.limit}`], ["Saved answers", a.count ?? 0, ""], ["Questionnaires", q.count ?? 0, ""]];
  return (<div>
    <h1 className="text-3xl font-bold">Welcome{p?.full_name ? `, ${p.full_name}` : ""}</h1>
    <div className="mt-8 grid gap-4 md:grid-cols-4">{stats.map(([l, v, s]) => <div key={l as string} className="card"><p className="text-sm text-gray-500">{l}</p><p className="text-4xl font-bold">{v}</p><p className="text-sm text-gray-400">{s}</p></div>)}</div>
    {(d.count ?? 0) === 0 && <div className="card mt-6 bg-cream">Start by <Link href="/dashboard/documents" className="font-bold underline">adding a knowledge document</Link>, then <Link href="/dashboard/ask" className="font-bold underline">ask the AI a question</Link>.</div>}
    <h2 className="mb-3 mt-10 text-xl font-bold">Recent questions</h2>
    <div className="card divide-y p-0">{(recent ?? []).map((r) => <div key={r.id} className="p-4">{r.question}<span className="ml-2 text-xs text-gray-400">{new Date(r.created_at).toLocaleString()}</span></div>)}{!recent?.length && <p className="p-4 text-gray-500">Nothing asked yet.</p>}</div>
  </div>);
}
