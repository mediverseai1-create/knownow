import Link from "next/link";
import { NAV } from "@/lib/content";
import { Logo } from "./Header";
export default function Footer() {
  return (
    <footer className="bg-ink text-gray-300">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-6 py-16 md:grid-cols-6">
        <div className="md:col-span-2">
          <Logo dark />
          <p className="mt-4 max-w-xs text-sm text-gray-400">The answer engine that lets sales teams reply to buyers in seconds, with sources attached.</p>
          <div className="mt-6 flex gap-3">
            <Link href="/signup" className="btn bg-white text-ink hover:bg-gray-200">Sign up</Link>
            <Link href="/login" className="btn border border-gray-600 text-white hover:bg-white/10">Sign in</Link>
          </div>
        </div>
        {NAV.map((g) => (
          <div key={g.label}>
            <div className="mb-3 text-sm font-bold text-white">{g.label}</div>
            {g.items.map((i) => <Link key={i.href} href={i.href} className="block py-1 text-sm hover:text-white">{i.title}</Link>)}
          </div>
        ))}
        <div>
          <div className="mb-3 text-sm font-bold text-white">Plans</div>
          <Link href="/pricing" className="block py-1 text-sm hover:text-white">Pricing</Link>
          <Link href="/signup" className="block py-1 text-sm hover:text-white">Free trial</Link>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-sm text-gray-500">© {new Date().getFullYear()} KnowNow. All rights reserved.</div>
    </footer>
  );
}
