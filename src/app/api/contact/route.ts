import { NextResponse } from "next/server";
import { adminClient } from "@/lib/supabase";
export async function POST(req: Request) {
  const { name, email, message } = await req.json().catch(() => ({}));
  if (![name, email, message].every((v) => typeof v === "string" && v.trim()) || !/^\S+@\S+\.\S+$/.test(email) || message.length > 4000)
    return NextResponse.json({ error: "Please fill in all fields with a valid email." }, { status: 400 });
  const { error } = await adminClient().from("contact_messages").insert({ name: name.slice(0, 120), email: email.slice(0, 200), message });
  if (error) return NextResponse.json({ error: "Could not send right now." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
