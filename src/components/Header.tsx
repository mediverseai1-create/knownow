"use client";
import Link from "next/link";
import { useState } from "react";
import { NAV } from "@/lib/content";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2 text-2xl font-extrabold tracking-tight">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-cyan-400 via-magenta to-orange-400 text-sm text-white">K</span>
      <span className={dark ? "text-white" : "text-ink"}>KnowNow</span>
    </Link>
  );
}

const Chev = () => <svg width="12" height="12" viewBox="0 0 12 12"><path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round"/></svg>;

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center gap-6 xl:gap-10 px-6">
        <Logo />
        <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
          {NAV.map((g) => (
            <div key={g.label} className="group relative">
              <button className="flex items-center gap-1.5 whitespace-nowrap py-6 text-[15px] font-medium">{g.label}<Chev /></button>
              <div className="invisible absolute left-0 top-[64px] w-80 rounded-xl border border-gray-200 bg-white p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                {g.items.map((i) => (
                  <Link key={i.href} href={i.href} className="block rounded-lg px-3 py-2.5 hover:bg-mist">
                    <div className="text-[15px] font-semibold">{i.title}</div><div className="text-sm text-gray-500">{i.desc}</div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <Link href="/pricing" className="text-[15px] font-medium">Pricing</Link>
        </nav>
        <div className="ml-auto hidden items-center gap-4 lg:flex">
          <Link href="/login" className="whitespace-nowrap text-[15px] font-semibold">Sign in</Link>
          <Link href="/signup" className="btn btn-line !py-2.5">Sign up</Link>
          <Link href="/signup" className="btn btn-dark !py-2.5">Start Free Trial</Link>
        </div>
        <button className="ml-auto lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
          <svg width="26" height="26" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none"><path d={open ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"} /></svg>
        </button>
      </div>
      {open && (
        <div className="max-h-[80vh] overflow-auto border-t bg-white px-6 pb-6 lg:hidden">
          {NAV.map((g) => (
            <div key={g.label} className="py-3">
              <div className="text-xs font-bold uppercase tracking-wider text-gray-400">{g.label}</div>
              {g.items.map((i) => <Link key={i.href} href={i.href} onClick={() => setOpen(false)} className="block py-2 font-medium">{i.title}</Link>)}
            </div>
          ))}
          <Link href="/pricing" onClick={() => setOpen(false)} className="block py-2 font-medium">Pricing</Link>
          <div className="mt-3 flex gap-3">
            <Link href="/login" className="btn btn-line flex-1">Sign in</Link>
            <Link href="/signup" className="btn btn-dark flex-1">Sign up</Link>
          </div>
        </div>
      )}
    </header>
  );
}
