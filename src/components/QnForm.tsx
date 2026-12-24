"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function QnForm() {
  const r = useRouter(); const [title, setTitle] = useState(""); const [t, setT] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function go(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr("");
    const questions = t.split("\n").map((s) => s.trim()).filter(Boolean);
    const res = await fetch("/api/questionnaires", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title, questions }) });
    const j = await res.json(); setBusy(false);
    if (!res.ok) return setErr(j.error); r.push(`/dashboard/questionnaires/${j.id}`);
  }
  return (<form onSubmit={go} className="card mt-6 space-y-3"><input value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Questionnaire name" className="input" /><textarea value={t} onChange={(e) => setT(e.target.value)} required rows={7} placeholder={"Do you encrypt data at rest?\nIs SSO supported?"} className="input" />{err && <p className="text-sm text-red-600">{err}</p>}<button disabled={busy} className="btn btn-dark">{busy ? "AI is drafting. This can take a few minutes." : "Draft answers"}</button></form>);
}
