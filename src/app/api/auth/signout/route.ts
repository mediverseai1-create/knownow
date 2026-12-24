import { serverClient } from "@/lib/supabase";
import { redirectTo } from "@/lib/redirect";
export async function POST() {
  const sb = await serverClient(); await sb.auth.signOut();
  return redirectTo("/");
}
