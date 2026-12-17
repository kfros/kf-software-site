import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WorkIndex } from "@/components/WorkIndex";
import { ContactModal } from "../contact-modal";
import { PageClarityTags } from "@/components/analytics/PageClarityTags";

const title = "Backend engineering and data integration";
const description =
  "C# and .NET services, SQL migrations, supplier imports and payment reconciliation by Kyryl Frosyniak in Wrocław.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/engineering/" },
  openGraph: { title, description, url: "/engineering/", type: "website" },
};

const work = [
  [
    ".NET backends and APIs",
    "Build or refactor a service, define the inputs it accepts and test its failure cases.",
  ],
  [
    "Imports and integrations",
    "Map supplier columns, compare transaction IDs and send valid records to the next system. Return the rows that need a decision.",
  ],
  [
    "Migrations",
    "Move existing business logic to C# and compare its output with the original. My banking work included loan simulations, calculators and reports.",
  ],
  ["Diagnostics", "Trace a repeatable failure or slow query. Use the same input to verify the change."],
];

export default function EngineeringPage() {
  return (
    <>
      <PageClarityTags siteSection="engineering" product="kf_software" pageType="landing" />
      <Header activeItem="Engineering" />
      <main className="studio">
        <div className="frame service-lead">
          <div>
            <p className="byline">Kyryl Frosyniak · Wrocław, Poland</p>
            <h1>Backend engineering and data integration</h1>
            <p className="deck">
              I work on C# services, SQL databases and the files that move between them.
            </p>
          </div>
          <aside className="project-start" aria-labelledby="engagement-heading">
            <h2 id="engagement-heading">Start with one case</h2>
            <p>
              Describe the input, what happens today and the result you expect. We can agree on the first
              change and how you’ll check it.
            </p>
            <a className="text-link" href="/support/#contact">
              Discuss a project <ArrowRight size={16} aria-hidden="true" />
            </a>
          </aside>
        </div>
        <section id="work-samples" className="studio-band" aria-labelledby="samples-heading">
          <div className="frame">
            <div className="section-lead">
              <h2 id="samples-heading">Work samples</h2>
              <p>Trace a payment, product or exhibitor from a fictional source file to the report.</p>
            </div>
            <WorkIndex />
          </div>
        </section>
        <section className="frame studio-section" aria-labelledby="capabilities-heading">
          <div className="section-lead">
            <h2 id="capabilities-heading">What I work on</h2>
          </div>
          <dl className="service-list">
            {work.map(([name, detail]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <Footer />
      <ContactModal />
    </>
  );
}
