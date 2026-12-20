import AuthForm from "@/components/AuthForm";
import { supabaseConfigured } from "@/lib/supabase";
export const dynamic = "force-dynamic";
export default function Page() { return <AuthForm mode="signup" configured={supabaseConfigured()} />; }
