import { useNavigate, useParams } from "react-router-dom";
import PostForm from "../components/post/PostForm.jsx";
import { useStore, createPost, updatePost } from "../store.js";
import NotFound from "./NotFound.jsx";

export default function WritePost() {
  const { id } = useParams();
  const editing = id !== undefined;
  const { posts } = useStore();
  const navigate = useNavigate();

  const existing = editing ? posts.find((p) => p.id === Number(id)) : null;
  if (editing && !existing) return <NotFound />;

  const initial = existing
    ? {
        title: existing.title,
        category: existing.category,
        summary: existing.summary,
        body: existing.body.join("\n"),
        tags: existing.tags.join(", "),
        image: existing.image ?? "",
        author: existing.authorName,
      }
    : undefined;

  function handleSubmit(values) {
    const result = editing ? updatePost(existing.id, values) : createPost(values);
    if (result.ok) navigate(`/article/${editing ? existing.slug : result.slug}`);
    return result;
  }

  function discard() {
    if (!window.confirm("Discard your changes? Anything you haven't saved will be lost.")) return;
    // Go back to the page the form was opened from (home, manage, an article...).
    if (window.history.length > 1) navigate(-1);
    else navigate("/manage");
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <p className="text-xs font-semibold uppercase tracking-widest text-accent">{editing ? "Editing" : "New story"}</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        {editing ? "Edit story" : "Write a story"}
      </h1>
      <p className="mt-2 text-ink-soft">
        {editing ? "Your changes go live as soon as you save." : "Your story is published as soon as you submit it."}
      </p>

      <div className="mt-8 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <PostForm
          key={editing ? id : "new"}
          initial={initial}
          submitLabel={editing ? "Save changes" : "Publish story"}
          onSubmit={handleSubmit}
          onDiscard={discard}
        />
      </div>
    </div>
  );
}
