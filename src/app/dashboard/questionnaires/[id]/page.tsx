import { notFound } from "next/navigation";
import { serverClient } from "@/lib/supabase";
import ExportCsv from "@/components/ExportCsv";
export default async function One({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; const sb = await serverClient();
  const { data: q } = await sb.from("questionnaires").select("id,title").eq("id", id).maybeSingle(); if (!q) notFound();
  const { data: items } = await sb.from("questionnaire_items").select("question,answer,sources").eq("questionnaire_id", id).order("position");
  return (<div className="max-w-3xl"><div className="flex items-center justify-between"><h1 className="text-3xl font-bold">{q.title}</h1><ExportCsv title={q.title} rows={(items ?? []).map((i) => [i.question, i.answer ?? ""])} /></div>
    <div className="mt-6 space-y-4">{(items ?? []).map((i, n) => <div key={n} className="card"><b>{n + 1}. {i.question}</b><p className="mt-2 whitespace-pre-wrap text-gray-700">{i.answer}</p>{Array.isArray(i.sources) && i.sources.length > 0 && <p className="mt-2 text-xs text-gray-400">Sources: {[...new Set((i.sources as { title: string }[]).map((s) => s.title))].join(", ")}</p>}</div>)}</div></div>);
}
