import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactModal } from "../../contact-modal";
import { PageClarityTags } from "@/components/analytics/PageClarityTags";
import { StoryList } from "@/components/editorial/StoryList";
import { getChillPupGuides } from "../../blog/blog-posts";
import { AppStoreBadge } from "@/components/AppStoreBadge";
import { GooglePlayBadge } from "@/components/GooglePlayBadge";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "../../store-links";

const title = "ChillPup Guides";
const description =
  "Practical owner-guided articles for walk fear, fireworks, loud noises, wet weather and safe next steps.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/chillpup/guides/" },
  openGraph: { title, description, url: "/chillpup/guides/", type: "website" },
};

export default function ChillPupGuidesHubPage() {
  const guides = getChillPupGuides();
  const categories = Array.from(new Set(guides.map((guide) => guide.category ?? "Other guides")));
  const id = (category: string) => category.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <>
      <PageClarityTags siteSection="guides" product="chillpup" pageType="guides_hub" />
      <Header activeItem="ChillPup" />
      <main className="journal guide-index theme-chillpup">
        <div className="frame">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/blog/">Blog</a>
            <span>/</span>
            <a href="/chillpup/">ChillPup</a>
          </nav>
          <div className="journal-top">
            <h1>ChillPup guides</h1>
            <p className="deck">Choose the situation you’re dealing with today.</p>
          </div>
          <aside className="hub-safety" aria-label="Veterinary safety">
            <strong>When to contact your vet</strong>
            <p>
              ChillPup routines are owner-guided exercises intended for everyday behavioral stress. They
              do not replace veterinary care or medical diagnosis. If your dog shows sudden severe
              symptoms, pain, collapse, or unexplained trembling, contact your veterinarian immediately.
            </p>
          </aside>
          <nav className="situation-links" aria-label="Find a guide by situation">
            {categories.map((category) => (
              <a key={category} href={"#" + id(category)}>
                {category}
              </a>
            ))}
          </nav>
          {categories.map((category) => (
            <section key={category} id={id(category)} className="guide-category">
              <h2>{category}</h2>
              <StoryList
                articles={guides.filter((guide) => (guide.category ?? "Other guides") === category)}
              />
            </section>
          ))}
          <section className="guide-hub-app">
            <h2>
              <a href="/chillpup/">ChillPup routines</a>
            </h2>
            <div className="stores">
              <a href={APP_STORE_URL} aria-label="Download ChillPup on the App Store">
                <AppStoreBadge />
              </a>
              <a href={GOOGLE_PLAY_URL} aria-label="Get ChillPup on Google Play">
                <GooglePlayBadge />
              </a>
            </div>
          </section>
        </div>
      </main>
      <Footer />
      <ContactModal />
    </>
  );
}
