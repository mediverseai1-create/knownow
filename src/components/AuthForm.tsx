"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { browserClient } from "@/lib/supabase-browser";
import Logo from "./Logo";

type Mode = "login" | "signup" | "forgot" | "reset";
const T = { login: "Sign in to KnowNow", signup: "Create your account", forgot: "Reset your password", reset: "Choose a new password" };
const NOTICE: Record<string, string> = {
  signin: "Your email is confirmed. Sign in to continue.",
  expired: "That link has expired or was already used. Sign in, or request a new password reset.",
  unavailable: "Sign in is temporarily unavailable. Please try again shortly.",
};

export default function AuthForm({ mode }: { mode: Mode }) {
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [plan, setPlan] = useState("");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setPlan(["starter", "team", "business"].includes(q.get("plan") ?? "") ? q.get("plan")! : "");
    const n = NOTICE[q.get("notice") ?? ""]; if (n) setMsg({ ok: true, t: n });
  }, []);
  const suffix = plan ? `?plan=${plan}` : "";

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setMsg(null);
    const f = new FormData(e.currentTarget); const email = String(f.get("email") ?? ""); const password = String(f.get("password") ?? "");
    const next = plan ? `/checkout?plan=${plan}` : "/dashboard";
    const callback = `${window.location.origin}/auth/callback`;
    try {
      if ((mode === "signup" || mode === "reset") && password.length < 8) throw new Error("Password must be at least 8 characters.");
      const sb = browserClient();
      // Never leave the button spinning if the service does not respond.
      const limit = <T,>(p: Promise<T>) => Promise.race([p, new Promise<never>((_, no) => setTimeout(() => no(new Error("The request timed out. Please try again.")), 15000))]);
      if (mode === "login") {
        const { error } = await limit(sb.auth.signInWithPassword({ email, password })); if (error) throw error;
        window.location.assign(next); return;
      }
      if (mode === "signup") {
        const { data, error } = await limit(sb.auth.signUp({ email, password, options: { data: { full_name: String(f.get("name") ?? "") }, emailRedirectTo: callback + suffix } }));
        if (error) throw error;
        if (data.session) { window.location.assign(next); return; }
        setMsg({ ok: true, t: "Check your inbox to confirm your email address." });
      } else if (mode === "forgot") {
        const { error } = await limit(sb.auth.resetPasswordForEmail(email, { redirectTo: `${callback}?next=/reset` })); if (error) throw error;
        setMsg({ ok: true, t: "If an account exists for that email, a reset link is on its way." });
      } else {
        const { error } = await limit(sb.auth.updateUser({ password })); if (error) throw error;
        window.location.assign("/dashboard"); return;
      }
    } catch (err) { setMsg({ ok: false, t: (err as Error).message }); }
    setBusy(false);
  }
  return (
    <div className="grid min-h-screen place-items-center bg-mist px-4 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lg sm:p-8">
        <div className="mb-6"><Logo /></div>
        <h1 className="mb-6 text-2xl font-bold">{T[mode]}</h1>
        <form onSubmit={submit} className="space-y-4">
          {mode === "signup" && <input name="name" autoComplete="name" aria-label="Full name" placeholder="Full name" className="input" />}
          {mode !== "reset" && <input name="email" type="email" autoComplete="email" required aria-label="Work email" placeholder="Work email" className="input" />}
          {mode !== "forgot" && <input name="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} required aria-label="Password" placeholder={mode === "reset" ? "New password" : "Password"} className="input" />}
          {msg && <p role="status" className={`text-sm ${msg.ok ? "text-green-700" : "text-red-600"}`}>{msg.t}</p>}
          <button disabled={busy} className="btn btn-dark w-full">{busy ? "Please wait" : mode === "login" ? "Sign in" : mode === "signup" ? "Create account" : mode === "forgot" ? "Send reset link" : "Update password"}</button>
        </form>
        <div className="mt-5 space-y-1 text-center text-sm text-gray-600">
          {mode === "login" && <><p>New to KnowNow? <Link href={`/signup${suffix}`} className="font-semibold text-ink underline">Create an account</Link></p><p><Link href="/forgot" className="underline">Forgot password?</Link></p></>}
          {mode === "signup" && <p>Already have an account? <Link href={`/login${suffix}`} className="font-semibold text-ink underline">Sign in</Link></p>}
          {mode === "forgot" && <p><Link href="/login" className="underline">Back to sign in</Link></p>}
        </div>
      </div>
    </div>
  );
}
