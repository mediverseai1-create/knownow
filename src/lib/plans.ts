export type PlanId = "free" | "starter" | "team" | "business";
export const PLANS: { id: PlanId; name: string; price: number; limit: number; docs: number; blurb: string; features: string[]; link?: string; cents: number }[] = [
  { id: "free", name: "Free", price: 0, cents: 0, limit: 25, docs: 5, blurb: "Try KnowNow on a handful of documents.", features: ["25 answers / month", "5 knowledge documents", "Ask workspace", "CSV export"] },
  { id: "starter", name: "Starter", price: 47, cents: 4700, limit: 300, docs: 50, blurb: "For solo sellers and tiny teams.", features: ["300 answers / month", "50 knowledge documents", "Questionnaire autopilot", "Source citations", "Email support"], link: process.env.NEXT_PUBLIC_PAYLINK_STARTER },
  { id: "team", name: "Team", price: 57, cents: 5700, limit: 1000, docs: 200, blurb: "For growing revenue teams.", features: ["1,000 answers / month", "200 knowledge documents", "Everything in Starter", "Answer history & search", "Priority support"], link: process.env.NEXT_PUBLIC_PAYLINK_TEAM },
  { id: "business", name: "Business", price: 97, cents: 9700, limit: 5000, docs: 1000, blurb: "For security-review-heavy orgs.", features: ["5,000 answers / month", "1,000 knowledge documents", "Everything in Team", "Bulk questionnaires", "Dedicated onboarding"], link: process.env.NEXT_PUBLIC_PAYLINK_BUSINESS },
];
export const planById = (id: string) => PLANS.find((p) => p.id === id) ?? PLANS[0];
