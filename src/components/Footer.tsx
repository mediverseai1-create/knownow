import Link from "next/link";
import { NAV } from "@/lib/content";
import Logo from "./Logo";
export default function Footer() {
  return (
    <footer className="bg-ink text-gray-300">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-6 py-14 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <Logo dark />
          <p className="mt-4 max-w-xs text-sm text-gray-400">The AI answer platform for B2B revenue, presales and security teams.</p>
        </div>
        {NAV.map((g) => (
          <div key={g.label}>
            <div className="mb-3 text-sm font-bold text-white">{g.label}</div>
            {g.items.map((i) => <Link key={i.href} href={i.href} className="block py-1 text-sm hover:text-white">{i.title}</Link>)}
          </div>
        ))}
        <div>
          <div className="mb-3 text-sm font-bold text-white">Account</div>
          {[["/pricing", "Pricing"], ["/signup", "Sign up"], ["/login", "Sign in"]].map(([h, l]) => <Link key={h} href={h} className="block py-1 text-sm hover:text-white">{l}</Link>)}
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-sm text-gray-500">© {new Date().getFullYear()} KnowNow. All rights reserved.</div>
    </footer>
  );
}
