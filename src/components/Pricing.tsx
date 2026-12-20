import Link from "next/link";
import { PLANS } from "@/lib/plans";
export default function Pricing() {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {PLANS.map((p) => (
        <div key={p.id} className={`card flex flex-col ${p.id === "team" ? "border-2 border-ink" : ""}`}>
          {p.id === "team" && <span className="mb-2 w-fit rounded-full bg-ink px-3 py-0.5 text-xs font-bold text-white">Most popular</span>}
          <h3 className="text-xl font-bold">{p.name}</h3>
          <p className="mt-1 text-sm text-gray-500">{p.blurb}</p>
          <div className="mt-5 text-5xl font-bold">${p.price}<span className="text-base font-medium text-gray-500">/mo</span></div>
          <ul className="mt-6 flex-1 space-y-2 text-[15px]">{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
          <Link href="/signup" className={`btn mt-8 ${p.id === "team" ? "btn-dark" : "btn-line"}`}>{p.price ? "Start free, then upgrade" : "Get started free"}</Link>
        </div>
      ))}
    </div>
  );
}
