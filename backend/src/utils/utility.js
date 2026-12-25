import { AppError } from "./AppError.js";
import { findById } from "../models/userModel.js";
import { uploadedImageUrl } from "../middleware/upload.js";

const CATEGORIES = ["sports", "politics", "economy", "social"];
const STATUSES = ["pending", "approved", "rejected"];
const SORTS = ["newest", "oldest", "title"];
const DATE_RANGES = { 7: 7, 30: 30, 365: 365 };

export function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid id", 400);
  }
  return id;
}

// reads ?page=&limit= (defaults: page 1, 10 per page, at most 50)
// ponytail: slices in memory; move to SQL LIMIT/OFFSET if a list grows to thousands
export function paginate(list, query) {
  const page = Math.max(parseInt(query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(query.limit, 10) || 10, 1), 50);
  const items = list.slice((page - 1) * limit, page * limit);
  return { items, page, limit, total: list.length };
}

export async function requireUser(req) {
  if (!req.userId) {
    throw new AppError("Not logged in", 401);
  }
  const user = await findById(req.userId);
  if (!user) {
    throw new AppError("Not logged in", 401);
  }
  return user;
}

export function requireText(value, fieldName) {
  if (typeof value !== "string" || !value.trim()) {
    throw new AppError(`${fieldName} is required`, 400);
  }
  return value.trim();
}

export function checkTitle(value) {
  const title = requireText(value, "Title");
  if (title.length < 10 || title.length > 120) {
    throw new AppError("Title must be between 10 and 120 characters", 400);
  }
  return title;
}

export function checkSummary(value) {
  const summary = requireText(value, "Summary");
  if (summary.length < 30 || summary.length > 240) {
    throw new AppError("Summary must be between 30 and 240 characters", 400);
  }
  return summary;
}

export function checkCategory(value) {
  if (!CATEGORIES.includes(value)) {
    throw new AppError(
      `Category must be one of: ${CATEGORIES.join(", ")}`,
      400,
    );
  }
  return value;
}

// optional status filter of the admin news list
export function checkStatusFilter(status) {
  if (status && !STATUSES.includes(status)) {
    throw new AppError(`Status must be one of: ${STATUSES.join(", ")}`, 400);
  }
  return status;
}

// admin decision on news and comments
export function checkDecision(status) {
  if (status !== "approved" && status !== "rejected") {
    throw new AppError("Status must be approved or rejected", 400);
  }
  return status;
}

export function checkBoolean(value, fieldName) {
  if (value === undefined || value === "") return undefined;
  if (typeof value === "boolean") return value;
  if (value === "true") return true;
  if (value === "false") return false;
  throw new AppError(`${fieldName} must be true or false`, 400);
}

export function parseBody(value) {
  const parts = Array.isArray(value)
    ? value
    : typeof value === "string"
      ? value.split(/\n+/)
      : [];
  const paragraphs = parts
    .map((paragraph) => String(paragraph).trim())
    .filter(Boolean);
  const content = paragraphs.join("\n");
  if (content.length < 150) {
    throw new AppError("Story must be at least 150 characters", 400);
  }
  const words = content.split(/\s+/).filter(Boolean).length;
  return {
    content,
    readTime: Math.max(1, Math.round(words / 200)),
  };
}

export function parseTags(value) {
  let raw = [];
  if (Array.isArray(value)) {
    raw = value;
  } else if (typeof value === "string") {
    const trimmed = value.trim();
    if (trimmed.startsWith("[")) {
      try {
        const parsed = JSON.parse(trimmed);
        raw = Array.isArray(parsed) ? parsed : [];
      } catch {
        raw = trimmed.split(",");
      }
    } else {
      raw = trimmed.split(",");
    }
  }
  return raw
    .map((tag) => String(tag).trim().toLowerCase())
    .filter(Boolean)
    .slice(0, 5);
}

function checkImage(value) {
  if (value === undefined) return undefined;
  if (value === null) return null;
  if (typeof value !== "string") {
    throw new AppError("Image must be a text path or URL", 400);
  }
  const image = value.trim();
  if (!image) return null;
  if (!/^(https?:\/\/|data:image\/|\/uploads\/)/.test(image)) {
    throw new AppError("Image must be an uploaded file or a valid image URL", 400);
  }
  return image;
}

export function resolveImage(req) {
  if (req.file) {
    return uploadedImageUrl(req.file, req);
  }
  return checkImage(req.body?.image);
}

export function readQueryFilters(query = {}) {
  const category =
    query.category && query.category !== "all"
      ? checkCategory(String(query.category))
      : undefined;
  const q = typeof query.q === "string" ? query.q.trim() : "";
  const sort = SORTS.includes(query.sort) ? query.sort : "newest";
  const rangeDays = DATE_RANGES[Number(query.range)];
  return { category, q: q || undefined, sort, rangeDays };
}
