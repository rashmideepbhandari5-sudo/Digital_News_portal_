import { AppError } from "../utils/AppError.js";
import {
  parseId,
  requireUser,
  paginate,
  checkTitle,
  checkSummary,
  checkCategory,
  checkStatusFilter,
  checkDecision,
  checkBoolean,
  parseBody,
  parseTags,
  resolveImage,
  readQueryFilters,
} from "../utils/utility.js";
import {
  removeUploadedFile,
  removeUploadedImage,
} from "../middleware/upload.js";
import { findById } from "../models/userModel.js";
import {
  createNews,
  countNews,
  listNews,
  findNewsById,
  findNewsBySlug,
  listNewsByAuthor,
  updateNews,
  deleteNews,
  isImageUsed,
} from "../models/newsModel.js";

// another post may point to the same file, then it must stay on disk
async function removeImageIfUnused(image) {
  if (image && !(await isImageUsed(image))) {
    await removeUploadedImage(image);
  }
}

async function findOwnedNews(req) {
  const user = await requireUser(req);
  const news = await findNewsById(parseId(req.params.id));
  if (!news) {
    throw new AppError("News not found", 404);
  }
  if (user.role !== "admin" && news.userId !== user.id) {
    throw new AppError("You are not allowed to change this news", 403);
  }
  return { news, user };
}

// shared by the public list and the admin list
async function sendNewsPage(req, res, status) {
  const page = Math.min(Math.max(parseInt(req.query.page, 10) || 1, 1), 100000);
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 50);
  const filters = { ...readQueryFilters(req.query), status };
  const offset = (page - 1) * limit;
  const news = await listNews({ limit, offset, ...filters });
  const total = await countNews(filters);
  res.json({ news, page, limit, total });
}

export async function getAllNews(req, res) {
  await sendNewsPage(req, res, "approved");
}

export async function getAdminNews(req, res) {
  const status = checkStatusFilter(req.query.status);
  await sendNewsPage(req, res, status);
}

export async function moderateNews(req, res) {
  const status = checkDecision(req.body?.status);
  const news = await updateNews(parseId(req.params.id), { status });
  if (!news) {
    throw new AppError("News not found", 404);
  }
  res.json({ message: `News ${status}`, news });
}

export async function getNews(req, res) {
  const identifier = String(req.params.id ?? "").trim();
  const news = /^\d+$/.test(identifier)
    ? await findNewsById(parseId(identifier))
    : await findNewsBySlug(identifier);
  if (!news) {
    throw new AppError("News not found", 404);
  }
  // pending and rejected news is visible only to its author and the admin
  if (news.status !== "approved") {
    const user = req.userId ? await findById(req.userId) : null;
    if (user?.role !== "admin" && user?.id !== news.userId) {
      throw new AppError("News not found", 404);
    }
  }
  res.json({ news });
}

export async function getMyNews(req, res) {
  const user = await requireUser(req);
  const list = await listNewsByAuthor(user.id);
  const { items, ...pageInfo } = paginate(list, req.query);
  res.json({ news: items, ...pageInfo });
}

export async function addNews(req, res) {
  try {
    const user = await requireUser(req);
    const isAdmin = user.role === "admin";
    const body = parseBody(req.body?.body ?? req.body?.content);
    const news = await createNews({
      title: checkTitle(req.body?.title),
      summary: checkSummary(req.body?.summary),
      category: checkCategory(req.body?.category),
      content: body.content,
      tags: parseTags(req.body?.tags),
      readTime: body.readTime,
      authorName: user.name,
      featured: (isAdmin && checkBoolean(req.body?.featured, "Featured")) || false,
      trending: (isAdmin && checkBoolean(req.body?.trending, "Trending")) || false,
      status: isAdmin ? "approved" : "pending",
      image: resolveImage(req) ?? null,
      userId: user.id,
    });
    const message = isAdmin ? "News published" : "News submitted for approval";
    res.status(201).json({ message, news });
  } catch (error) {
    await removeUploadedFile(req.file);
    throw error;
  }
}

export async function editNews(req, res) {
  try {
    const { news: existing, user } = await findOwnedNews(req);
    const isAdmin = user.role === "admin";
    const input = req.body ?? {};
    const fields = {};
    if (input.title !== undefined) fields.title = checkTitle(input.title);
    if (input.summary !== undefined) fields.summary = checkSummary(input.summary);
    if (input.category !== undefined) {
      fields.category = checkCategory(input.category);
    }
    const bodyValue = input.body ?? input.content;
    if (bodyValue !== undefined) {
      const body = parseBody(bodyValue);
      fields.content = body.content;
      fields.readTime = body.readTime;
    }
    if (input.tags !== undefined) fields.tags = parseTags(input.tags);
    if (isAdmin && input.featured !== undefined) {
      fields.featured = checkBoolean(input.featured, "Featured");
    }
    if (isAdmin && input.trending !== undefined) {
      fields.trending = checkBoolean(input.trending, "Trending");
    }
    const image = resolveImage(req);
    if (image !== undefined) fields.image = image;

    // an edit by the author must be approved again
    if (!isAdmin && Object.keys(fields).length) fields.status = "pending";

    const news = await updateNews(existing.id, fields);
    if (image !== undefined && existing.image && existing.image !== news.image) {
      await removeImageIfUnused(existing.image);
    }
    res.json({ message: "News updated", news });
  } catch (error) {
    await removeUploadedFile(req.file);
    throw error;
  }
}

export async function removeNews(req, res) {
  const { news: existing } = await findOwnedNews(req);
  await deleteNews(existing.id);
  await removeImageIfUnused(existing.image);
  res.json({ message: "News deleted" });
}
