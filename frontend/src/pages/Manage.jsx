import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArticleCover, CategoryBadge } from "../components/news/ArticleCard.jsx";
import Pagination from "../components/ui/Pagination.jsx";
import { Icon } from "../components/ui/icons.jsx";
import { useStore, deletePost } from "../store.js";
import { formatDate } from "../lib/format.js";
import { paginate, PAGE_SIZE } from "../lib/paginate.js";
import { sortPosts } from "../lib/posts.js";
import { buttonClasses } from "../lib/styles.js";

export default function Manage() {
  const { posts } = useStore();
  const location = useLocation();
  const [message, setMessage] = useState(location.state?.message ?? "");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);

  const term = q.trim().toLowerCase();
  const list = sortPosts(posts).filter(
    (p) => !term || (p.title + " " + p.authorName).toLowerCase().includes(term),
  );
  const pageData = paginate(list, page, PAGE_SIZE);

  function handleDelete(post) {
    if (!window.confirm(`Delete "${post.title}"? This cannot be undone.`)) return;
    deletePost(post.id);
    setMessage("Story deleted.");
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Your stories</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Manage stories</h1>
          <p className="mt-2 text-ink-soft">
            {posts.length} {posts.length === 1 ? "story" : "stories"} published
          </p>
        </div>
        <Link to="/write" className={buttonClasses("primary")}>
          <Icon name="plus" size={16} /> Write a story
        </Link>
      </div>

      {message && (
        <div
          role="status"
          className="mt-6 flex items-center justify-between gap-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
        >
          <span>{message}</span>
          <button type="button" onClick={() => setMessage("")} className="font-semibold hover:underline">
            Dismiss
          </button>
        </div>
      )}

      <label className="relative mt-8 block">
        <span className="sr-only">Search stories</span>
        <Icon name="search" size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setPage(1);
          }}
          placeholder="Search by title or author"
          className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-base outline-none focus:border-ink focus:ring-2 focus:ring-slate-200 sm:text-sm"
        />
      </label>

      {pageData.items.length > 0 ? (
        <ul className="mt-6 space-y-4">
          {pageData.items.map((post) => (
            <li
              key={post.id}
              className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 sm:flex-row sm:items-center sm:p-5"
            >
              <ArticleCover post={post} className="h-24 w-full shrink-0 rounded-xl sm:h-20 sm:w-28" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <CategoryBadge slug={post.category} />
                  <span className="text-xs text-slate-500">
                    {post.authorName} · {formatDate(post.date)}
                  </span>
                </div>
                <h2 className="mt-2 truncate text-base font-bold text-ink sm:text-lg">{post.title}</h2>
              </div>
              <div className="flex flex-wrap gap-2 sm:shrink-0">
                <Link to={`/article/${post.slug}`} className={buttonClasses("outline", "px-3.5 py-2 text-xs")}>
                  <Icon name="eye" size={14} /> View
                </Link>
                <Link to={`/posts/${post.id}/edit`} className={buttonClasses("outline", "px-3.5 py-2 text-xs")}>
                  <Icon name="edit" size={14} /> Edit
                </Link>
                <button
                  type="button"
                  onClick={() => handleDelete(post)}
                  className={buttonClasses("ghost", "px-3.5 py-2 text-xs text-red-600 hover:bg-red-50")}
                >
                  <Icon name="trash" size={14} /> Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-lg font-semibold text-ink">{posts.length === 0 ? "No stories yet" : "No matching stories"}</p>
          <p className="mt-2 text-sm text-ink-soft">
            {posts.length === 0 ? "Write your first story and it will appear here." : "Try a different search."}
          </p>
        </div>
      )}

      <Pagination page={pageData.page} totalPages={pageData.totalPages} total={pageData.total} onChange={setPage} />
    </div>
  );
}
