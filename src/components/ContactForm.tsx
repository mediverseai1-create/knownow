"use client";
import { useState } from "react";
export default function ContactForm() {
  const [s, setS] = useState<"idle" | "busy" | "ok" | string>("idle");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setS("busy");
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
    const j = await r.json(); setS(r.ok ? "ok" : j.error);
  }
  if (s === "ok") return <div className="card bg-cream text-lg">Thanks, your message is in. We will reply by email.</div>;
  return (
    <form onSubmit={submit} className="card space-y-4">
      <input name="name" required placeholder="Your name" className="input" />
      <input name="email" type="email" required placeholder="Email" className="input" />
      <textarea name="message" required rows={5} placeholder="How can we help?" className="input" />
      {s !== "idle" && s !== "busy" && <p className="text-sm text-red-600">{s}</p>}
      <button disabled={s === "busy"} className="btn btn-dark">{s === "busy" ? "Sending…" : "Send message"}</button>
    </form>
  );
}
