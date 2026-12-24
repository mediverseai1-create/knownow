import Link from "next/link";
export default function Actions({ light = false }: { light?: boolean }) {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <Link href="/signup" className={`btn ${light ? "bg-white text-ink hover:bg-gray-200" : "btn-dark"}`}>Sign up</Link>
      <Link href="/login" className={`btn ${light ? "border border-white/40 text-white hover:bg-white/10" : "btn-line"}`}>Sign in</Link>
    </div>
  );
}
