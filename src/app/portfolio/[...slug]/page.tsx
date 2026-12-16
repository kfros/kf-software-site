import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { KfLogoMark } from "@/components/KfLogoMark";
import { ThemeToggle } from "@/components/ThemeToggle";
import { examples, type Language } from "../examples";
import { readCatalog } from "../catalog";
import { CatalogReport } from "../CatalogReport";
import { ExhibitorReport } from "../ExhibitorReport";
import { PaymentReport } from "../PaymentReport";

type Props = { params: { slug: string[] } };

export const dynamicParams = false;

export function generateStaticParams() {
  return examples.flatMap(({ slug }) => [{ slug: [slug] }, { slug: [slug, "pl"] }]);
}

function resolveSample({ params }: Props) {
  const [name, locale] = params.slug;
  const example = examples.find((item) => item.slug === name);
  if (!example || params.slug.length > 2 || (locale && locale !== "pl")) notFound();
  const lang: Language = locale === "pl" ? "pl" : "en";
  return { example, lang, copy: example[lang], url: example.path + (locale ? "pl/" : "") };
}

export function generateMetadata(props: Props): Metadata {
  const { example, lang, copy, url } = resolveSample(props);
  const title = copy.topic + " · " + example.stack;
  const description = copy.description;
  const { preview } = example;
  const images = [{ url: preview[lang], width: preview.width, height: preview.height, alt: copy.description }];
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { en: example.path, pl: example.path + "pl/", "x-default": example.path },
    },
    openGraph: {
      title, description, url, images, type: "website", siteName: "KF Software",
      locale: lang === "pl" ? "pl_PL" : "en_GB",
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

const reports = {
  "payment-reconciliation": PaymentReport,
  "csv-import": ({ lang }: { lang: Language }) => <CatalogReport lang={lang} records={readCatalog()} />,
  "exhibitor-crm": ExhibitorReport,
};

export default function SamplePage(props: Props) {
  const { example, lang, copy } = resolveSample(props);
  const pl = lang === "pl";
  const Report = reports[example.slug];
  return (
    <main lang={lang} className="mx-auto max-w-5xl px-4 pb-10 text-ink sm:px-8">
      <header className="flex items-center justify-between gap-2 border-b border-border py-4">
        <a
          href="/"
          className="flex min-h-11 items-center gap-2 rounded-lg transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          <KfLogoMark className="h-9 w-9 shrink-0" />
          <span className="text-sm font-bold tracking-tight">
            Kyryl Frosyniak
            <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">KF Software</span>
            <span className="sr-only">{pl ? "Strona główna" : "Home"}</span>
          </span>
        </a>
        <div className="flex items-center gap-1">
          <nav aria-label={pl ? "Język" : "Language"} className="flex text-sm font-bold">
            {(["en", "pl"] as const).map((code) => (
              <a key={code} href={example.path + (code === "pl" ? "pl/" : "")}
                hrefLang={code} lang={code} aria-label={code === "pl" ? "Polski" : "English"}
                aria-current={lang === code ? "page" : undefined}
                className="grid h-11 w-10 place-items-center border-b-2 border-transparent uppercase hover:text-brand aria-[current=page]:border-brand aria-[current=page]:text-brand">
                {code}
              </a>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <div className="mb-6 mt-8 sm:mt-12">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-brand">
          {example.stack} · {copy.topic}
        </p>
        <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">{copy.title}</h1>
        <p className="mt-3 text-sm text-ink-muted">
          {pl ? "Demo na fikcyjnych danych, przygotowane z pomocą AI." : "Demo built with AI assistance using fictional data."}
        </p>
      </div>

      <Report lang={lang} />

      <footer className="mt-9 flex flex-wrap items-center gap-x-6 border-t border-border pt-5 text-sm">
        <span className="w-full text-ink-muted sm:mr-auto sm:w-auto">{pl ? "Pozostałe przykłady" : "More work samples"}</span>
        {examples.filter((item) => item.slug !== example.slug).map((other) => (
          <a key={other.slug} className="inline-flex min-h-11 items-center gap-2 font-semibold text-brand hover:underline"
            href={other.path + (pl ? "pl/" : "")} hrefLang={lang}>
            {other[lang].topic} <ArrowRight aria-hidden="true" size={16} />
          </a>
        ))}
      </footer>
    </main>
  );
}
