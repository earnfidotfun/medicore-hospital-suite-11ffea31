export type Table = { headers: string[]; rows: (string | number)[][] };

function download(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function exportCsv(t: Table, filename: string) {
  const esc = (v: string | number) => { const s = String(v); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  const body = [t.headers, ...t.rows].map((r) => r.map(esc).join(",")).join("\n");
  download(new Blob([body], { type: "text/csv;charset=utf-8" }), filename.endsWith(".csv") ? filename : `${filename}.csv`);
}
export async function exportXlsx(t: Table, filename: string) {
  const { default: writeXlsxFile } = await import("write-excel-file/browser");
  const data = [t.headers.map((h) => ({ value: h, fontWeight: "bold" as const })), ...t.rows.map((r) => r.map((v) => ({ value: v })))];
  const blob = await writeXlsxFile(data as never).toBlob();
  download(blob, filename.endsWith(".xlsx") ? filename : `${filename}.xlsx`);
}
