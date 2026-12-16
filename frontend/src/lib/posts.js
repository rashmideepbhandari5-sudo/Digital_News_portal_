export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

// Newest first. Ties (same day) go to the newest id.
export function sortPosts(list) {
  return [...list].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
}

// Turns form input into the stored post shape.
export function toPostData({ title, summary, category, body, tags, image }) {
  const paragraphs = body
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  const cover = (image ?? "").trim();
  return {
    title: title.trim(),
    summary: summary.trim(),
    category,
    body: paragraphs,
    tags: tags
      .split(",")
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean)
      .slice(0, 5),
    readTime: Math.max(1, Math.round(words / 200)),
    image: /^(https:\/\/|data:image\/)/.test(cover) ? cover : null,
  };
}
