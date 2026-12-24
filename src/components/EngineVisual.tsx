export default function EngineVisual() {
  const steps = [["Analyze", "3 passages matched"], ["Decide", "Evidence is sufficient"], ["Answer", "Yes. Data is encrypted at rest with AES-256 [1]."]];
  return (
    <div className="rounded-3xl bg-gradient-to-br from-ink via-[#2b1a4a] to-magenta p-5 shadow-2xl sm:p-8">
      <div className="rounded-xl bg-white p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Buyer question</p>
        <p className="mt-1 text-lg font-semibold">Do you encrypt customer data at rest?</p>
        <ol className="mt-4 space-y-3">{steps.map(([t, d]) => <li key={t} className="rounded-lg bg-mist p-3"><p className="text-xs font-bold uppercase tracking-widest text-magenta">{t}</p><p className="text-[15px] text-gray-700">{d}</p></li>)}</ol>
      </div>
      <p className="mt-3 text-center text-xs text-white/70">Example workflow</p>
    </div>
  );
}
