import { useState } from "react";
import { CATEGORIES } from "../../data/news";
import { buttonClasses } from "../../lib/styles.js";
import { validatePost } from "../../lib/validators.js";
import { readCoverFile } from "../../lib/image.js";
import { Icon } from "../ui/icons.jsx";

const FIELD =
  "w-full rounded-lg border bg-white px-4 py-2.5 text-base text-ink outline-none transition focus:ring-2 sm:text-sm";

function fieldClass(error) {
  return `${FIELD} ${error ? "border-red-500 focus:ring-red-100" : "border-slate-300 focus:border-ink focus:ring-slate-200"}`;
}

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-xs font-medium text-red-600">
      {message}
    </p>
  );
}

const EMPTY = {
  author: "",
  title: "",
  category: "",
  summary: "",
  body: "",
  tags: "",
  image: "",
};

// Shared form for creating and editing a post. `onSubmit` returns { ok, error }.
export default function PostForm({
  initial,
  submitLabel,
  onSubmit,
  onDiscard,
}) {
  const [values, setValues] = useState(initial ?? EMPTY);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const words = values.body.trim() ? values.body.trim().split(/\s+/).length : 0;

  function handleChange(e) {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: undefined });
  }

  async function handleImage(e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const image = await readCoverFile(file);
      setValues((prev) => ({ ...prev, image }));
      setErrors((prev) => ({ ...prev, image: undefined }));
    } catch (error) {
      setErrors((prev) => ({ ...prev, image: error.message }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validatePost(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    const result = await onSubmit(values);
    if (!result.ok) {
      setErrors({ form: result.error });
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {errors.form && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {errors.form}
        </p>
      )}

      <div>
        <label
          htmlFor="author"
          className="mb-1.5 block text-sm font-semibold text-ink"
        >
          Your name{" "}
          <span className="font-normal text-slate-400">
            (shown as the author)
          </span>
        </label>
        <input
          id="author"
          name="author"
          type="text"
          maxLength={60}
          value={values.author}
          onChange={handleChange}
          placeholder="Leave empty to publish as Anonymous"
          className={fieldClass(errors.author)}
        />
        <FieldError id="author-error" message={errors.author} />
      </div>

      <div>
        <label
          htmlFor="title"
          className="mb-1.5 block text-sm font-semibold text-ink"
        >
          Headline
        </label>
        <input
          id="title"
          name="title"
          type="text"
          maxLength={120}
          value={values.title}
          onChange={handleChange}
          placeholder="A clear, specific headline"
          aria-invalid={errors.title ? "true" : undefined}
          className={fieldClass(errors.title)}
        />
        <div className="mt-1.5 flex justify-between gap-3 text-xs">
          <FieldError id="title-error" message={errors.title} />
          <span className="ml-auto text-slate-400">
            {values.title.length}/120
          </span>
        </div>
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-ink">Section</legend>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <label key={c.slug} className="cursor-pointer">
              <input
                type="radio"
                name="category"
                value={c.slug}
                checked={values.category === c.slug}
                onChange={handleChange}
                className="peer sr-only"
              />
              <span className="inline-block rounded-full px-4 py-2 text-sm font-semibold text-ink-soft ring-1 ring-slate-300 transition hover:text-ink peer-checked:bg-ink peer-checked:text-white peer-checked:ring-ink peer-focus-visible:outline-2 peer-focus-visible:outline-accent">
                {c.name}
              </span>
            </label>
          ))}
        </div>
        <FieldError id="category-error" message={errors.category} />
      </fieldset>

      <div>
        <label
          htmlFor="summary"
          className="mb-1.5 block text-sm font-semibold text-ink"
        >
          Summary
        </label>
        <textarea
          id="summary"
          name="summary"
          rows={3}
          maxLength={240}
          value={values.summary}
          onChange={handleChange}
          placeholder="Two sentences that tell readers what the story is about"
          aria-invalid={errors.summary ? "true" : undefined}
          className={fieldClass(errors.summary)}
        />
        <div className="mt-1.5 flex justify-between gap-3 text-xs">
          <FieldError id="summary-error" message={errors.summary} />
          <span className="ml-auto text-slate-400">
            {values.summary.length}/240
          </span>
        </div>
      </div>

      <div>
        <label
          htmlFor="body"
          className="mb-1.5 block text-sm font-semibold text-ink"
        >
          Story
        </label>
        <textarea
          id="body"
          name="body"
          rows={14}
          value={values.body}
          onChange={handleChange}
          placeholder="Write your story. Press Enter to start a new paragraph."
          aria-invalid={errors.body ? "true" : undefined}
          className={`${fieldClass(errors.body)} leading-relaxed`}
        />
        <div className="mt-1.5 flex justify-between gap-3 text-xs">
          <FieldError id="body-error" message={errors.body} />
          <span className="ml-auto text-slate-400">
            {words} words · about {Math.max(1, Math.round(words / 200))} min
            read
          </span>
        </div>
      </div>

      <div>
        <span className="mb-1.5 block text-sm font-semibold text-ink">
          Cover photo{" "}
          <span className="font-normal text-slate-400">(optional)</span>
        </span>
        {values.image ? (
          <div className="relative overflow-hidden rounded-xl ring-1 ring-slate-200">
            <img
              src={values.image}
              alt="Cover preview"
              className="aspect-[16/9] w-full object-cover"
            />
            <button
              type="button"
              onClick={() => setValues((prev) => ({ ...prev, image: "" }))}
              className="absolute right-3 top-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-ink/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur hover:bg-ink"
            >
              <Icon name="x" size={12} /> Remove photo
            </button>
          </div>
        ) : (
          <label
            htmlFor="image"
            className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center transition hover:border-ink hover:bg-white"
          >
            <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-ink shadow-sm">
              <Icon name="plus" size={20} />
            </span>
            <span className="text-sm font-semibold text-ink">
              Click to upload a photo
            </span>
            <span className="text-xs text-slate-500">
              JPG, PNG or WebP · up to 8 MB
            </span>
          </label>
        )}
        <input
          id="image"
          type="file"
          accept="image/*"
          onChange={handleImage}
          className="sr-only"
        />
        <FieldError id="image-error" message={errors.image} />
      </div>

      <div>
        <label
          htmlFor="tags"
          className="mb-1.5 block text-sm font-semibold text-ink"
        >
          Tags{" "}
          <span className="font-normal text-slate-400">
            (optional, up to 5, comma separated)
          </span>
        </label>
        <input
          id="tags"
          name="tags"
          type="text"
          value={values.tags}
          onChange={handleChange}
          placeholder="elections, budget, city"
          className={fieldClass()}
        />
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-end">
        <button
          type="button"
          onClick={onDiscard}
          className={buttonClasses("outline", "w-full sm:w-auto")}
        >
          Discard
        </button>
        <button
          type="submit"
          disabled={submitting}
          className={buttonClasses("primary", "w-full sm:w-auto")}
        >
          {submitting ? "Saving…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
