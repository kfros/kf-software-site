"use client";

import { useState } from "react";
import { Download, RotateCw } from "lucide-react";
import { csvHref } from "./csvHref";
import type { Language } from "./examples";
import report from "./exhibitors.json";

// Results of the C# sample for two fixed lists. All three scenarios start
// with Korvia in the CRM and include a second pass over the same files.
const { sources, scenarios } = report;
const shows = Array.from(new Map(sources.map(({ file, event }) => [file, event])));
const existingAccountId = "K-104";
type Scenario = (typeof scenarios)[number];

const copy = {
  en: {
    lead: "The Poznań list says “Korvia sp. z o.o.” and the Łódź list says “KORVIA”. Both use ID K-104, so the two bookings go on one CRM record and Ewa stays in charge of the account.",
    question: "Who booked booth B20 in Łódź?",
    hint: "Velora appears on both lists. The Łódź list is missing its ID. Try each reply from the organiser.",
    choices: { pending: "ID unknown", same: "Same company", different: "Different company" },
    pending: "Keep B20 out of the CRM until the organiser confirms the ID.",
    same: "Keep both Velora booths, F14 and B20, on the same record.",
    different: "Create a separate Velora record for B20. The two companies share a name.",
    companies: "Companies in CRM", visits: "Booth bookings", review: "Rows to check",
    company: "Company", id: "Company ID", owner: "Account owner", booth: "Booth",
    result: "CRM records after import", action: "Action", add: "Create record", update: "Add bookings",
    note: "The two Mirado entries have different IDs, so each gets its own record.",
    source: "Source lists", file: "File", row: "Row", show: "Trade show", exhibitor: "Exhibitor",
    missing: "Missing ID", sourceId: "Source ID", finalId: "Resolved ID", decision: "Decision",
    matched: "ID from list", hold: "Hold for review", confirmed: "ID confirmed by organiser (simulation)",
    replay: "Check repeat import", hide: "Hide repeat check",
    newCompanies: "New companies", newVisits: "New bookings",
    export: "CRM records", audit: "Row report",
    scope: "Both lists share a company ID system with the CRM. Each company has at most one booth per show. C# calculated the results of both passes in advance. This demo uses no live CRM.",
  },
  pl: {
    lead: "W Poznaniu wystawca figuruje jako „Korvia sp. z o.o.”, a w Łodzi jako „KORVIA”. Dzięki wspólnemu ID K-104 oba stoiska trafiają na jedną kartę, a Ewa pozostaje opiekunką firmy.",
    question: "Kto zarezerwował stoisko B20 w Łodzi?",
    hint: "Velora jest na obu listach. W pliku z Łodzi brakuje jej ID. Sprawdź możliwe odpowiedzi organizatora.",
    choices: { pending: "Brak ID", same: "Ta sama firma", different: "Inna firma" },
    pending: "Stoisko B20 czeka na potwierdzenie ID przez organizatora.",
    same: "Przypisz oba stoiska, F14 i B20, do jednej karty firmy Velora.",
    different: "Utwórz osobną kartę dla wystawcy ze stoiska B20. Obie firmy nazywają się Velora.",
    companies: "Firmy w CRM", visits: "Udziały w targach", review: "Do sprawdzenia",
    company: "Firma", id: "ID firmy", owner: "Opiekunka firmy", booth: "Stoisko",
    result: "Karty firm po imporcie", action: "Operacja", add: "Dodaj firmę", update: "Dopisz wydarzenia",
    note: "Dwie firmy o nazwie Mirado mają różne ID. Każda otrzymuje osobną kartę.",
    source: "Listy źródłowe", file: "Plik", row: "Wiersz", show: "Targi", exhibitor: "Wystawca",
    missing: "Brak ID", sourceId: "ID źródłowe", finalId: "ID wynikowe", decision: "Decyzja",
    matched: "ID z listy", hold: "Do wyjaśnienia", confirmed: "ID potwierdzone przez organizatora (symulacja)",
    replay: "Sprawdź ponowny import", hide: "Ukryj wynik",
    newCompanies: "Nowe firmy", newVisits: "Nowe udziały w targach",
    export: "Karty firm", audit: "Raport wierszy",
    scope: "Oba katalogi i CRM korzystają ze wspólnego rejestru ID firm. Każda firma ma najwyżej jedno stoisko na danych targach. Wyniki obu importów obliczono wcześniej w C#. Demo działa bez połączenia z zewnętrznym CRM.",
  },
};

function decisionFor({ confirmedId }: Scenario) {
  if (!confirmedId) return "pending";
  return sources.some((row) => row.id === confirmedId) ? "same" : "different";
}

function recordsFor({ companies, attendance }: Scenario) {
  return companies.map((company) => ({
    ...company,
    booths: shows.map(([file]) => attendance.find((v) => v.id === company.id && v.file === file)?.stand ?? ""),
  }));
}

function rowReport(lang: Language, { attendance }: Scenario) {
  const t = copy[lang];
  return csvHref(lang, [
    [t.file, t.row, t.show, t.exhibitor, t.booth, t.sourceId, t.finalId, t.decision],
    ...sources.map(({ file, row, event, name, stand, id }) => {
      const match = attendance.find((v) => v.file === file && v.row === row);
      return [file, row, event, name, stand, id, match?.id ?? "", !match ? t.hold : id ? t.matched : t.confirmed];
    }),
  ]);
}

export function ExhibitorReport({ lang }: { lang: Language }) {
  const [scenario, setScenario] = useState(scenarios[0]);
  const [replayed, setReplayed] = useState(false);
  const t = copy[lang];
  const records = recordsFor(scenario);
  const suffix = (scenario.confirmedId || "pending") + "-" + lang + ".csv";
  const crm = csvHref(lang, [
    [t.id, t.company, t.action, ...shows.map(([, city]) => t.booth + " " + city)],
    ...records.map(({ id, name, booths }) => [id, name, id === existingAccountId ? t.update : t.add, ...booths]),
  ]);
  const metrics = [
    [t.companies, records.length],
    [t.visits, scenario.attendance.length],
    [t.review, scenario.review.length],
  ];

  return (
    <section className="tabular-nums" aria-label={t.result}>
      <p className="max-w-3xl leading-relaxed">{t.lead}</p>
      <details className="mt-3 border-y border-border text-sm">
        <summary className="cursor-pointer py-3 font-semibold text-brand">
          {t.source} · poznan.csv + lodz.csv
        </summary>
        <div className="grid gap-6 pb-5 md:grid-cols-2">
          {shows.map(([file, city]) => (
            <table key={file} className="w-full text-left text-xs sm:text-sm">
              <caption className="py-2 text-left font-semibold">{city} · {file}</caption>
              <thead className="text-ink-muted">
                <tr><th>{t.row}</th><th>{t.exhibitor}</th><th>{t.id}</th><th>{t.booth}</th></tr>
              </thead>
              <tbody>
                {sources.filter((row) => row.file === file).map((row) => (
                  <tr key={row.row} className="border-t border-border">
                    <th scope="row" className="py-2 font-normal">{row.row}</th>
                    <td>{row.name}</td>
                    <td className={row.id ? "font-mono" : "font-semibold text-danger"}>{row.id || t.missing}</td>
                    <td>{row.stand}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ))}
        </div>
      </details>

      <h2 id="decision" className="mt-6 text-xl font-bold tracking-tight sm:text-2xl">{t.question}</h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">{t.hint}</p>
      <div role="group" aria-labelledby="decision" className="mt-4 grid grid-cols-3 gap-1.5 sm:gap-3">
        {scenarios.map((option) => (
          <button key={option.confirmedId} type="button" aria-pressed={option === scenario}
            onClick={() => { setScenario(option); setReplayed(false); }}
            className="min-h-16 rounded-lg border border-border bg-surface px-1 py-2 text-sm font-semibold hover:border-brand focus-visible:outline-offset-2 aria-pressed:border-brand aria-pressed:bg-brand-soft aria-pressed:text-brand aria-pressed:ring-1 aria-pressed:ring-brand sm:text-base">
            {t.choices[decisionFor(option)]}
            {option.confirmedId && <code className="block text-xs sm:ml-2 sm:inline sm:text-sm">{option.confirmedId}</code>}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <p className="mt-4 min-h-12 text-sm font-medium leading-relaxed sm:text-base">
          {scenario.review.map(({ file, row }) => (
            <code key={file + row} className="mr-2 text-danger">{file} · {t.row} {row}</code>
          ))}
          {t[decisionFor(scenario)]}
        </p>
        <dl className="grid grid-cols-3 gap-1.5 border-y border-border py-4 sm:gap-3">
          {metrics.map(([label, count]) => (
            <div key={label} className="flex flex-col-reverse justify-end gap-1 sm:flex-row-reverse sm:items-center sm:gap-3">
              <dt className="text-xs font-medium text-ink-muted sm:text-sm">{label}</dt>
              <dd className="text-3xl font-bold tracking-tight sm:text-4xl">{count}</dd>
            </div>
          ))}
        </dl>
      </div>

      <table className="mt-5 w-full table-fixed text-left text-sm">
        <caption className="mb-3 text-left text-lg font-bold">{t.result}</caption>
        <thead className="text-ink-muted">
          <tr>
            <th scope="col" className="w-[45%] pb-2 sm:w-1/2">{t.company} / ID</th>
            {shows.map(([file, city]) => <th key={file} scope="col" className="pb-2">{city}</th>)}
          </tr>
        </thead>
        <tbody>
          {records.map(({ id, name, owner, booths }) => (
            <tr key={id} className="border-y border-border">
              <th scope="row" className="py-2 pr-1 text-left">
                {name}
                <code className="block text-xs font-normal text-ink-muted sm:ml-2 sm:inline">{id}</code>
                {owner && <span className="block text-xs font-medium text-success sm:ml-3 sm:inline">{t.owner} · {owner}</span>}
              </th>
              {booths.map((stand, i) => (
                <td key={shows[i][0]}>
                  <span className={stand === "B20" ? "rounded bg-brand-soft px-1 font-bold text-brand" : ""}>{stand || "—"}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-sm text-ink-muted">{t.note}</p>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
        <button type="button" aria-expanded={replayed} aria-controls="replay" onClick={() => setReplayed(!replayed)}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand px-4 text-on-brand hover:bg-brand-hover">
          <RotateCw aria-hidden="true" size={16} /> {replayed ? t.hide : t.replay}
        </button>
        <a download={"crm-" + suffix} href={crm} className="inline-flex min-h-11 items-center gap-2 text-brand hover:underline">
          <Download aria-hidden="true" size={16} /> {t.export} CSV
        </a>
        <a download={"audit-" + suffix} href={rowReport(lang, scenario)} className="inline-flex min-h-11 items-center gap-2 text-brand hover:underline">
          <Download aria-hidden="true" size={16} /> {t.audit} CSV
        </a>
      </div>
      <p id="replay" aria-live="polite" className="text-sm font-semibold text-success">
        {replayed && (
          <span className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
            <span>{t.newCompanies} · {scenario.replay.newFirms}</span>
            <span>{t.newVisits} · {scenario.replay.newVisits}</span>
          </span>
        )}
      </p>
      <p className="mt-5 max-w-3xl text-sm leading-relaxed text-ink-muted">{t.scope}</p>
    </section>
  );
}
