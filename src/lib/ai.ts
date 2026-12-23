import { adminClient } from "./supabase";
import { planById } from "./plans";

export type Source = { title: string; snippet: string };

export function chunkText(text: string, size = 900): string[] {
  const paras = text.replace(/\r/g, "").split(/\n{2,}/).map((s) => s.trim()).filter(Boolean);
  const out: string[] = []; let cur = "";
  for (const p of paras) {
    if ((cur + "\n\n" + p).length > size && cur) { out.push(cur); cur = p; } else cur = cur ? cur + "\n\n" + p : p;
    while (cur.length > size * 1.5) { out.push(cur.slice(0, size)); cur = cur.slice(size); }
  }
  if (cur) out.push(cur);
  return out;
}

export async function gemini(prompt: string): Promise<string> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("AI is not configured (GEMINI_API_KEY missing).");
  const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.2 } }),
  });
  if (!r.ok) throw new Error(`AI provider error (${r.status}).`);
  const j = await r.json();
  const t = j?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text).join("") ?? "";
  if (!t) throw new Error("AI returned an empty response.");
  return t.trim();
}

// Usage check + increment (deterministic, server-side).
export async function consumeAnswers(userId: string, n: number) {
  const admin = adminClient();
  const { data: p } = await admin.from("profiles").select("plan,answers_used,period_start").eq("id", userId).single();
  if (!p) throw new Error("Profile not found.");
  let used = p.answers_used;
  if (Date.now() - new Date(p.period_start).getTime() > 30 * 864e5) {
    used = 0; await admin.from("profiles").update({ answers_used: 0, period_start: new Date().toISOString() }).eq("id", userId);
  }
  const limit = planById(p.plan).limit;
  if (used + n > limit) throw new Error(`Monthly limit reached (${used}/${limit}). Upgrade on the Billing page.`);
  await admin.from("profiles").update({ answers_used: used + n }).eq("id", userId);
}

type Sb = Awaited<ReturnType<typeof import("./supabase").serverClient>>;
export async function answerQuestion(sb: Sb, question: string) {
  const { data: hits } = await sb.rpc("match_chunks", { q: question, k: 5 });
  const rows = (hits ?? []) as { title: string; content: string }[];
  if (!rows.length) return { answer: "I couldn't find anything in your knowledge base that answers this. Add a relevant document and ask again.", sources: [] as Source[], confidence: "none" };
  const ctx = rows.map((r, i) => `[${i + 1}] (${r.title})\n${r.content}`).join("\n\n");
  const answer = await gemini(`You are KnowNow, an assistant that answers questions for sales teams using ONLY the context below. If the context does not contain the answer, say so plainly. Do not invent facts, figures or commitments. Be concise and cite sources like [1].\n\nCONTEXT:\n${ctx}\n\nQUESTION: ${question}`);
  return { answer, sources: rows.map((r) => ({ title: r.title, snippet: r.content.slice(0, 200) })), confidence: rows.length >= 3 ? "high" : "medium" };
}
