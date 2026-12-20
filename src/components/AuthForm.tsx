"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { browserClient } from "@/lib/supabase-browser";
import { Logo } from "./Header";

type Mode = "login" | "signup" | "forgot" | "reset";
const T = { login: "Sign in to KnowNow", signup: "Create your free account", forgot: "Reset your password", reset: "Choose a new password" };

export default function AuthForm({ mode, configured }: { mode: Mode; configured: boolean }) {
  const r = useRouter();
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setMsg(null);
    const f = new FormData(e.currentTarget); const email = String(f.get("email") ?? ""); const password = String(f.get("password") ?? "");
    const sb = browserClient(); const origin = window.location.origin;
    try {
      if (mode === "login") { const { error } = await sb.auth.signInWithPassword({ email, password }); if (error) throw error; r.push("/dashboard"); r.refresh(); }
      else if (mode === "signup") {
        if (password.length < 8) throw new Error("Password must be at least 8 characters.");
        const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: String(f.get("name") ?? "") }, emailRedirectTo: origin + "/dashboard" } });
        if (error) throw error;
        if (data.session) { r.push("/dashboard"); r.refresh(); } else setMsg({ ok: true, t: "Check your inbox to confirm your email, then sign in." });
      } else if (mode === "forgot") { const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: origin + "/reset" }); if (error) throw error; setMsg({ ok: true, t: "If that email exists, a reset link is on its way." }); }
      else { if (password.length < 8) throw new Error("Password must be at least 8 characters."); const { error } = await sb.auth.updateUser({ password }); if (error) throw error; r.push("/dashboard"); }
    } catch (err) { setMsg({ ok: false, t: (err as Error).message }); }
    setBusy(false);
  }
  return (
    <div className="grid min-h-screen place-items-center bg-mist px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <div className="mb-6"><Logo /></div>
        <h1 className="mb-6 text-2xl font-bold">{T[mode]}</h1>
        {!configured && <p className="mb-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">Supabase is not configured on this server yet (set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY).</p>}
        <form onSubmit={submit} className="space-y-4">
          {mode === "signup" && <input name="name" placeholder="Full name" className="input" />}
          {mode !== "reset" && <input name="email" type="email" required placeholder="Work email" className="input" />}
          {mode !== "forgot" && <input name="password" type="password" required placeholder={mode === "reset" ? "New password" : "Password"} className="input" />}
          {msg && <p className={`text-sm ${msg.ok ? "text-green-700" : "text-red-600"}`}>{msg.t}</p>}
          <button disabled={busy || !configured} className="btn btn-dark w-full">{busy ? "Please wait…" : mode === "login" ? "Sign in" : mode === "signup" ? "Sign up" : mode === "forgot" ? "Send reset link" : "Update password"}</button>
        </form>
        <div className="mt-5 space-y-1 text-center text-sm text-gray-600">
          {mode === "login" && <><p>New here? <Link href="/signup" className="font-semibold text-ink underline">Sign up</Link></p><p><Link href="/forgot" className="underline">Forgot password?</Link></p></>}
          {mode === "signup" && <p>Already have an account? <Link href="/login" className="font-semibold text-ink underline">Sign in</Link></p>}
          {mode === "forgot" && <p><Link href="/login" className="underline">Back to sign in</Link></p>}
        </div>
      </div>
    </div>
  );
}
