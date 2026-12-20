"use client";
import { useState } from "react";
type R = { answer: string; sources: { title: string; snippet: string }[]; confidence: string };
export default function Ask() {
  const [q, setQ] = useState(""); const [r, setR] = useState<R | null>(null); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function go(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr(""); setR(null);
    const res = await fetch("/api/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: q }) });
    const j = await res.json(); if (!res.ok) setErr(j.error); else setR(j); setBusy(false);
  }
  return (<div className="max-w-3xl">
    <h1 className="text-3xl font-bold">Ask your knowledge base</h1>
    <form onSubmit={go} className="mt-6 flex gap-3"><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. Do you support SSO?" className="input" /><button disabled={busy || q.trim().length < 3} className="btn btn-dark">{busy ? "Thinking…" : "Ask"}</button></form>
    {err && <p className="mt-4 text-red-600">{err}</p>}
    {r && <div className="card mt-6"><p className="whitespace-pre-wrap text-lg">{r.answer}</p><p className="mt-3 text-xs uppercase tracking-wider text-gray-400">Confidence: {r.confidence}</p>
      {r.sources.length > 0 && <div className="mt-4 space-y-2">{r.sources.map((s, i) => <div key={i} className="rounded-lg bg-cream p-3 text-sm"><b>[{i + 1}] {s.title}</b><p className="text-gray-600">{s.snippet}…</p></div>)}</div>}</div>}
  </div>);
}
