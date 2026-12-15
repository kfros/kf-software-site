"use client";

import { useState } from "react";
import { Download, RotateCw } from "lucide-react";
import type { Language } from "./examples";
import report from "./payments.json";

const { invoice, scenarios } = report;

// The .NET sample computed both passes. Display and export the same result
// without running a second implementation of reconciliation in the browser.
type Result = (typeof scenarios)[number]["once"];
const copy = {
  en: {
    cases: "Choose an example",
    duplicate: ["Repeated entry", "One transfer appears twice.", "Both rows have the same ID, date and amount. Counting both would understate the balance by PLN 400."],
    separate: ["Two payments", "Both transfers count.", "The amounts and dates match, but the bank assigned a different ID to each transfer."],
    conflict: ["Conflicting amounts", "One ID has two amounts.", "Check BN-7804 against the statement. One row shows PLN 400 and the other PLN 450. Neither amount can be confirmed yet."],
    invoice: "Invoice", balance: "Outstanding balance", held: "Needs review", asOf: "As of",
    row: "Line", id: "Transfer ID", date: "Date", amount: "Amount", result: "Result",
    batch: "Import", total: "Summary", Applied: "Counted", Repeat: "Duplicate skipped", Review: "Check amount",
    again: "Repeat import", reset: "Undo repeat", download: "Download CSV",
    stable: "Import B added no new payments. The balance stayed the same.",
    stillHeld: "Import B contains the same conflict. The balance is still on hold.",
    scope: "The example covers one account and one invoice in PLN. Each transfer has a stable, unique ID within the account. C# calculated the results of both imports in advance.",
    rows: "A and B refer to imports of the same file. Line 1 is the header.",
    demo: "Fictional data",
  },
  pl: {
    cases: "Wybierz przykład",
    duplicate: ["Powtórzony wpis", "Ten sam przelew pojawił się dwa razy.", "Oba wiersze mają ten sam identyfikator, datę i kwotę. Podwójne odliczenie zaniżyłoby saldo o 400 zł."],
    separate: ["Dwie wpłaty", "Obie wpłaty pomniejszają należność.", "Kwota i data są takie same, ale bank nadał przelewom różne identyfikatory."],
    conflict: ["Konflikt kwot", "Jeden identyfikator, dwie kwoty.", "Sprawdź przelew BN-7804 na wyciągu. Jeden wiersz podaje 400 zł, drugi 450 zł. Saldo czeka na potwierdzenie kwoty."],
    invoice: "Faktura", balance: "Pozostało do zapłaty", held: "Do wyjaśnienia", asOf: "Stan na",
    row: "Wiersz", id: "ID przelewu", date: "Data", amount: "Kwota", result: "Wynik",
    batch: "Import", total: "Podsumowanie", Applied: "Ujęto", Repeat: "Pominięto duplikat", Review: "Sprawdź kwotę",
    again: "Powtórz import", reset: "Cofnij powtórzenie", download: "Pobierz raport CSV",
    stable: "Import B nie dodał nowych wpłat. Saldo pozostało bez zmian.",
    stillHeld: "Import B zawiera ten sam konflikt. Saldo nadal wymaga potwierdzenia.",
    scope: "Przykład obejmuje jedno konto i jedną fakturę w PLN. Każdy przelew ma stały, unikalny identyfikator w obrębie konta. Wyniki obu importów obliczono wcześniej w C#.",
    rows: "A i B oznaczają kolejne odczyty tego samego pliku. Wiersz 1 to nagłówek.",
    demo: "Dane fikcyjne",
  },
};

type Scenario = "duplicate" | "separate" | "conflict";
type Treatment = "Applied" | "Repeat" | "Review";
const batch = (pass: number) => pass === 1 ? "A" : "B";

function csvLink(lang: Language, name: Scenario, result: Result) {
  const t = copy[lang];
  const amount = (n: number) => n.toFixed(2).replace(".", lang === "pl" ? "," : ".");
  const balance = result.outstanding;
  const rows = [
    [t.demo, t.invoice, t.asOf, t.batch, t.row, t.date, t.id, t.amount + " (PLN)", t.result,
      t.invoice + " (PLN)", t.Applied + " (PLN)", t.balance + " (PLN)"],
    ...result.entries.map(({ row, treatment }) => [
      t[name][0], invoice.number, invoice.asOf, batch(row.import), row.line, row.payment.date,
      row.payment.id, amount(row.payment.amount), t[treatment as Treatment], "", "", "",
    ]),
    [t.total, invoice.number, invoice.asOf, "", "", "", "", "", balance === null ? t.held : "",
      amount(invoice.amount), balance === null ? "" : amount(result.applied), balance === null ? "" : amount(balance)],
  ];
  const csv = rows.map((row) => row.map((field) => '"' + String(field).replace(/"/g, '""') + '"')
    .join(lang === "pl" ? ";" : ",")).join("\r\n");
  return "data:text/csv;charset=utf-8," + encodeURIComponent("\uFEFF" + csv + "\r\n");
}

export function PaymentReport({ lang }: { lang: Language }) {
  const [scenario, setScenario] = useState(scenarios[0]);
  const [replayed, setReplayed] = useState(false);
  const t = copy[lang];
  const name = scenario.name as Scenario;
  const result = replayed ? scenario.twice : scenario.once;
  const balance = result.outstanding;
  const decimal = new Intl.NumberFormat(lang === "pl" ? "pl-PL" : "en-GB", {
    minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: "always",
  });
  const money = (n: number) => lang === "pl" ? decimal.format(n) + " zł" : "PLN " + decimal.format(n);

  return (
    <section className="tabular-nums" aria-label={t.invoice + " " + invoice.number}>
      <div className="flex flex-wrap justify-between gap-2 border-t border-border pt-5 text-sm">
        <p className="font-semibold">{t.invoice} {invoice.number} · {money(invoice.amount)}</p>
        <p className="text-ink-muted">{t.asOf} {invoice.asOf}</p>
      </div>
      <div role="group" aria-label={t.cases} className="mt-4 grid grid-cols-3 gap-1 border-b border-border sm:flex sm:gap-8">
        {scenarios.map((item) => (
          <button type="button" key={item.name} aria-pressed={item.name === name}
            className="min-h-12 border-b-2 border-transparent py-2 text-sm font-semibold text-ink-muted hover:text-brand aria-pressed:border-brand aria-pressed:text-brand sm:text-base"
            onClick={() => { setScenario(item); setReplayed(false); }}>
            {t[item.name as Scenario][0]}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div className="grid items-center gap-4 py-6 md:grid-cols-[40%_1fr] md:gap-8">
          <div>
            <p className="text-sm font-semibold text-ink-muted">{t.balance}</p>
            <p className={balance === null ? "mt-2 text-3xl font-bold text-danger" : "mt-1 text-4xl font-bold tracking-tight text-success sm:text-5xl"}>
              {balance === null ? t.held : money(balance)}
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">{t[name][1]}</h2>
            <p className="mt-1 max-w-prose leading-relaxed text-ink-muted">{t[name][2]}</p>
          </div>
        </div>
        {balance !== null && (
          <p className="text-sm font-medium sm:text-base">
            {money(invoice.amount)} − {money(result.applied)} = <strong>{money(balance)}</strong>
          </p>
        )}
        {replayed && <p className="mt-2 text-sm font-semibold">{balance === null ? t.stillHeld : t.stable}</p>}
      </div>
      <table className="mt-6 w-full border-collapse text-left text-xs sm:text-sm">
        <caption className="pb-2 text-left font-semibold">payments.csv · {result.entries[0].row.payment.date}</caption>
        <thead className="border-y border-border text-ink-muted">
          <tr>
            <th scope="col" className="py-2">{t.row}</th>
            <th scope="col">{t.id}</th>
            <th scope="col" className="text-right">{t.amount}</th>
            <th scope="col" className="w-[30%] pl-2 sm:pl-8">{t.result}</th>
          </tr>
        </thead>
        <tbody>
          {result.entries.map(({ row, treatment }) => (
            <tr key={row.import + "-" + row.line} className="border-b border-border">
              <th scope="row" className="py-3 font-mono font-normal text-ink-muted">{batch(row.import)}·{row.line}</th>
              <td><code className={name !== "conflict" ? "whitespace-nowrap bg-brand-soft text-brand" : "whitespace-nowrap"}>{row.payment.id}</code></td>
              <td className={`text-right font-semibold ${name === "conflict" ? "text-danger" : ""}`}>{money(row.payment.amount)}</td>
              <td className={`pl-2 font-semibold sm:pl-8 ${treatment === "Applied" ? "text-success" : treatment === "Review" ? "text-danger" : "text-ink-muted"}`}>
                {t[treatment as Treatment]}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-sm text-ink-muted">{t.rows}</p>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
        <button type="button" onClick={() => setReplayed(!replayed)}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand px-4 text-on-brand hover:bg-brand-hover">
          <RotateCw aria-hidden="true" size={16} /> {replayed ? t.reset : t.again}
        </button>
        <a download={`demo-${name}-${replayed ? "AB" : "A"}-${lang}.csv`} href={csvLink(lang, name, result)}
          className="inline-flex min-h-11 items-center gap-2 text-brand hover:underline">
          <Download aria-hidden="true" size={16} /> {t.download}
        </a>
      </div>
      <p className="mt-5 max-w-3xl text-sm leading-relaxed text-ink-muted">{t.scope}</p>
    </section>
  );
}
