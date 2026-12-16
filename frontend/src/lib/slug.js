// "Harbor FC clinch cup final!" -> "harbor-fc-clinch-cup-final"
export function slugify(text) {
  const slug = text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/, "");
  return slug || "story";
}

// Gives every post without a slug a unique one. Existing slugs are kept as they are.
export function assignSlugs(posts) {
  const taken = new Set(posts.filter((p) => p.slug).map((p) => p.slug));
  return posts.map((post) => {
    if (post.slug) return post;
    const base = slugify(post.title);
    let slug = base;
    let n = 2;
    while (taken.has(slug)) slug = `${base}-${n++}`;
    taken.add(slug);
    return { ...post, slug };
  });
}
