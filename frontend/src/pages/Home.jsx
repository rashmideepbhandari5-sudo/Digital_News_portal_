import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ArticleCard, { ArticleCover, CategoryBadge } from "../components/news/ArticleCard.jsx";
import SectionHeader from "../components/news/SectionHeader.jsx";
import { CATEGORIES } from "../data/news";
import { useStore } from "../store.js";
import { formatDate } from "../lib/format.js";
import { coverUrl } from "../lib/images.js";
import Photo from "../components/ui/Photo.jsx";
import { buttonClasses } from "../lib/styles.js";
import { ArrowRightIcon, Icon } from "../components/ui/icons.jsx";

// Featured stories first, then the newest. Always returns up to three.
function pickHero(list) {
  const featured = list.filter((p) => p.featured);
  return [...featured, ...list.filter((p) => !p.featured)].slice(0, 3);
}

function Ticker({ items }) {
  if (items.length === 0) return null;
  const loop = [...items, ...items];
  return (
    <div className="flex overflow-hidden bg-ink text-white">
      <span className="shrink-0 bg-accent px-4 py-2.5 text-xs font-bold uppercase tracking-widest">Latest</span>
      <div className="relative min-w-0 flex-1 overflow-hidden">
        <div className="animate-ticker flex w-max items-center py-2.5 text-sm">
          {loop.map((p, i) => (
            <Link
              key={`${p.id}-${i}`}
              to={`/article/${p.slug}`}
              aria-hidden={i >= items.length || undefined}
              tabIndex={i >= items.length ? -1 : undefined}
              className="px-6 whitespace-nowrap hover:text-accent"
            >
              {p.title}
              <span className="ml-6 text-slate-500">•</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function HeroStory({ post }) {
  const category = CATEGORIES.find((c) => c.slug === post.category);
  return (
    <Link
      to={`/article/${post.slug}`}
      className="group relative flex min-h-[340px] flex-1 flex-col justify-end overflow-hidden rounded-3xl text-white shadow-lg sm:min-h-[560px]"
    >
      <Photo src={coverUrl(post, 1600)} alt={post.title} fallback={category?.gradient} className="absolute inset-0" />
      <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/50 to-transparent" />
      <div className="relative p-5 sm:p-10">
        <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
          {category?.name}
        </span>
        <h2 className="mt-4 max-w-2xl text-2xl font-extrabold leading-tight decoration-2 underline-offset-4 group-hover:underline sm:text-4xl">
          {post.title}
        </h2>
        <p className="mt-3 line-clamp-2 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">{post.summary}</p>
        <p className="mt-4 text-xs text-slate-300">
          {post.authorName} · {formatDate(post.date)} · {post.readTime} min read
        </p>
      </div>
    </Link>
  );
}

function SideStory({ post }) {
  return (
    <Link
      to={`/article/${post.slug}`}
      className="group flex flex-1 flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:shadow-md"
    >
      <ArticleCover post={post} className="h-48 w-full shrink-0 lg:h-auto lg:min-h-40 lg:flex-1" />
      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <CategoryBadge slug={post.category} />
          <span className="text-xs font-medium text-slate-500">{formatDate(post.date)}</span>
        </div>
        <h3 className="mt-3 line-clamp-3 text-lg font-bold leading-snug text-ink transition group-hover:text-accent">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">{post.summary}</p>
      </div>
    </Link>
  );
}

function WriteCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-ink p-6 text-white">
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/30 blur-2xl" aria-hidden="true" />
      <h2 className="relative text-xl font-extrabold">Share your story</h2>
      <p className="relative mt-2 text-sm leading-relaxed text-slate-300">
        Write a story and publish it instantly. Edit or delete it any time.
      </p>
      <div className="relative mt-5 flex flex-wrap gap-3">
        <Link to="/write" className={buttonClasses("primary")}>
          Write a story
        </Link>
        <Link to="/manage" className={buttonClasses("onDark")}>
          Manage stories
        </Link>
      </div>
    </div>
  );
}

export default function Home() {
  const { published } = useStore();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const [mainStory, ...sideStories] = pickHero(published);
  const sideTwo = sideStories.slice(0, 2);
  const latest = published.slice(0, 6);
  const trendingList = published.filter((p) => p.trending);
  const trending = (trendingList.length ? trendingList : published).slice(0, 5);

  const sections = CATEGORIES.map((c) => {
    const inSection = published.filter((p) => p.category === c.slug);
    return { ...c, count: inSection.length, items: inSection.slice(0, 3) };
  });

  function handleSearch(e) {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/news?q=${encodeURIComponent(q)}` : "/news");
  }

  return (
    <div>
      <Ticker items={published.slice(0, 6)} />

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
        {/* Search + section shortcuts */}
        <section className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <form onSubmit={handleSearch} role="search" className="relative">
            <label htmlFor="home-search" className="sr-only">
              Search stories
            </label>
            <Icon name="search" size={20} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              id="home-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search stories, topics or authors"
              className="w-full rounded-2xl border border-slate-300 bg-white py-3.5 pl-12 pr-28 text-base shadow-sm outline-none focus:border-ink focus:ring-2 focus:ring-slate-200"
            />
            <button type="submit" className={buttonClasses("dark", "absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2")}>
              Search
            </button>
          </form>
          <div className="relative sm:w-44">
            <label htmlFor="home-section" className="sr-only">
              Browse a section
            </label>
            <select
              id="home-section"
              value=""
              onChange={(e) => e.target.value && navigate(`/category/${e.target.value}`)}
              className="h-full w-full cursor-pointer appearance-none rounded-2xl border border-slate-300 bg-white py-3.5 pl-4 pr-10 text-sm font-semibold text-ink shadow-sm outline-none transition hover:border-slate-400 focus:border-ink focus:ring-2 focus:ring-slate-200"
            >
              <option value="">Browse a section</option>
              {sections.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name} ({s.count})
                </option>
              ))}
            </select>
            <Icon name="chevronRight" size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 rotate-90 text-slate-500" />
          </div>
        </section>

        {/* Hero */}
        {mainStory && (
          <section aria-label="Top stories" className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="flex lg:col-span-2">
              <HeroStory post={mainStory} />
            </div>
            <div className="flex flex-col gap-4">
              {sideTwo.map((p) => (
                <SideStory key={p.id} post={p} />
              ))}
            </div>
          </section>
        )}

        {/* Latest + sidebar */}
        <section className="mt-16 grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-accent">Just in</p>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Latest news</h2>
              </div>
              <Link to="/news" className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-ink hover:text-accent">
                View all <ArrowRightIcon />
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {latest.map((p) => (
                <ArticleCard key={p.id} article={p} />
              ))}
            </div>
          </div>

          <aside className="space-y-8">
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <h2 className="text-lg font-extrabold text-ink">Trending now</h2>
              <ol className="mt-4 divide-y divide-slate-100">
                {trending.map((p, i) => (
                  <li key={p.id}>
                    <Link
                      to={`/article/${p.slug}`}
                      className="group -mx-3 flex flex-col gap-3 rounded-xl px-3 py-4 transition hover:bg-slate-50 min-[480px]:flex-row min-[480px]:items-start"
                    >
                      <span className="hidden w-6 shrink-0 pt-1 text-center text-2xl font-black text-slate-300 transition group-hover:text-accent min-[480px]:block">
                        {i + 1}
                      </span>
                      <ArticleCover post={p} className="h-44 w-full shrink-0 rounded-xl min-[480px]:h-24 min-[480px]:w-32" />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                          <CategoryBadge slug={p.category} />
                          <span className="text-xs font-medium text-slate-500">{formatDate(p.date)}</span>
                        </div>
                        <p className="mt-2.5 line-clamp-2 text-base font-bold leading-snug text-ink transition group-hover:text-accent">
                          {p.title}
                        </p>
                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">{p.summary}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
            <WriteCard />
          </aside>
        </section>

        {/* Sections */}
        <section className="mt-16 sm:mt-20">
          <SectionHeader eyebrow="Sections" title="Across every section" />
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {sections.map((s) => (
              <div key={s.slug} className="flex flex-col rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                <div className="flex items-center justify-between gap-2">
                  <Link to={`/category/${s.slug}`} className="flex items-center gap-2 font-bold text-ink hover:text-accent">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                    {s.name}
                  </Link>
                  <span className="text-xs text-slate-500">{s.count} stories</span>
                </div>
                <ul className="mt-4 flex-1 divide-y divide-slate-100">
                  {s.items.map((p) => (
                    <li key={p.id}>
                      <Link to={`/article/${p.slug}`} className="group flex items-center gap-3 py-3">
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-2 text-sm font-semibold leading-snug text-ink group-hover:text-accent">
                            {p.title}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {formatDate(p.date)} · {p.readTime} min
                          </p>
                        </div>
                        <ArticleCover post={p} className="h-14 w-14 shrink-0 rounded-lg" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/category/${s.slug}`}
                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold"
                  style={{ color: s.color }}
                >
                  More {s.name} <ArrowRightIcon />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Call to action */}
        <section className="mt-16 overflow-hidden rounded-3xl bg-linear-to-br from-ink to-slate-800 p-6 text-white sm:p-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h2 className="text-2xl font-extrabold sm:text-3xl">Have a story to tell?</h2>
              <p className="mt-3 text-slate-300">
                Publish it right away, then edit or delete it any time.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/write" className={buttonClasses("primary")}>Write a story</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
