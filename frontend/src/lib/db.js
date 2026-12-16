import { ARTICLES } from "../data/news";
import { assignSlugs, slugify } from "./slug.js";

// Everything is stored in the browser (localStorage). This is a demo data layer:
// replace these functions with API calls when a backend exists.
const DB_KEY = "dnp_db_v2";

function seedPosts() {
  return ARTICLES.map((a) => ({
    id: a.id,
    slug: slugify(a.title),
    title: a.title,
    summary: a.summary,
    category: a.category,
    body: a.body,
    tags: a.tags,
    authorName: a.author,
    date: a.date,
    readTime: a.readTime,
    featured: Boolean(a.featured),
    trending: Boolean(a.trending),
    image: null,
  }));
}

export function saveDb(db) {
  try {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
    return true;
  } catch {
    return false; // storage full or disabled
  }
}

export function ensureDb() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      // Older saves had review statuses; rejected stories are dropped, the rest stay.
      return {
        posts: assignSlugs(saved.posts.filter((p) => p.status !== "rejected")),
        nextPostId: saved.nextPostId ?? 100,
      };
    }
  } catch {
    // Corrupted data: fall through and reseed.
  }

  const db = { posts: seedPosts(), nextPostId: 100 };
  saveDb(db);
  return db;
}
