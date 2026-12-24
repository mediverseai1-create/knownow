import { NextResponse } from "next/server";
import { serverClient } from "@/lib/supabase";
import { answerQuestion, consumeAnswers } from "@/lib/ai";

export const maxDuration = 300;

export async function POST(req: Request) {
  const sb = await serverClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  const { title, questions } = await req.json().catch(() => ({}));
  const qs: string[] = Array.isArray(questions) ? questions.map((q) => String(q).trim()).filter((q) => q.length > 2).slice(0, 100) : [];
  if (!qs.length || typeof title !== "string" || !title.trim()) return NextResponse.json({ error: "Provide a title and at least one question." }, { status: 400 });
  try { await consumeAnswers(user.id, qs.length); } catch (e) { return NextResponse.json({ error: (e as Error).message }, { status: 400 }); }
  const { data: qn, error } = await sb.from("questionnaires").insert({ user_id: user.id, title: title.trim().slice(0, 200) }).select().single();
  if (error || !qn) return NextResponse.json({ error: "We could not save that. Please try again." }, { status: 500 });
  for (let i = 0; i < qs.length; i++) {
    let answer = "", sources: unknown[] = [];
    try { const r = await answerQuestion(sb, qs[i]); answer = r.answer; sources = r.sources; }
    catch (e) { answer = `Could not generate an answer: ${(e as Error).message}`; }
    await sb.from("questionnaire_items").insert({ questionnaire_id: qn.id, user_id: user.id, position: i, question: qs[i], answer, sources });
  }
  return NextResponse.json({ ok: true, id: qn.id });
}
