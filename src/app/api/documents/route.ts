import { NextResponse } from "next/server";
import { serverClient, adminClient } from "@/lib/supabase";
import { chunkText } from "@/lib/ai";
import { planById } from "@/lib/plans";

export async function POST(req: Request) {
  const sb = await serverClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  const { title, content } = await req.json().catch(() => ({}));
  if (typeof title !== "string" || typeof content !== "string" || !title.trim() || content.trim().length < 20 || content.length > 500_000)
    return NextResponse.json({ error: "Provide a title and at least 20 characters of text (max 500k)." }, { status: 400 });
  const { data: prof } = await adminClient().from("profiles").select("plan").eq("id", user.id).single();
  const { count } = await sb.from("documents").select("id", { count: "exact", head: true });
  if ((count ?? 0) >= planById(prof?.plan ?? "free").docs)
    return NextResponse.json({ error: "Document limit for your plan reached. Upgrade on the Billing page." }, { status: 403 });
  const { data: doc, error } = await sb.from("documents").insert({ user_id: user.id, title: title.trim().slice(0, 200), char_count: content.length }).select().single();
  if (error || !doc) return NextResponse.json({ error: "We could not save that. Please try again." }, { status: 500 });
  const rows = chunkText(content).map((c) => ({ user_id: user.id, document_id: doc.id, content: c }));
  const { error: e2 } = await sb.from("chunks").insert(rows);
  if (e2) { await sb.from("documents").delete().eq("id", doc.id); return NextResponse.json({ error: "We could not save that. Please try again." }, { status: 500 }); }
  return NextResponse.json({ ok: true, id: doc.id, chunks: rows.length });
}

export async function DELETE(req: Request) {
  const sb = await serverClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id." }, { status: 400 });
  await sb.from("documents").delete().eq("id", id).eq("user_id", user.id);
  return NextResponse.json({ ok: true });
}
