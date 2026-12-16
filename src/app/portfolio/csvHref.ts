import type { Language } from "./examples";

// The fixed demo data uses a semicolon for Polish spreadsheets with decimal commas.
export function csvHref(lang: Language, rows: (string | number)[][]) {
  const csv = rows.map((row) => row.map((field) => '"' + String(field).replace(/"/g, '""') + '"')
    .join(lang === "pl" ? ";" : ",")).join("\r\n");
  return "data:text/csv;charset=utf-8," + encodeURIComponent("\uFEFF" + csv + "\r\n");
}
