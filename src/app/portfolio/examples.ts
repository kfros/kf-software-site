const catalogPreview = "/samples/catalog/preview.png";

export const examples = ([
  {
    slug: "payment-reconciliation",
    stack: "C# / .NET",
    preview: {
      en: "/samples/payments/preview-en.png",
      pl: "/samples/payments/preview-pl.png",
      width: 1200,
      height: 900,
      alt: "Matching transfer IDs leave PLN 600 due. Two distinct IDs leave PLN 200 due.",
    },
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
    preview: {
      en: catalogPreview,
      pl: catalogPreview,
      width: 1000,
      height: 750,
      alt: "A supplier row before and after conversion, with errors listed by source line and SKU.",
    },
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
  {
    slug: "exhibitor-crm",
    stack: "C# / .NET",
    preview: {
      en: "/samples/exhibitors/preview-en.png",
      pl: "/samples/exhibitors/preview-pl.png",
      width: 1200,
      height: 900,
      alt: "Korvia’s booths A12 in Poznań and D09 in Łódź share one CRM record under ID K-104.",
    },
    en: {
      topic: "Exhibitor CRM import",
      title: "Two exhibitor lists. How many companies?",
      description: "Match exhibitors across two trade shows. Resolve a missing ID, check the repeat import and download the CRM records and row-by-row report.",
    },
    pl: {
      topic: "Import wystawców do CRM",
      title: "Dwie listy wystawców. Ile firm w CRM?",
      description: "Porównaj listy z dwóch targów. Uzupełnij brakujące ID, sprawdź wynik ponownego importu i pobierz plik dla CRM oraz raport dla każdego wiersza.",
    },
  },
] as const).map((example) => ({ ...example, path: `/portfolio/${example.slug}/` }));

export type Language = "en" | "pl";
