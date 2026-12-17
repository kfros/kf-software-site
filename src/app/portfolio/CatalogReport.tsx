"use client";

import { useState } from "react";
import { Check, Download, TriangleAlert } from "lucide-react";
import type { Language } from "./examples";
import type { CatalogRecord } from "./catalog";

const explanations: Record<string, Record<Language, string>> = {
  INVALID_PRICE: {
    en: "The price is “abc”. Confirm a positive price in PLN with up to two decimal places.",
    pl: "W polu ceny wpisano „abc”. Podaj dodatnią cenę w PLN z maksymalnie dwoma miejscami po przecinku.",
  },
  INVALID_QUANTITY: {
    en: "Stock is −3. Check the count with the supplier before importing it.",
    pl: "Stan magazynowy wynosi −3. Przed importem potwierdź ilość u dostawcy.",
  },
  INVALID_DATE: {
    en: "February 31 is not a valid date. Ask the supplier when the new price takes effect.",
    pl: "Luty nie ma 31 dni. Ustal z dostawcą, od kiedy obowiązuje cena.",
  },
  MISSING_NAME: {
    en: "The product name is empty. Fill it in before importing WH-007.",
    pl: "Brakuje nazwy produktu. Uzupełnij ją przed importem WH-007.",
  },
  DUPLICATE_SKU: {
    en: "Lines 10 and 11 both become WH-008 after trimming and uppercasing. Their prices differ by PLN 1.00. Both rows stay out until the supplier confirms the price.",
    pl: "Po usunięciu spacji i zmianie liter na wielkie wiersze 10 i 11 mają ten sam SKU, WH-008. Ceny różnią się o 1 zł. Oba wiersze czekają na potwierdzenie ceny.",
  },
  INVALID_SKU: {
    en: "The supplier left the SKU blank. Confirm the product identifier before importing this row.",
    pl: "Dostawca pominął SKU. Przed importem ustal identyfikator produktu.",
  },
  COLUMN_COUNT: {
    en: "This row has six fields. The header defines five. Check where the extra value belongs.",
    pl: "Wiersz ma sześć pól, a nagłówek przewiduje pięć. Sprawdź, skąd pochodzi dodatkowa wartość.",
  },
};

export function CatalogReport({ lang, records }: { lang: Language; records: CatalogRecord[] }) {
  const pl = lang === "pl";
  const [selected, setSelected] = useState(records[0]);
  const ready = records.filter((row) => !row.error).length;
  const note = selected.error
    ? explanations[selected.error][lang]
    : pl
      ? "PowerShell porządkuje SKU, zapisuje cenę z dwoma miejscami po kropce, dodaje walutę PLN i przekształca datę do formatu RRRR-MM-DD."
      : "PowerShell standardizes the SKU, formats the price to two decimal places, adds PLN as the currency and writes the date as YYYY-MM-DD.";
  const downloads = [
    ["supplier-export.csv", pl ? "Plik dostawcy" : "Supplier file"],
    ["import-ready.csv", pl ? "Gotowe do importu" : "Import file"],
    ["row-errors.csv", pl ? "Raport błędów" : "Error report"],
  ];

  return (
    <section aria-label={pl ? "Wynik walidacji" : "Validation results"}>
      <div className="case-stats">
        <p><strong>{records.length}</strong><span>{pl ? "Rekordy w pliku" : "Source records"}</span></p>
        <p><strong className="text-success">{ready}</strong><span>{pl ? "Gotowe do importu" : "Ready to import"}</span></p>
        <p><strong className="text-danger">{records.length - ready}</strong><span>{pl ? "Do poprawy" : "Rejected rows"}</span></p>
      </div>
      <div className="line-inspector"><div>
      <h2 id="line-label">{pl ? "Wybierz wiersz z pliku dostawcy" : "Choose a source line"}</h2>
      <p className="mt-1 text-sm leading-relaxed text-ink-muted">
        {pl ? "Wiersz 1 to nagłówek, a wiersz 4 jest pusty. Porównaj ceny w wierszach 10 i 11."
            : "Line 1 is the header and line 4 is blank. Try comparing the prices on lines 10 and 11."}
      </p>
      <div className="line-picker" role="group" aria-labelledby="line-label">
        {records.map((row) => {
          const Icon = row.error ? TriangleAlert : Check;
          const status = row.error ? (pl ? "Do poprawy" : "Rejected") : (pl ? "Do importu" : "Ready");
          return (
            <button type="button" key={row.line} onClick={() => setSelected(row)}
              aria-label={`${pl ? "Wiersz" : "Line"} ${row.line} · ${status}`}
              aria-pressed={selected.line === row.line}
              className="flex min-h-14 flex-col items-center justify-center gap-1 rounded-md border border-border bg-surface font-mono text-sm font-bold hover:border-brand aria-pressed:border-brand aria-pressed:bg-brand-soft aria-pressed:ring-1 aria-pressed:ring-brand">
              {row.line}
              <Icon size={16} aria-hidden="true" className={row.error ? "text-danger" : "text-success"} />
            </button>
          );
        })}
      </div>
      </div><div className="catalog-output" aria-live="polite" aria-atomic="true">
        <h3 className="text-sm font-bold text-ink-muted">supplier-export.csv · {pl ? "wiersz" : "line"} {selected.line}</h3>
        <code className="mt-2 block whitespace-pre-wrap text-sm [overflow-wrap:anywhere]">{selected.source}</code>
        <h3 className={`mt-5 border-t border-border pt-4 text-sm font-bold ${selected.error ? "text-danger" : "text-success"}`}>
          {selected.error ? "row-errors.csv" : "import-ready.csv"}
        </h3>
        <code className="mt-2 block whitespace-pre-wrap text-sm [overflow-wrap:anywhere]">{selected.output}</code>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-muted">{note}</p>
      </div>
      </div>
      <div className="case-files">
        {downloads.map(([file, label]) => (
          <a key={file} download={file} href={`/samples/catalog/${file}`}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand hover:underline">
            <Download size={16} aria-hidden="true" />{label} (CSV)
          </a>
        ))}
      </div>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
        {pl ? "To zapisany wynik działania skryptu PowerShell. Pliki zachowują angielskie nazwy pól i komunikaty. W pliku dostawcy separatorem jest średnik, a w wynikach przecinek. Wczytaj SKU jako tekst."
            : "These are saved results from a PowerShell run. The supplier file uses semicolons and the two outputs use commas. Import SKUs as text."}
      </p>
    </section>
  );
}
