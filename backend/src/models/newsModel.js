import pool from "../config/db.js";

const NEWS_SELECT = `
  SELECT p.id, p.slug, p.title, p.summary, p.category, p.content,
         p.tags, p.read_time, p.featured, p.trending, p.image,
         p.author_name, p.user_id, p.status,
         TO_CHAR(p.post_date, 'YYYY-MM-DD') AS post_date,
         u.name AS user_name
  FROM posts p
  JOIN users u ON u.id = p.user_id`;

const UPDATE_COLUMNS = {
  title: "title",
  summary: "summary",
  category: "category",
  content: "content",
  tags: "tags",
  readTime: "read_time",
  authorName: "author_name",
  featured: "featured",
  trending: "trending",
  image: "image",
  status: "status",
};

function slugify(text) {
  return (
    text
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80)
      .replace(/-+$/, "") || "story"
  );
}

async function makeUniqueSlug(title) {
  const base = slugify(title);
  const result = await pool.query(
    "SELECT slug FROM posts WHERE slug = $1 OR slug LIKE $2",
    [base, `${base}-%`],
  );
  const taken = new Set(result.rows.map((row) => row.slug));
  if (!taken.has(base)) return base;
  let suffix = 2;
  while (taken.has(`${base}-${suffix}`)) suffix += 1;
  return `${base}-${suffix}`;
}

function mapNewsRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    category: row.category,
    body: String(row.content || "")
      .split(/\n+/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean),
    tags: row.tags || [],
    readTime: row.read_time,
    authorName: row.author_name?.trim() || row.user_name || "Anonymous",
    date: row.post_date,
    featured: Boolean(row.featured),
    trending: Boolean(row.trending),
    image: row.image,
    userId: row.user_id,
    status: row.status,
  };
}

function buildFilters({ category, q, rangeDays, status } = {}) {
  const conditions = [];
  const values = [];

  if (status) {
    values.push(status);
    conditions.push(`p.status = $${values.length}`);
  }

  if (category) {
    values.push(category);
    conditions.push(`p.category = $${values.length}`);
  }

  if (q) {
    values.push(`%${q}%`);
    conditions.push(`(
      p.title ILIKE $${values.length}
      OR p.summary ILIKE $${values.length}
      OR p.content ILIKE $${values.length}
      OR u.name ILIKE $${values.length}
      OR array_to_string(p.tags, ' ') ILIKE $${values.length}
    )`);
  }

  if (rangeDays) {
    values.push(rangeDays);
    conditions.push(
      `p.post_date >= CURRENT_DATE - ($${values.length}::int * INTERVAL '1 day')`,
    );
  }

  return {
    whereSql: conditions.length ? `WHERE ${conditions.join(" AND ")}` : "",
    values,
  };
}

export async function createNewsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS posts (
      id          SERIAL PRIMARY KEY,
      slug        VARCHAR(255),
      title       VARCHAR(255) NOT NULL,
      summary     TEXT NOT NULL DEFAULT '',
      category    VARCHAR(50) NOT NULL DEFAULT 'social',
      content     TEXT NOT NULL,
      tags        TEXT[] NOT NULL DEFAULT '{}',
      read_time   INTEGER NOT NULL DEFAULT 1,
      featured    BOOLEAN NOT NULL DEFAULT FALSE,
      trending    BOOLEAN NOT NULL DEFAULT FALSE,
      image       TEXT,
      author_name VARCHAR(100),
      post_date   DATE NOT NULL DEFAULT CURRENT_DATE,
      user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE
    )
  `);

  await pool.query(`
    ALTER TABLE posts ADD COLUMN IF NOT EXISTS slug VARCHAR(255);
    ALTER TABLE posts ADD COLUMN IF NOT EXISTS summary TEXT NOT NULL DEFAULT '';
    ALTER TABLE posts ADD COLUMN IF NOT EXISTS category VARCHAR(50) NOT NULL DEFAULT 'social';
    ALTER TABLE posts ADD COLUMN IF NOT EXISTS tags TEXT[] NOT NULL DEFAULT '{}';
    ALTER TABLE posts ADD COLUMN IF NOT EXISTS read_time INTEGER NOT NULL DEFAULT 1;
    ALTER TABLE posts ADD COLUMN IF NOT EXISTS featured BOOLEAN NOT NULL DEFAULT FALSE;
    ALTER TABLE posts ADD COLUMN IF NOT EXISTS trending BOOLEAN NOT NULL DEFAULT FALSE;
    ALTER TABLE posts ADD COLUMN IF NOT EXISTS author_name VARCHAR(100);
    UPDATE posts SET slug = 'news-' || id WHERE slug IS NULL OR slug = '';
    CREATE UNIQUE INDEX IF NOT EXISTS posts_slug_unique ON posts (slug);
    -- posts that already exist stay visible; new ones wait for the admin
    ALTER TABLE posts ADD COLUMN IF NOT EXISTS status VARCHAR(20) NOT NULL DEFAULT 'approved'
      CHECK (status IN ('pending', 'approved', 'rejected'));
    ALTER TABLE posts ALTER COLUMN status SET DEFAULT 'pending';
  `);
}

export async function createNews({
  title,
  summary,
  category,
  content,
  tags,
  readTime,
  authorName,
  featured,
  trending,
  image = null,
  userId,
  status = "pending",
}) {
  const slug = await makeUniqueSlug(title);
  const result = await pool.query(
    `INSERT INTO posts
       (slug, title, summary, category, content, tags, read_time,
        author_name, featured, trending, image, user_id, status)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
     RETURNING id`,
    [
      slug,
      title,
      summary,
      category,
      content,
      tags,
      readTime,
      authorName,
      featured,
      trending,
      image,
      userId,
      status,
    ],
  );
  return findNewsById(result.rows[0].id);
}

export async function listNews({
  limit = 10,
  offset = 0,
  category,
  q,
  sort = "newest",
  rangeDays,
  status,
} = {}) {
  const { whereSql, values } = buildFilters({ category, q, rangeDays, status });
  const orderBy =
    sort === "oldest"
      ? "p.post_date ASC, p.id ASC"
      : sort === "title"
        ? "p.title ASC"
        : "p.post_date DESC, p.id DESC";

  values.push(limit);
  const limitParam = values.length;
  values.push(offset);
  const offsetParam = values.length;

  const result = await pool.query(
    `${NEWS_SELECT}
     ${whereSql}
     ORDER BY ${orderBy}
     LIMIT $${limitParam} OFFSET $${offsetParam}`,
    values,
  );
  return result.rows.map(mapNewsRow);
}

export async function countNews({ category, q, rangeDays, status } = {}) {
  const { whereSql, values } = buildFilters({ category, q, rangeDays, status });
  const result = await pool.query(
    `SELECT COUNT(*)::int AS total
     FROM posts p
     JOIN users u ON u.id = p.user_id
     ${whereSql}`,
    values,
  );
  return result.rows[0].total;
}

export async function findNewsById(id) {
  const result = await pool.query(`${NEWS_SELECT} WHERE p.id = $1`, [id]);
  return mapNewsRow(result.rows[0]);
}

export async function findNewsBySlug(slug) {
  const result = await pool.query(`${NEWS_SELECT} WHERE p.slug = $1`, [slug]);
  return mapNewsRow(result.rows[0]);
}

export async function listNewsByAuthor(userId) {
  const result = await pool.query(
    `${NEWS_SELECT}
     WHERE p.user_id = $1
     ORDER BY p.post_date DESC, p.id DESC`,
    [userId],
  );
  return result.rows.map(mapNewsRow);
}

export async function updateNews(id, fields) {
  const entries = Object.entries(fields).filter(
    ([key, value]) => UPDATE_COLUMNS[key] && value !== undefined,
  );
  if (entries.length === 0) {
    return findNewsById(id);
  }

  const assignments = entries.map(
    ([key], index) => `${UPDATE_COLUMNS[key]} = $${index + 2}`,
  );
  const values = [id, ...entries.map(([, value]) => value)];

  const result = await pool.query(
    `UPDATE posts SET ${assignments.join(", ")} WHERE id = $1 RETURNING id`,
    values,
  );
  if (result.rowCount === 0) return null;
  return findNewsById(id);
}

export async function deleteNews(id) {
  const result = await pool.query("DELETE FROM posts WHERE id = $1", [id]);
  return result.rowCount > 0;
}

export async function isImageUsed(image) {
  const result = await pool.query("SELECT 1 FROM posts WHERE image = $1", [image]);
  return result.rowCount > 0;
}
