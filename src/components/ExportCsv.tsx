"use client";
export default function ExportCsv({ title, rows }: { title: string; rows: string[][] }) {
  function dl() {
    const esc = (s: string) => `"${s.replace(/"/g, '""')}"`;
    const csv = [["Question", "Answer"], ...rows].map((r) => r.map(esc).join(",")).join("\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = `${title}.csv`; a.click();
  }
  return <button onClick={dl} className="btn btn-line">Export CSV</button>;
}
