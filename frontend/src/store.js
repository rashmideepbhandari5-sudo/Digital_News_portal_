import { useEffect, useState } from "react";
import { ensureDb, saveDb } from "./lib/db.js";
import { sortPosts, toPostData, todayISO } from "./lib/posts.js";
import { assignSlugs } from "./lib/slug.js";

// One shared store for the whole app. Components subscribe with useStore().
let db = ensureDb();
const listeners = new Set();

const STORAGE_FULL = "Storage is full. Try a smaller photo or delete older stories.";

// Applies a change only if it can be saved, so memory and storage never disagree.
function update(change) {
  const next = change(db);
  if (!saveDb(next)) return false;
  db = next;
  listeners.forEach((listener) => listener(db));
  return true;
}

export function createPost(input) {
  const id = db.nextPostId;
  const slug = assignSlugs([...db.posts, { id, title: input.title }]).at(-1).slug;
  const post = {
    id,
    slug,
    ...toPostData(input),
    authorName: input.author.trim() || "Anonymous",
    date: todayISO(),
    featured: false,
    trending: false,
  };
  const saved = update((p) => ({ ...p, nextPostId: p.nextPostId + 1, posts: [post, ...p.posts] }));
  return saved ? { ok: true, id, slug } : { ok: false, error: STORAGE_FULL };
}

export function updatePost(id, input) {
  const saved = update((p) => ({
    ...p,
    posts: p.posts.map((post) =>
      post.id === id
        ? { ...post, ...toPostData(input), authorName: input.author.trim() || post.authorName }
        : post,
    ),
  }));
  return saved ? { ok: true } : { ok: false, error: STORAGE_FULL };
}

export function deletePost(id) {
  update((p) => ({ ...p, posts: p.posts.filter((post) => post.id !== id) }));
  return { ok: true };
}

export function useStore() {
  const [state, setState] = useState(db);

  useEffect(() => {
    listeners.add(setState);
    return () => {
      listeners.delete(setState);
    };
  }, []);

  return { posts: state.posts, published: sortPosts(state.posts) };
}
