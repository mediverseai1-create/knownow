import { NextResponse } from "next/server";
import crypto from "crypto";
import { adminClient } from "@/lib/supabase";
import { PLANS } from "@/lib/plans";

// Verifies Stripe's signature (HMAC-SHA256 over `${t}.${payload}`) before activating any plan.
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "Webhook not configured." }, { status: 500 });
  const raw = await req.text();
  const header = req.headers.get("stripe-signature") ?? "";
  const parts = Object.fromEntries(header.split(",").map((s) => s.split("=") as [string, string]));
  const expected = crypto.createHmac("sha256", secret).update(`${parts.t}.${raw}`).digest("hex");
  const ok = parts.v1 && parts.v1.length === expected.length && crypto.timingSafeEqual(Buffer.from(parts.v1), Buffer.from(expected));
  if (!ok || Math.abs(Date.now() / 1000 - Number(parts.t)) > 600) return NextResponse.json({ error: "Bad signature." }, { status: 400 });
  const event = JSON.parse(raw);
  if (event.type === "checkout.session.completed") {
    const s = event.data.object;
    if (s.payment_status === "paid" || s.status === "complete") {
      const plan = PLANS.find((p) => p.cents === s.amount_total && p.id !== "free");
      const admin = adminClient();
      let uid: string | null = s.client_reference_id ?? null;
      const email = s.customer_details?.email ?? s.customer_email ?? null;
      if (!uid && email) { const { data } = await admin.from("profiles").select("id").eq("email", email).maybeSingle(); uid = data?.id ?? null; }
      if (plan && uid) {
        await admin.from("profiles").update({ plan: plan.id, stripe_customer: s.customer ?? null, answers_used: 0, period_start: new Date().toISOString() }).eq("id", uid);
      }
      await admin.from("payments").upsert({ user_id: uid, email, amount: s.amount_total, session_id: s.id, plan: plan?.id ?? null }, { onConflict: "session_id" });
    }
  }
  return NextResponse.json({ received: true });
}
