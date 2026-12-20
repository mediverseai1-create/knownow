import { serverClient } from "@/lib/supabase";
import DocManager from "@/components/DocManager";
export default async function Docs() {
  const sb = await serverClient();
  const { data } = await sb.from("documents").select("id,title,char_count,created_at").order("created_at", { ascending: false });
  return (<div className="max-w-3xl"><h1 className="text-3xl font-bold">Documents</h1><p className="mt-2 text-gray-600">Everything here is searchable by Ask and Questionnaires.</p><DocManager docs={data ?? []} /></div>);
}
