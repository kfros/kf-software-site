import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactModal } from "../contact-modal";
import { PageClarityTags } from "@/components/analytics/PageClarityTags";
import { StoryList, formatDate } from "@/components/editorial/StoryList";
import { editorialTracks, getArticlesByTrack, publishedArticles } from "./blog-posts";

const title = "KF Software Blog";
const description = "Grocery budgeting articles and ChillPup guides for fireworks, wet weather and difficult walks.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog/" },
  openGraph: { title, description, url: "/blog/", type: "website" },
};

export default function BlogLandingPage() {
  const featured = publishedArticles.find((item) => item.slug === "dog-suddenly-scared-to-go-outside")!;
  return (
    <>
      <PageClarityTags siteSection="blog" product="kf_software" pageType="landing" />
      <Header activeItem="Blog" />
      <main className="journal">
        <div className="frame journal-top">
          <h1>Blog</h1>
        </div>
        <article className="frame cover-story">
          <a className="story-image" href={featured.href} aria-label={featured.title}>
            <Image
              src="/media/guides/chillpup-door-sitting.webp"
              alt="A dog sitting at the front door before a walk"
              width={720}
              height={540}
              priority
              sizes="(max-width: 700px) 95vw, 46vw"
            />
          </a>
          <div>
            <p className="story-meta">
              {featured.category} <span>·</span>{" "}
              <time dateTime={featured.dateModified}>{formatDate(featured.dateModified)}</time>
            </p>
            <h2>
              <a href={featured.href}>{featured.title}</a>
            </h2>
            <p className="deck">{featured.description}</p>
            <a className="text-link" href={featured.href}>
              Read the guide <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </article>
        <div className="frame journal-sections">
          {editorialTracks.map((track) => {
            const articles = getArticlesByTrack(track.id).filter((item) => item.slug !== featured.slug);
            if (!articles.length) return null;
            return (
              <section key={track.id} id={track.anchorId}>
                <div className="journal-label">
                  <h2>{track.label}</h2>
                  {track.hubHref && (
                    <a className="text-link" href={track.hubHref}>
                      Browse by situation <ArrowRight size={16} aria-hidden="true" />
                    </a>
                  )}
                </div>
                <StoryList articles={articles} />
              </section>
            );
          })}
        </div>
      </main>
      <Footer />
      <ContactModal />
    </>
  );
}
