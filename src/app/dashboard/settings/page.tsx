import { serverClient } from "@/lib/supabase";
import { revalidatePath } from "next/cache";
export default async function Settings() {
  const sb = await serverClient(); const { data: { user } } = await sb.auth.getUser();
  const { data: p } = await sb.from("profiles").select("full_name,company").eq("id", user!.id).single();
  async function save(f: FormData) {
    "use server";
    const s = await serverClient(); const { data: { user } } = await s.auth.getUser(); if (!user) return;
    await s.from("profiles").update({ full_name: String(f.get("full_name") ?? "").slice(0, 120), company: String(f.get("company") ?? "").slice(0, 120) }).eq("id", user.id);
    revalidatePath("/dashboard", "layout");
  }
  return (<div className="max-w-xl"><h1 className="text-3xl font-bold">Settings</h1>
    <form action={save} className="card mt-6 space-y-3"><p className="text-sm text-gray-500">{user!.email}</p><input name="full_name" defaultValue={p?.full_name ?? ""} placeholder="Full name" className="input" /><input name="company" defaultValue={p?.company ?? ""} placeholder="Company" className="input" /><button className="btn btn-dark">Save</button></form>
    <form action="/api/auth/signout" method="post" className="mt-6"><button className="btn btn-line">Sign out</button></form></div>);
}
