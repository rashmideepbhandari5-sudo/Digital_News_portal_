export const DATE_RANGES = [
  { value: "all", label: "All time", days: null },
  { value: "7", label: "7 days", days: 7 },
  { value: "30", label: "30 days", days: 30 },
  { value: "365", label: "1 year", days: 365 },
];

export const SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title", label: "Title A–Z" },
];

function daysBefore(iso, days) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - days);
  return d.toISOString().slice(0, 10);
}

// Filters by search text, section and date range, then sorts. `today` is an ISO date.
export function filterPosts(posts, { q = "", cat = "all", range = "all", sort = "newest", today }) {
  const query = q.trim().toLowerCase();
  const days = DATE_RANGES.find((r) => r.value === range)?.days ?? null;
  const cutoff = days ? daysBefore(today, days) : null;

  const matched = posts.filter((p) => {
    if (cat !== "all" && p.category !== cat) return false;
    if (cutoff && p.date < cutoff) return false;
    if (query) {
      const haystack = [p.title, p.summary, p.authorName, ...p.tags].join(" ").toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  return matched.sort((a, b) => {
    if (sort === "title") return a.title.localeCompare(b.title);
    if (sort === "oldest") return a.date.localeCompare(b.date) || a.id - b.id;
    return b.date.localeCompare(a.date) || b.id - a.id;
  });
}
