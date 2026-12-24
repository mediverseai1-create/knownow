import Link from "next/link";
import { serverClient } from "@/lib/supabase";
import QnForm from "@/components/QnForm";
export default async function Qn() {
  const sb = await serverClient();
  const { data } = await sb.from("questionnaires").select("id,title,created_at").order("created_at", { ascending: false });
  return (<div className="max-w-3xl"><h1 className="text-3xl font-bold">Questionnaires</h1><p className="mt-2 text-gray-600">Paste one question per line (up to 100). Each counts toward your monthly AI answers.</p><QnForm />
    <div className="card mt-6 divide-y p-0">{(data ?? []).map((q) => <Link key={q.id} href={`/dashboard/questionnaires/${q.id}`} className="block p-4 hover:bg-mist"><b>{q.title}</b><span className="ml-2 text-xs text-gray-400">{new Date(q.created_at).toLocaleString()}</span></Link>)}{!data?.length && <p className="p-4 text-gray-500">No questionnaires yet. Submit your first list above.</p>}</div></div>);
}
