import Link from "next/link";
export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2 text-2xl font-extrabold tracking-tight">
      {/* Same artwork as the favicon (app/icon.svg). */}
      <img src="/logo.svg" alt="" width={32} height={32} />
      <span className={dark ? "text-white" : "text-ink"}>KnowNow</span>
    </Link>
  );
}
