import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactModal } from "../contact-modal";
import { PageClarityTags } from "@/components/analytics/PageClarityTags";
import { brandIdentity } from "../content";

const title = "About KF Software and Kyryl Frosyniak";
const description =
  "KF Software is the independent software studio of Kyryl Frosyniak in Wrocław, Poland.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about/" },
  openGraph: { title, description, url: "/about/", type: "website" },
};

export default function AboutPage() {
  return (
    <>
      <PageClarityTags siteSection="about" product="kf_software" pageType="landing" />
      <Header activeItem="About" />
      <main className="studio">
        <div className="frame service-lead about-lead">
          <div>
            <p className="byline">About KF Software</p>
            <h1 id="kyryl-frosyniak">{brandIdentity.founderName}</h1>
            <p className="deck">
              I’m a software developer in Wrocław, Poland. My banking work has included migrating
              business logic from C++ to C#, building loan simulations and generating reports.
            </p>
            <p className="deck">
              Through KF Software I take on engineering projects and publish tools of my own, including
              ChillPup and the payday balance calculator.
            </p>
            <div className="actions">
              <a className="action" href="/#portfolio">
                Explore the portfolio
              </a>
              <a className="text-link" href="/support/#contact">
                Contact me
              </a>
            </div>
          </div>
          <aside className="project-start" aria-labelledby="identity-heading">
            <h2 id="identity-heading">Business details</h2>
            <p>
              {brandIdentity.legalName}
              <br />
              {brandIdentity.location}
            </p>
            <p>{brandIdentity.taxIdentifiers}</p>
            <a className="text-link" href="/business-details/">
              Full registration details
            </a>
            <a className="text-link" href={"mailto:" + brandIdentity.email}>
              {brandIdentity.email}
            </a>
          </aside>
        </div>
        <section className="studio-band" aria-labelledby="pillars-heading">
          <div className="frame">
            <div className="section-lead">
              <h2 id="pillars-heading">From the studio</h2>
            </div>
            <dl className="service-list">
              <div>
                <dt>
                  <a href="/engineering/">Engineering</a>
                </dt>
                <dd>.NET development, SQL migrations and data imports for business systems.</dd>
              </div>
              <div>
                <dt>
                  <a href="/#products">Products</a>
                </dt>
                <dd>
                  Guided routines for dog owners and a calculator for planning the days before payday.
                </dd>
              </div>
              <div>
                <dt>
                  <a href="/blog/">Blog</a>
                </dt>
                <dd>Read the ChillPup guides on fireworks, wet weather and difficult walks.</dd>
              </div>
            </dl>
          </div>
        </section>
      </main>
      <Footer />
      <ContactModal />
    </>
  );
}
