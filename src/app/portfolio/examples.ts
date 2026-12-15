export const examples = [
  {
    slug: "payment-reconciliation",
    stack: "C# / .NET",
    en: {
      topic: "Payment reconciliation",
      title: "One payment or two?",
      description: "Two PLN 400 entries against a PLN 1,000 invoice. Compare transfer IDs, check the balances and see what happens on a second import.",
    },
    pl: {
      topic: "Uzgadnianie wpłat",
      title: "Jedna wpłata czy dwie?",
      description: "Faktura na 1 000 zł i dwa wpisy po 400 zł. Porównaj salda dla różnych identyfikatorów przelewów i sprawdź wynik ponownego importu.",
    },
  },
  {
    slug: "csv-import",
    stack: "PowerShell",
    en: {
      topic: "Supplier CSV import",
      title: "Which rows can be imported?",
      description: "A sample supplier file contains 14 records. Six passed validation. Trace the other eight back to the original file, including two prices for the same SKU.",
    },
    pl: {
      topic: "Import CSV od dostawcy",
      title: "Które wiersze można zaimportować?",
      description: "W przykładowym pliku dostawcy jest 14 rekordów. Sześć wierszy przeszło walidację. Sprawdź pozostałe osiem, w tym dwie ceny dla tego samego SKU.",
    },
  },
].map((example) => ({ ...example, path: `/portfolio/${example.slug}/` }));

export type Language = "en" | "pl";
