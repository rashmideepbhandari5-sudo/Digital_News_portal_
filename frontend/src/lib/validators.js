import { CATEGORIES } from "../data/news";

export function validatePost({ title, category, summary, body, author }) {
  const errors = {};
  if (title.trim().length < 10) errors.title = "Title needs at least 10 characters.";
  if (!CATEGORIES.some((c) => c.slug === category)) errors.category = "Choose a section.";
  if (summary.trim().length < 30) errors.summary = "Summary needs at least 30 characters.";
  if (body.trim().length < 150) errors.body = "Story needs at least 150 characters.";
  if (author.trim().length > 60) errors.author = "Name must be 60 characters or fewer.";
  return errors;
}
