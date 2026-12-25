import { Link, useNavigate, useParams } from "react-router-dom";
import ArticleCard, { CategoryBadge } from "../components/news/ArticleCard.jsx";
import SectionHeader from "../components/news/SectionHeader.jsx";
import Photo from "../components/ui/Photo.jsx";
import { Icon } from "../components/ui/icons.jsx";
import { getCategory } from "../data/news";
import { useStore } from "../store.js";
import { formatDate } from "../lib/format.js";
import { coverUrl } from "../lib/images.js";
import { buttonClasses } from "../lib/styles.js";
import NotFound from "./NotFound.jsx";

export default function Article() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { posts, published } = useStore();
  const post = posts.find((p) => p.slug === slug || String(p.id) === slug);

  if (!post) return <NotFound />;

  const category = getCategory(post.category);
  const goBack = () =>
    window.history.length > 1
      ? navigate(-1)
      : navigate(`/category/${post.category}`);
  const related = published
    .filter((p) => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  return (
    <article className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      {/* Photo first */}
      <figure>
        <Photo
          src={coverUrl(post, 1600)}
          alt={post.title}
          fallback={category?.gradient}
          className="aspect-[16/9] w-full rounded-2xl shadow-lg ring-1 ring-slate-200 sm:rounded-3xl"
        />
        <figcaption className="mt-3 text-center text-xs text-slate-500">
          Photo for illustration · {category?.name}
        </figcaption>
      </figure>

      {/* Then the text */}
      <div className="mx-auto mt-8 max-w-3xl">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-sm text-slate-500"
        >
          <Link to="/" className="hover:text-ink">
            Home
          </Link>
          <span>/</span>
          <Link to={`/category/${post.category}`} className="hover:text-ink">
            {category?.name}
          </Link>
        </nav>

        <header className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <CategoryBadge slug={post.category} />
            </div>
            <Link
              to={`/posts/${post.id}/edit`}
              className={buttonClasses("outline", "px-4 py-2")}
            >
              Edit story
            </Link>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-slate-200 pb-6 text-sm text-slate-500">
            <span className="font-semibold text-ink">{post.authorName}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readTime} min read</span>
          </div>
        </header>

        <p className="mt-6 border-l-4 border-accent pl-5 text-xl leading-relaxed text-ink-soft">
          {post.summary}
        </p>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-slate-700 sm:text-lg">
          {post.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        {post.tags.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white px-3 py-1 text-xs font-medium text-ink-soft ring-1 ring-slate-200"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mx-auto mt-14 max-w-3xl rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 sm:p-5">
        <button
          type="button"
          onClick={goBack}
          className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-ink py-2 pl-2 pr-5 text-sm font-semibold text-white shadow-md transition hover:-translate-x-0.5 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-white/15 transition group-hover:bg-accent">
            <Icon name="chevronLeft" size={16} />
          </span>
          Back
        </button>
      </div>

      {related.length > 0 && (
        <section className="mt-16 border-t border-slate-200 pt-12 sm:mt-20">
          <SectionHeader
            title={`More in ${category?.name}`}
            to={`/category/${post.category}`}
          />
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((p) => (
              <ArticleCard key={p.id} article={p} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
