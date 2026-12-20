import { NextResponse } from "next/server";
import { serverClient } from "@/lib/supabase";
import { answerQuestion, consumeAnswers } from "@/lib/ai";

export async function POST(req: Request) {
  const sb = await serverClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  const { question } = await req.json().catch(() => ({}));
  if (typeof question !== "string" || question.trim().length < 3 || question.length > 1000)
    return NextResponse.json({ error: "Enter a question (3-1000 characters)." }, { status: 400 });
  try {
    await consumeAnswers(user.id, 1);
    const r = await answerQuestion(sb, question.trim());
    await sb.from("answers").insert({ user_id: user.id, question: question.trim(), answer: r.answer, sources: r.sources, confidence: r.confidence });
    return NextResponse.json(r);
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
}
