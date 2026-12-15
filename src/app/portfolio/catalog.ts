import { readFileSync } from "node:fs";
import { join } from "node:path";

// The three PowerShell fixtures have one physical line per record. Preserve blank
// source lines and the quoted CSV text exactly so the display matches each download.
function lines(file: string) {
  return readFileSync(join(process.cwd(), "public", "samples", "catalog", file), "utf8")
    .replace(/^\uFEFF/, "").trimEnd().split(/\r?\n/).slice(1);
}

export function readCatalog() {
  const ready = new Map<string, string>();
  const errors = new Map<number, { code: string; output: string }>();
  for (const output of lines("import-ready.csv")) {
    const sku = output.match(/^"([A-Z0-9_-]+)",/)?.[1];
    if (!sku || ready.has(sku)) throw new Error("Invalid sample SKU in import-ready.csv");
    ready.set(sku, output);
  }
  for (const output of lines("row-errors.csv")) {
    // In this sample each rejected line has one issue. Only read the fixed
    // prefix. The observed value and message may contain commas and quotes.
    const fields = output.match(/^"(\d+)","[^"]*","[^"]*","([A-Z_]+)",/);
    if (!fields || errors.has(Number(fields[1]))) throw new Error("Invalid sample in row-errors.csv");
    errors.set(Number(fields[1]), { code: fields[2], output });
  }

  const records = lines("supplier-export.csv").flatMap((source, i) => {
    if (!source.trim()) return [];
    const line = i + 2;
    const sku = source.split(";", 1)[0].trim().toUpperCase();
    const error = errors.get(line);
    const output = error?.output ?? ready.get(sku);
    if (!output) throw new Error(`Missing PowerShell result for source line ${line}`);
    if (error) errors.delete(line);
    else ready.delete(sku);
    return [{ line, source, output, error: error?.code ?? null }];
  });

  if (ready.size || errors.size) throw new Error("Unmatched PowerShell output rows");
  return records;
}

export type CatalogRecord = ReturnType<typeof readCatalog>[number];
