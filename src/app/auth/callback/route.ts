import type { EmailOtpType } from "@supabase/supabase-js";
import { serverClient } from "@/lib/supabase";
import { paidPlan } from "@/lib/plans";
import { redirectTo } from "@/lib/redirect";

// Landing point for confirmation and password reset emails.
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const code = q.get("code"), token_hash = q.get("token_hash"), type = q.get("type") as EmailOtpType | null;
  const plan = paidPlan(q.get("plan"));
  const next = q.get("next") === "/reset" || type === "recovery" ? "/reset" : plan ? `/checkout?plan=${plan.id}` : "/dashboard";
  const sb = await serverClient();
  if (token_hash && type) {
    const { error } = await sb.auth.verifyOtp({ token_hash, type });
    return redirectTo(error ? "/login?notice=expired" : next);
  }
  if (code) {
    const { error } = await sb.auth.exchangeCodeForSession(code);
    // The exchange needs the browser that started the flow. The email is still confirmed otherwise.
    return redirectTo(error ? "/login?notice=signin" : next);
  }
  return redirectTo("/login?notice=expired");
}
