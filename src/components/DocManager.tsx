"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
type D = { id: string; title: string; char_count: number; created_at: string };
export default function DocManager({ docs }: { docs: D[] }) {
  const r = useRouter(); const [title, setTitle] = useState(""); const [text, setText] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function file(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]; if (!f) return;
    if (!/\.(txt|md|csv)$/i.test(f.name)) { setErr("Only .txt, .md and .csv files are supported."); return; }
    setText(await f.text()); if (!title) setTitle(f.name.replace(/\.[^.]+$/, ""));
  }
  async function save(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr("");
    const res = await fetch("/api/documents", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title, content: text }) });
    const j = await res.json(); setBusy(false);
    if (!res.ok) return setErr(j.error); setTitle(""); setText(""); r.refresh();
  }
  async function del(id: string) { await fetch(`/api/documents?id=${id}`, { method: "DELETE" }); r.refresh(); }
  return (<>
    <form onSubmit={save} className="card mt-6 space-y-3">
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title, for example: Security overview" className="input" required />
      <textarea value={text} onChange={(e) => setText(e.target.value)} rows={8} placeholder="Paste text, or choose a file below" className="input" required />
      <input type="file" accept=".txt,.md,.csv" onChange={file} className="text-sm" />
      {err && <p className="text-sm text-red-600">{err}</p>}
      <button disabled={busy} className="btn btn-dark">{busy ? "Saving" : "Add document"}</button>
    </form>
    <div className="card mt-6 divide-y p-0">{docs.map((d) => <div key={d.id} className="flex items-center justify-between p-4"><div><b>{d.title}</b><p className="text-xs text-gray-400">{d.char_count.toLocaleString()} chars · {new Date(d.created_at).toLocaleDateString()}</p></div><button onClick={() => del(d.id)} className="text-sm text-red-600 underline">Delete</button></div>)}{!docs.length && <p className="p-4 text-gray-500">No documents yet.</p>}</div>
  </>);
}
