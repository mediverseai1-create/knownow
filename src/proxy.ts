import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function proxy(req: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const p = req.nextUrl.pathname;
  const go = (path: string, search = "") => { const u = req.nextUrl.clone(); u.pathname = path; u.search = search; return NextResponse.redirect(u); };
  let res = NextResponse.next({ request: req });
  if (!url || !key) return p.startsWith("/dashboard") ? go("/login", "?notice=unavailable") : res;
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        list.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
      },
    },
  });
  const { data } = await supabase.auth.getUser();
  if (!data.user && p.startsWith("/dashboard")) return go("/login");
  if (data.user && (p === "/login" || p === "/signup")) {
    const plan = req.nextUrl.searchParams.get("plan");
    return plan ? go("/checkout", `?plan=${encodeURIComponent(plan)}`) : go("/dashboard");
  }
  return res;
}
export const config = { matcher: ["/dashboard/:path*", "/login", "/signup"] };
