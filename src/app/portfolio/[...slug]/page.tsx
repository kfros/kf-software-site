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
  const images = [
    { url: preview[lang], width: preview.width, height: preview.height, alt: copy.description },
  ];
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { en: example.path, pl: example.path + "pl/", "x-default": example.path },
    },
    openGraph: {
      title,
      description,
      url,
      images,
      type: "website",
      siteName: "KF Software",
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
    <main lang={lang} className="case-page">
      <header className="case-masthead">
        <div className="frame">
          <a
            href="/"
            className="wordmark"
            aria-label={pl ? "KF Software, strona główna" : "KF Software home"}
          >
            <KfLogoMark className="brand-mark" /> KF Software
          </a>
          <div className="case-tools">
            <nav aria-label={pl ? "Język" : "Language"}>
              {(["en", "pl"] as const).map((code) => (
                <a
                  key={code}
                  href={example.path + (code === "pl" ? "pl/" : "")}
                  hrefLang={code}
                  lang={code}
                  aria-label={code === "pl" ? "Polski" : "English"}
                  aria-current={lang === code ? "page" : undefined}
                >
                  {code.toUpperCase()}
                </a>
              ))}
            </nav>
            <ThemeToggle lang={lang} />
          </div>
        </div>
      </header>
      <div className="frame case-heading">
        <div>
          <nav className="breadcrumbs" aria-label={pl ? "Ścieżka nawigacji" : "Breadcrumb"}>
            <a href="/#portfolio">Portfolio</a>
            <span aria-hidden="true">/</span>
            <span>{copy.topic}</span>
          </nav>
          <h1>{copy.title}</h1>
          <p className="deck">{copy.description}</p>
        </div>
        <dl className="case-facts">
          <dt>{pl ? "Technologia" : "Built with"}</dt>
          <dd>{example.stack}</dd>
          <dt>{pl ? "Dane" : "Data"}</dt>
          <dd>
            {pl
              ? "Dane fikcyjne. Demo przygotowane z pomocą AI."
              : "Fictional records. Demo built with AI assistance."}
          </dd>
        </dl>
      </div>
      <div className="case-workbench">
        <div className="frame">
          <Report lang={lang} />
        </div>
      </div>
      <footer className="frame case-related">
        <h2>{pl ? "Pozostałe przykłady" : "More work samples"}</h2>
        <nav aria-label={pl ? "Pozostałe przykłady" : "More work samples"}>
          {examples
            .filter((item) => item.slug !== example.slug)
            .map((other) => (
              <a key={other.slug} href={other.path + (pl ? "pl/" : "")} hrefLang={lang}>
                {other[lang].topic} <ArrowRight size={16} aria-hidden="true" />
              </a>
            ))}
        </nav>
      </footer>
    </main>
  );
}
