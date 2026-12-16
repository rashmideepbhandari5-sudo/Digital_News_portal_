import { CATEGORIES } from "../../data/news";
import { DATE_RANGES, SORT_OPTIONS } from "../../lib/filter.js";
import { Icon } from "../ui/icons.jsx";

const FIELD =
  "w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 text-base text-ink outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-ink focus:bg-white focus:ring-4 focus:ring-slate-200 sm:text-sm";

const LABEL = "mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500";

// Section pill (separate) or segment (inside the date control).
function Pill({ active, onClick, children, segment = false }) {
  const look = segment
    ? active
      ? "rounded-lg bg-white text-ink shadow-sm"
      : "rounded-lg text-ink-soft hover:text-ink"
    : active
      ? "rounded-full bg-ink text-white shadow-sm"
      : "rounded-full bg-slate-100 text-ink-soft hover:bg-slate-200 hover:text-ink";
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`shrink-0 cursor-pointer px-4 py-2 text-sm font-semibold transition ${look}`}
    >
      {children}
    </button>
  );
}

// Search, section, date and sort filters. `onChange` receives only the changed keys.
export default function StoryFilters({ q, cat, range, sort, showCategory = true, total, onChange }) {
  const sectionName = CATEGORIES.find((c) => c.slug === cat)?.name;
  const rangeLabel = DATE_RANGES.find((r) => r.value === range)?.label;

  const chips = [];
  if (q) chips.push({ key: "q", label: `“${q}”`, clear: { q: "" } });
  if (showCategory && cat !== "all") chips.push({ key: "cat", label: sectionName, clear: { cat: "all" } });
  if (range !== "all") chips.push({ key: "range", label: rangeLabel, clear: { range: "all" } });
  if (sort !== "newest") {
    chips.push({ key: "sort", label: SORT_OPTIONS.find((s) => s.value === sort)?.label, clear: { sort: "newest" } });
  }

  return (
    <section aria-label="Filter stories" className="rounded-3xl bg-white p-5 shadow-md shadow-slate-200/60 ring-1 ring-slate-200 sm:p-6">
      {/* Search and sort */}
      <div className="grid gap-4 md:grid-cols-[1fr_15rem]">
        <label className="block">
          <span className={LABEL}>Search</span>
          <span className="relative block">
            <Icon name="search" size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={q}
              onChange={(e) => onChange({ q: e.target.value })}
              placeholder="Search titles, topics or authors"
              className={`${FIELD} pl-11 pr-11`}
            />
            {q && (
              <button
                type="button"
                onClick={() => onChange({ q: "" })}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-slate-400 hover:bg-slate-200 hover:text-ink"
              >
                <Icon name="x" size={14} />
              </button>
            )}
          </span>
        </label>

        <label className="block">
          <span className={LABEL}>Sort by</span>
          <span className="relative block">
            <select
              value={sort}
              onChange={(e) => onChange({ sort: e.target.value })}
              className={`${FIELD} cursor-pointer appearance-none pl-4 pr-10 font-semibold`}
            >
              {SORT_OPTIONS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
            <Icon name="chevronRight" size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 rotate-90 text-slate-500" />
          </span>
        </label>
      </div>

      {/* Section and date */}
      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
        {showCategory && (
          <div>
            <span className={LABEL}>Section</span>
            <div role="group" aria-label="Section" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] sm:flex-wrap">
              <Pill active={cat === "all"} onClick={() => onChange({ cat: "all" })}>
                All sections
              </Pill>
              {CATEGORIES.map((c) => (
                <Pill key={c.slug} active={cat === c.slug} onClick={() => onChange({ cat: c.slug })}>
                  {c.name}
                </Pill>
              ))}
            </div>
          </div>
        )}

        <div className={showCategory ? "" : "lg:col-span-2"}>
          <span className={`${LABEL} flex items-center gap-1.5`}>
            <Icon name="calendar" size={14} /> Published
          </span>
          <div role="group" aria-label="Publish date" className="-mx-1 flex overflow-x-auto px-1 [scrollbar-width:none] sm:mx-0 sm:px-0">
            <div className="inline-flex gap-1 rounded-xl bg-slate-100 p-1">
              {DATE_RANGES.map((r) => (
                <Pill key={r.value} segment active={range === r.value} onClick={() => onChange({ range: r.value })}>
                  {r.label}
                </Pill>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Result count and active filters */}
      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
        <p className="mr-2 text-sm text-ink-soft" aria-live="polite">
          <span className="text-base font-extrabold text-ink">{total}</span> {total === 1 ? "story" : "stories"} found
        </p>
        {chips.map((chip) => (
          <button
            key={chip.key}
            type="button"
            onClick={() => onChange(chip.clear)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-ink ring-1 ring-slate-200 transition hover:bg-slate-200"
          >
            {chip.label}
            <Icon name="x" size={12} />
            <span className="sr-only">remove filter</span>
          </button>
        ))}
        {chips.length > 0 && (
          <button
            type="button"
            onClick={() => onChange({ q: "", cat: "all", range: "all", sort: "newest" })}
            className="ml-auto cursor-pointer text-sm font-semibold text-accent hover:underline"
          >
            Clear all
          </button>
        )}
      </div>
    </section>
  );
}
