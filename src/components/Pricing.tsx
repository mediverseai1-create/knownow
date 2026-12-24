import Link from "next/link";
import { PLANS } from "@/lib/plans";
import Check from "./Check";
export default function Pricing() {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {PLANS.map((p) => (
        <div key={p.id} className={`card flex flex-col ${p.id === "team" ? "border-2 !border-ink" : ""}`}>
          <p className="mb-2 h-6">{p.id === "team" && <span className="rounded-full bg-ink px-3 py-1 text-xs font-bold text-white">Recommended</span>}</p>
          <h3 className="text-xl font-bold">{p.name}</h3>
          <p className="mt-1 text-sm text-gray-500">{p.blurb}</p>
          <div className="mt-5 text-5xl font-bold">${p.price}<span className="text-base font-medium text-gray-500">/month</span></div>
          <ul className="mt-6 flex-1 space-y-2 text-[15px]">{p.features.map((f) => <li key={f} className="flex gap-2"><Check />{f}</li>)}</ul>
          <Link prefetch={false} href={p.price ? `/checkout?plan=${p.id}` : "/signup"} className={`btn mt-8 ${p.id === "team" ? "btn-dark" : "btn-line"}`}>Sign up</Link>
        </div>
      ))}
    </div>
  );
}
