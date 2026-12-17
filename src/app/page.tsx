import { WorkIndex } from "@/components/WorkIndex";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AppStoreBadge } from "@/components/AppStoreBadge";
import { GooglePlayBadge } from "@/components/GooglePlayBadge";
import { PageClarityTags } from "@/components/analytics/PageClarityTags";
import { ContactModal } from "./contact-modal";
import { brandIdentity, heroContent } from "./content";
import { examples } from "./portfolio/examples";
import paymentSample from "./portfolio/payments.json";
import { publishedArticles } from "./blog/blog-posts";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "./store-links";

const payment = examples.find((example) => example.slug === "payment-reconciliation")!;
const balanceExample = paymentSample.scenarios[0].once;
const money = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 2 });

function InvoicePreview() {
  return (
    <figure className="invoice-preview">
      <figcaption>
        <span>Payment reconciliation</span>
        <span>Fictional data</span>
      </figcaption>
      <div className="invoice-line">
        <span>Invoice</span>
        <code>{paymentSample.invoice.number}</code>
      </div>
      <p className="invoice-amount">
        <small>PLN</small> {money.format(paymentSample.invoice.amount)}
      </p>
      <table>
        <caption className="sr-only">Two entries in the bank export</caption>
        <thead>
          <tr>
            <th>Transfer ID</th>
            <th>Amount</th>
            <th>Import result</th>
          </tr>
        </thead>
        <tbody>
          {balanceExample.entries.map(({ row, treatment }) => (
            <tr key={row.line}>
              <td>
                <code>{row.payment.id}</code>
              </td>
              <td>{money.format(row.payment.amount)}</td>
              <td>{treatment === "Repeat" ? "Duplicate" : treatment}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="invoice-total">
        <span>Balance due</span>
        <strong>PLN {money.format(balanceExample.outstanding!)}</strong>
      </div>
      <a href={payment.path}>
        Compare the three scenarios <ArrowRight size={16} aria-hidden="true" />
      </a>
    </figure>
  );
}

export default function MainLanding() {
  return (
    <>
      <PageClarityTags siteSection="home" product="kf_software" pageType="landing" />
      <Header activeItem="Home" />
      <main id="home" className="studio">
        <section className="frame studio-lead" aria-labelledby="studio-title">
          <div className="studio-intro">
            <p className="byline">
              {brandIdentity.founderName}
              <span aria-hidden="true"> / </span>
              {brandIdentity.location}
            </p>
            <h1 id="studio-title">{heroContent.heading}</h1>
            <p className="deck">{heroContent.subheading}</p>
            <div className="actions">
              <a className="action" href="#portfolio">
                Explore the portfolio <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a className="text-link" href="#contact">
                Discuss a project
              </a>
            </div>
          </div>
          <InvoicePreview />
        </section>

        <section id="portfolio" className="studio-band" aria-labelledby="portfolio-heading">
          <div className="frame">
            <div className="section-lead">
              <h2 id="portfolio-heading">Portfolio</h2>
              <p>Three interactive examples. Each uses fictional records you can inspect and export.</p>
            </div>
            <WorkIndex />
          </div>
        </section>

        <section id="products" className="frame studio-section" aria-labelledby="tools-heading">
          <div className="section-lead">
            <h2 id="tools-heading">Tools you can use</h2>
          </div>
          <div className="tool-pair">
            <article className="product-feature">
              <Image
                src="/media/guides/chillpup-walk-day-looking-back.webp"
                width={560}
                height={500}
                sizes="(max-width: 700px) 100vw, 260px"
                alt="A dog looking back during a walk"
              />
              <div>
                <h3>
                  <a href="/chillpup/">ChillPup</a>
                </h3>
                <p>
                  Short, guided routines for dog owners dealing with fireworks, night walks or a dog that
                  stops at the door.
                </p>
                <a className="text-link" href="/chillpup/">
                  See the app <ArrowRight size={16} aria-hidden="true" />
                </a>
                <div className="stores">
                  <a href={APP_STORE_URL} aria-label="Download ChillPup on the App Store">
                    <AppStoreBadge />
                  </a>
                  <a href={GOOGLE_PLAY_URL} aria-label="Get ChillPup on Google Play">
                    <GooglePlayBadge />
                  </a>
                </div>
              </div>
            </article>
            <article className="payday-feature">
              <h3>
                <a href="/tools/payday-balance/">Payday balance calculator</a>
              </h3>
              <p>
                Enter your balance, unpaid bills, planned spending and a buffer to estimate what you
                could move before payday. Your figures stay in your browser.
              </p>
              <a className="text-link" href="/tools/payday-balance/">
                Open calculator <ArrowRight size={16} aria-hidden="true" />
              </a>
            </article>
          </div>
        </section>

        <section className="frame studio-section studio-columns" aria-labelledby="engineering-heading">
          <div>
            <h2 id="engineering-heading">Engineering</h2>
            <p className="deck-small">
              C# and .NET services, SQL migrations and data imports. A file, a failing example or a
              report is a good starting point.
            </p>
            <a className="text-link" href="/engineering/">
              Explore engineering services <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div>
            <h2>From the blog</h2>
            <ul className="studio-journal">
              {publishedArticles.slice(0, 3).map((article) => (
                <li key={article.slug}>
                  <a href={article.href}>
                    {article.title}
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <a href="/blog/" className="text-link">
              All articles
            </a>
          </div>
        </section>

        <section id="contact" className="studio-contact">
          <div className="frame section-lead">
            <div>
              <h2>Discuss a project</h2>
              <p>What goes in, what should come out, and where does it go wrong?</p>
            </div>
            <div className="actions">
              <a className="action" href="/support/#contact">
                Open contact form <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a className="text-link" href={"mailto:" + brandIdentity.email}>
                {brandIdentity.email}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ContactModal />
    </>
  );
}
