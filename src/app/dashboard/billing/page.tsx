import { serverClient } from "@/lib/supabase";
import { PLANS, planById } from "@/lib/plans";
export default async function Billing() {
  const sb = await serverClient(); const { data: { user } } = await sb.auth.getUser();
  const { data: p } = await sb.from("profiles").select("plan,answers_used,period_start").eq("id", user!.id).single();
  const cur = planById(p?.plan ?? "free");
  const { data: pays } = await sb.from("payments").select("id,amount,plan,created_at").order("created_at", { ascending: false });
  const href = (l?: string) => l ? `${l}?client_reference_id=${user!.id}&prefilled_email=${encodeURIComponent(user!.email ?? "")}` : "#";
  return (<div className="max-w-5xl"><h1 className="text-3xl font-bold">Billing</h1>
    <div className="card mt-6">Current plan: <b>{cur.name}</b> · {p?.answers_used ?? 0} / {cur.limit} answers used · period started {new Date(p?.period_start ?? Date.now()).toLocaleDateString()}</div>
    <p className="mt-4 text-sm text-gray-500">Paid access activates only after Stripe confirms your payment to our server (usually within a minute). Refresh this page afterwards.</p>
    <div className="mt-6 grid gap-4 md:grid-cols-3">{PLANS.filter((x) => x.price).map((x) => <div key={x.id} className="card"><h3 className="text-xl font-bold">{x.name}</h3><p className="text-4xl font-bold">${x.price}<span className="text-base text-gray-500">/mo</span></p><ul className="my-4 space-y-1 text-sm">{x.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
      {x.id === cur.id ? <span className="btn btn-line w-full">Current plan</span> : x.link ? <a href={href(x.link)} className="btn btn-dark w-full">Upgrade to {x.name}</a> : <span className="text-sm text-gray-500">Payment link not configured</span>}</div>)}</div>
    <h2 className="mb-3 mt-10 text-xl font-bold">Payments</h2><div className="card divide-y p-0">{(pays ?? []).map((x) => <div key={x.id} className="p-4">${(x.amount ?? 0) / 100} · {x.plan ?? "unmatched"} · {new Date(x.created_at).toLocaleDateString()}</div>)}{!pays?.length && <p className="p-4 text-gray-500">No payments yet.</p>}</div></div>);
}
