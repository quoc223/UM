export function exportToCsv(filename: string, headers: string[], rows: string[][]): void {
  const BOM = "\uFEFF";
  const escape = (v: string) => {
    const s = String(v ?? "");
    return s.includes(",") || s.includes('"') || s.includes("\n")
      ? `"${s.replace(/"/g, '""')}"`
      : s;
  };

  const csvContent =
    BOM +
    headers.map(escape).join(",") +
    "\n" +
    rows.map(row => row.map(escape).join(",")).join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
