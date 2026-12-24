import { ArrowUpRight } from "lucide-react";
import type { ArticleRecord } from "@/app/blog/blog-posts";

export function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

export function StoryList({ articles }: { articles: ArticleRecord[] }) {
  return (
    <ul className="story-list">
      {articles.map((article) => (
        <li key={article.slug}>
          <div className="story-meta">
            {article.category && <span>{article.category}</span>}
            <time dateTime={article.dateModified}>{formatDate(article.dateModified)}</time>
          </div>
          <div>
            <h3>
              <a href={article.href}>
                {article.title} <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </h3>
            <p>{article.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
