export type PlanId = "free" | "starter" | "team" | "business";
type Plan = { id: PlanId; name: string; price: number; cents: number; limit: number; docs: number; blurb: string; features: string[]; link?: string };
const features = (answers: string, docs: string) => [`${answers} AI answers per month`, `${docs} knowledge documents`, "Source citations on AI answers", "Questionnaire automation", "Answer history and CSV export"];
export const PLANS: Plan[] = [
  { id: "free", name: "Free", price: 0, cents: 0, limit: 25, docs: 5, blurb: "Prove the value on your own documents.", features: features("25", "5") },
  { id: "starter", name: "Starter", price: 47, cents: 4700, limit: 300, docs: 50, blurb: "For focused sales teams closing their first enterprise reviews.", features: features("300", "50"), link: process.env.NEXT_PUBLIC_PAYLINK_STARTER || "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00" },
  { id: "team", name: "Plus", price: 57, cents: 5700, limit: 1000, docs: 200, blurb: "For revenue teams running a steady pipeline of RFPs.", features: features("1,000", "200"), link: process.env.NEXT_PUBLIC_PAYLINK_TEAM || "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01" },
  { id: "business", name: "Pro", price: 97, cents: 9700, limit: 5000, docs: 1000, blurb: "For organizations with heavy security and procurement volume.", features: features("5,000", "1,000"), link: process.env.NEXT_PUBLIC_PAYLINK_BUSINESS || "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02" },
];
export const planById = (id: string) => PLANS.find((p) => p.id === id) ?? PLANS[0];
export const paidPlan = (id?: string | null) => PLANS.find((p) => p.id === id && p.price > 0);
