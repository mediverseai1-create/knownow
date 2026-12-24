import { serverClient, supabaseConfigured } from "@/lib/supabase";
import { paidPlan } from "@/lib/plans";
import { redirectTo } from "@/lib/redirect";

// Signs the buyer in first so the payment can be matched to their account.
export async function GET(req: Request) {
  const plan = paidPlan(new URL(req.url).searchParams.get("plan"));
  if (!plan?.link) return redirectTo("/pricing");
  if (!supabaseConfigured()) return redirectTo("/signup");
  const { data: { user } } = await (await serverClient()).auth.getUser();
  if (!user) return redirectTo(`/signup?plan=${plan.id}`);
  return redirectTo(`${plan.link}?client_reference_id=${user.id}&prefilled_email=${encodeURIComponent(user.email ?? "")}`);
}
