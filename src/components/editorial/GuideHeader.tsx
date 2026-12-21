import Image from "next/image";
import type { ReactNode } from "react";
import { getArticleBySlug } from "@/app/blog/blog-posts";
import { formatDate } from "./StoryList";

interface GuideHeaderProps {
  slug: string;
  photo: { src: string; alt: string };
  links: { href: string; label: string }[];
  children: ReactNode;
  notice?: ReactNode;
}

export function GuideHeader({ slug, photo, links, children, notice }: GuideHeaderProps) {
  const guide = getArticleBySlug(slug);
  if (!guide) throw new Error("Missing published guide: " + slug);
  return (
    <header className="guide-header">
      <div className="frame">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span>/</span>
          <a href="/chillpup/">ChillPup</a>
          <span>/</span>
          <a href="/chillpup/guides/">Guides</a>
        </nav>
        <div className="guide-lead">
          <div className="guide-opening">
            <h1>{guide.title}</h1>
            <p className="guide-meta">
              By <a href={guide.authorUrl || "/about/"}>{guide.authorName}</a> <span>·</span> Published{" "}
              <time dateTime={guide.datePublished}>{formatDate(guide.datePublished)}</time>
              {guide.datePublished !== guide.dateModified && (
                <>
                  {" "}
                  <span>·</span> Updated{" "}
                  <time dateTime={guide.dateModified}>{formatDate(guide.dateModified)}</time>
                </>
              )}
            </p>
            <div className="guide-summary">
              <h2>What to do first</h2>
              <p>{children}</p>
            </div>
            {notice}
            <p>
              <a href={`https://chillpup.pet/?utm_source=kf-software.com&utm_medium=referral&utm_campaign=dog_guides&utm_content=${encodeURIComponent(slug)}#help`}>
                Get step-by-step help for your dog on ChillPup
              </a>
            </p>
          </div>
          <Image
            className="guide-cover"
            src={photo.src}
            alt={photo.alt}
            width={600}
            height={540}
            priority
            sizes="(max-width: 740px) 92vw, 38vw"
          />
        </div>
        <nav className="guide-contents" aria-label="In this guide">
          <h2>In this guide</h2>
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
