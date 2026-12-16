import { Link, useParams } from "react-router-dom";
import ArticleCard from "../components/news/ArticleCard.jsx";
import StoryFilters from "../components/news/StoryFilters.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import Pagination from "../components/ui/Pagination.jsx";
import { CATEGORIES, getCategory } from "../data/news";
import { formatDate } from "../lib/format.js";
import { useStore } from "../store.js";
import { filterPosts } from "../lib/filter.js";
import { sectionImage } from "../lib/images.js";
import { paginate, PAGE_SIZE } from "../lib/paginate.js";
import { todayISO } from "../lib/posts.js";
import { useListParams } from "../lib/useListParams.js";
import NotFound from "./NotFound.jsx";

export default function Category() {
  const { slug } = useParams();
  const category = getCategory(slug);
  const { published } = useStore();
  const { q, range, sort, page, set } = useListParams();

  if (!category) return <NotFound />;

  const inSection = published.filter((p) => p.category === slug);
  const filtered = filterPosts(inSection, { q, range, sort, today: todayISO() });
  const pageData = paginate(filtered, page, PAGE_SIZE);

  return (
    <>
      <PageHero
        image={sectionImage(slug, 1800)}
        fallback={category.gradient}
        eyebrow="Section"
        title={category.name}
        description={category.description}
        stats={[
          { label: "Stories", value: inSection.length },
          { label: "Latest", value: inSection[0] ? formatDate(inSection[0].date) : "-" },
        ]}
        compact
      >
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-300">
          <Link to="/" className="hover:text-white">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="font-semibold text-white">{category.name}</span>
        </nav>
      </PageHero>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <nav aria-label="Sections" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          {CATEGORIES.map((c) => {
            const active = c.slug === slug;
            return (
              <Link
                key={c.slug}
                to={`/category/${c.slug}`}
                aria-current={active ? "page" : undefined}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  active ? "bg-ink text-white" : "bg-white text-ink-soft ring-1 ring-slate-200 hover:text-ink"
                }`}
              >
                {c.name}
              </Link>
            );
          })}
        </nav>

        <div className="mt-6">
          <StoryFilters q={q} range={range} sort={sort} showCategory={false} total={filtered.length} onChange={set} />
        </div>

        {pageData.items.length > 0 ? (
          <>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {pageData.items.map((p) => (
                <ArticleCard key={p.id} article={p} />
              ))}
            </div>
            <Pagination
              page={pageData.page}
              totalPages={pageData.totalPages}
              total={pageData.total}
              onChange={(p) => set({ page: p })}
            />
          </>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center sm:p-14">
            <p className="text-lg font-semibold text-ink">
              {inSection.length === 0 ? "No stories yet" : "No stories match these filters"}
            </p>
            <p className="mt-2 text-sm text-ink-soft">
              {inSection.length === 0
                ? `Check back soon for the latest ${category.name.toLowerCase()} news.`
                : "Try a different keyword or date range."}
            </p>
          </div>
        )}
      </div>
    </>
  );
}
