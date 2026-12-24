import PageShell from "@/components/PageShell"; import Actions from "@/components/Actions";
export default function NotFound() {
  return <PageShell><section className="mx-auto max-w-2xl px-6 py-28 text-center"><h1 className="h2">This page does not exist</h1><p className="mt-4 text-gray-600">Use the navigation above to continue.</p><div className="flex justify-center"><Actions /></div></section></PageShell>;
}
