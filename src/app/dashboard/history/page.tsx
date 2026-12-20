import { serverClient } from "@/lib/supabase";
import ExportCsv from "@/components/ExportCsv";
export default async function Hist({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams; const sb = await serverClient();
  let query = sb.from("answers").select("id,question,answer,created_at").order("created_at", { ascending: false }).limit(100);
  if (q) query = query.ilike("question", `%${q.replace(/[%_]/g, "")}%`);
  const { data } = await query;
  return (<div className="max-w-3xl"><div className="flex items-center justify-between"><h1 className="text-3xl font-bold">History</h1><ExportCsv title="answer-history" rows={(data ?? []).map((a) => [a.question, a.answer])} /></div>
    <form className="mt-4"><input name="q" defaultValue={q} placeholder="Search past questions" className="input" /></form>
    <div className="mt-6 space-y-4">{(data ?? []).map((a) => <div key={a.id} className="card"><b>{a.question}</b><p className="mt-2 whitespace-pre-wrap text-gray-700">{a.answer}</p><p className="mt-2 text-xs text-gray-400">{new Date(a.created_at).toLocaleString()}</p></div>)}{!data?.length && <p className="text-gray-500">No answers yet.</p>}</div></div>);
}
