import { Link } from "react-router-dom";
import { getCategory } from "../../data/news";
import { formatDate } from "../../lib/format.js";
import { coverUrl } from "../../lib/images.js";
import Photo from "../ui/Photo.jsx";

export function CategoryBadge({ slug }) {
  const category = getCategory(slug);
  if (!category) return null;
  return (
    <span
      className="inline-block rounded-full px-2.5 py-1 text-xs font-semibold"
      style={{ backgroundColor: category.tint, color: category.color }}
    >
      {category.name}
    </span>
  );
}

// Story photo (decorative: the title next to it names the story).
export function ArticleCover({ post, className = "" }) {
  const category = getCategory(post.category);
  return <Photo src={coverUrl(post, 800)} fallback={category?.gradient} className={className} />;
}

export default function ArticleCard({ article, variant = "default" }) {
  const horizontal = variant === "horizontal";

  return (
    <Link
      to={`/article/${article.slug}`}
      className={`group flex overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md ${
        horizontal ? "gap-4 p-3" : "flex-col"
      }`}
    >
      <ArticleCover
        post={article}
        className={horizontal ? "h-24 w-28 shrink-0 rounded-xl sm:h-28 sm:w-36" : "aspect-[16/10] w-full"}
      />

      <div className={horizontal ? "flex min-w-0 flex-col justify-center" : "flex flex-1 flex-col p-5"}>
        <div>
          <CategoryBadge slug={article.category} />
        </div>
        <h3
          className={`mt-2 font-bold leading-snug text-ink transition group-hover:text-accent ${
            horizontal ? "line-clamp-2 text-sm sm:text-base" : "line-clamp-2 text-lg"
          }`}
        >
          {article.title}
        </h3>
        {!horizontal && <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-soft">{article.summary}</p>}
        <p className="mt-auto pt-4 text-xs text-slate-500">
          {article.authorName} · {formatDate(article.date)} · {article.readTime} min read
        </p>
      </div>
    </Link>
  );
}
