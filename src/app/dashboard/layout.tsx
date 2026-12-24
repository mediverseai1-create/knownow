import Link from "next/link";
import { redirect } from "next/navigation";
import { serverClient } from "@/lib/supabase";
import { planById } from "@/lib/plans";
import Logo from "@/components/Logo";

export const dynamic = "force-dynamic";
const LINKS = [["/dashboard", "Overview"], ["/dashboard/ask", "Ask AI"], ["/dashboard/documents", "Knowledge Base"], ["/dashboard/questionnaires", "Questionnaires"], ["/dashboard/history", "History"], ["/dashboard/billing", "Billing"], ["/dashboard/settings", "Settings"]];

export default async function Layout({ children }: { children: React.ReactNode }) {
  const sb = await serverClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/login");
  const { data: p } = await sb.from("profiles").select("plan,answers_used").eq("id", user.id).single();
  const plan = planById(p?.plan ?? "free"); const used = p?.answers_used ?? 0;
  return (
    <div className="flex min-h-screen flex-col bg-mist md:flex-row">
      <aside className="min-w-0 border-b bg-white p-4 md:w-64 md:shrink-0 md:border-b-0 md:border-r">
        <Logo />
        <nav className="mt-4 flex flex-wrap gap-1 md:mt-8 md:flex-col md:flex-nowrap">{LINKS.map(([h, l]) => <Link key={h} href={h} className="whitespace-nowrap rounded-lg px-3 py-2 text-[15px] font-medium hover:bg-mist">{l}</Link>)}</nav>
        <div className="mt-6 hidden rounded-xl bg-cream p-4 text-sm md:block">
          <b>{plan.name} plan</b>
          <div className="mt-2 h-2 rounded bg-white"><div className="h-2 rounded bg-magenta" style={{ width: `${Math.min(100, (used / plan.limit) * 100)}%` }} /></div>
          <p className="mt-1 text-gray-600">{used} / {plan.limit} AI answers</p>
        </div>
        <form action="/api/auth/signout" method="post" className="mt-3 md:mt-4"><button className="px-3 text-sm text-gray-500 underline">Sign out</button></form>
      </aside>
      <main className="min-w-0 flex-1 p-4 sm:p-6 md:p-10">{children}</main>
    </div>
  );
}
