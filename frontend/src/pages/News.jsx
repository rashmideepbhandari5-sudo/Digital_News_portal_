import ArticleCard from "../components/news/ArticleCard.jsx";
import StoryFilters from "../components/news/StoryFilters.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import Pagination from "../components/ui/Pagination.jsx";
import { CATEGORIES } from "../data/news";
import { formatDate } from "../lib/format.js";
import { useStore } from "../store.js";
import { filterPosts } from "../lib/filter.js";
import { photoUrl } from "../lib/images.js";
import { paginate, PAGE_SIZE } from "../lib/paginate.js";
import { todayISO } from "../lib/posts.js";
import { useListParams } from "../lib/useListParams.js";

export default function News() {
  const { published } = useStore();
  const { q, cat, range, sort, page, set } = useListParams();

  const filtered = filterPosts(published, { q, cat, range, sort, today: todayISO() });
  const pageData = paginate(filtered, page, PAGE_SIZE);

  return (
    <>
      <PageHero
        image={photoUrl("1507842217343-583bb7270b66", 1800)}
        fallback="linear-gradient(135deg,#0f172a,#334155)"
        eyebrow="Archive"
        title="All news"
        description="Browse the complete archive of every published story across sports, politics, economy and social news. Search by keyword, narrow the list by section or date range, and sort by newest, oldest or title to find exactly what you need."
        stats={[
          { label: "Stories", value: published.length },
          { label: "Sections", value: CATEGORIES.length },
          { label: "Latest", value: published[0] ? formatDate(published[0].date) : "-" },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <StoryFilters q={q} cat={cat} range={range} sort={sort} total={filtered.length} onChange={set} />

        {pageData.items.length > 0 ? (
          <>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center sm:p-14">
            <p className="text-lg font-semibold text-ink">No stories match these filters</p>
            <p className="mt-2 text-sm text-ink-soft">Try a different keyword, section or date range.</p>
            <button
              type="button"
              onClick={() => set({ q: "", cat: "all", range: "all", sort: "newest" })}
              className="mt-5 text-sm font-semibold text-accent hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </>
  );
}
