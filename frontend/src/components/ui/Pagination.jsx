import { PAGE_SIZE } from "../../lib/paginate.js";
import { Icon } from "./icons.jsx";

function PageArrow({ direction, disabled, onClick }) {
  const label = direction === "prev" ? "Previous page" : "Next page";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-ink transition hover:border-ink disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-200"
    >
      {direction === "prev" && <Icon name="chevronLeft" size={16} />}
      <span className="hidden sm:inline">{direction === "prev" ? "Previous" : "Next"}</span>
      {direction === "next" && <Icon name="chevronRight" size={16} />}
    </button>
  );
}

export default function Pagination({ page, totalPages, total, size = PAGE_SIZE, className = "mt-10", alwaysShow = false, onChange }) {
  if (totalPages <= 1 && !alwaysShow) return null;

  // Page numbers with gaps, always keeping the first, last and neighbours of the current page.
  const items = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || Math.abs(i - page) <= 1) items.push(i);
    else if (items[items.length - 1] !== "…") items.push("…");
  }

  const from = (page - 1) * size + 1;
  const to = Math.min(page * size, total ?? page * size);

  return (
    <nav
      aria-label="Pagination"
      className={`${className} flex flex-col items-center gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:justify-between`}
    >
      {total !== undefined && (
        <p className="text-sm text-slate-500">
          Showing <span className="font-semibold text-ink">{from}–{to}</span> of{" "}
          <span className="font-semibold text-ink">{total}</span>
        </p>
      )}

      <div className="flex items-center gap-2">
        <PageArrow direction="prev" disabled={page <= 1} onClick={() => onChange(page - 1)} />

        <ul className="hidden items-center gap-1 sm:flex">
          {items.map((item, i) =>
            item === "…" ? (
              <li key={`gap-${i}`} className="px-2 text-slate-400" aria-hidden="true">
                …
              </li>
            ) : (
              <li key={item}>
                <button
                  type="button"
                  aria-label={`Page ${item}`}
                  aria-current={item === page ? "page" : undefined}
                  onClick={() => onChange(item)}
                  className={`grid h-10 min-w-10 place-items-center rounded-lg px-3 text-sm font-semibold transition ${
                    item === page ? "bg-ink text-white shadow-sm" : "text-ink-soft hover:bg-slate-100 hover:text-ink"
                  }`}
                >
                  {item}
                </button>
              </li>
            ),
          )}
        </ul>

        <p className="px-3 text-sm font-semibold text-ink sm:hidden">
          {page} / {totalPages}
        </p>

        <PageArrow direction="next" disabled={page >= totalPages} onClick={() => onChange(page + 1)} />
      </div>
    </nav>
  );
}
