"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
type R = { answer: string; sources: { title: string; snippet: string }[]; confidence: string };
export default function Ask() {
  const router = useRouter();
  const [q, setQ] = useState(""); const [r, setR] = useState<R | null>(null); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function go(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr(""); setR(null);
    const res = await fetch("/api/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: q }) });
    const j = await res.json(); if (!res.ok) setErr(j.error); else setR(j); setBusy(false); router.refresh();
  }
  return (<div className="max-w-3xl">
    <h1 className="text-3xl font-bold">Ask AI</h1>
    <form onSubmit={go} className="mt-6 flex flex-col gap-3 sm:flex-row"><input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Question" placeholder="Example: Do you support single sign-on?" className="input" /><button disabled={busy || q.trim().length < 3} className="btn btn-dark">{busy ? "Analyzing" : "Ask"}</button></form>
    {err && <p className="mt-4 text-red-600">{err}</p>}
    {r && <div className="card mt-6"><p className="whitespace-pre-wrap text-lg">{r.answer}</p>
      {r.sources.length > 0 && <div className="mt-4 space-y-2">{r.sources.map((s, i) => <div key={i} className="rounded-lg bg-cream p-3 text-sm"><b>[{i + 1}] {s.title}</b><p className="text-gray-600">{s.snippet}</p></div>)}</div>}</div>}
  </div>);
}
