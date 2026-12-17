import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { examples } from "@/app/portfolio/examples";

export function WorkIndex() {
  return (
    <div className="work-list">
      {examples.map(({ slug, preview, stack, en, pl, path }) => (
        <article key={slug} className="work-entry">
          <a className="work-image" href={path} aria-label={en.topic}>
            <Image
              src={preview.en}
              width={preview.width}
              height={preview.height}
              alt={preview.alt}
              sizes="(max-width: 700px) 140px, 210px"
            />
          </a>
          <div className="work-copy">
            <p className="byline">{stack}</p>
            <h3>
              <a href={path}>{en.topic}</a>
            </h3>
            <p>{en.description}</p>
          </div>
          <div className="work-links">
            <a className="text-link" href={path} aria-label={en.topic + " in English"}>
              Open demo <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href={path + "pl/"} lang="pl" hrefLang="pl" aria-label={pl.topic + " po polsku"}>
              Po polsku
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
