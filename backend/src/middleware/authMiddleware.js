import {
  COOKIE_NAME,
  verifyToken,
  clearCookieOptions,
} from "../utils/token.js";
import { AppError } from "../utils/AppError.js";
import { findById } from "../models/userModel.js";

export function protect(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME];

  if (!token) {
    throw new AppError("Not logged in", 401);
  }

  let decoded;
  try {
    decoded = verifyToken(token);
  } catch {
    throw new AppError("Invalid or expired token", 401);
  }

  req.userId = decoded.id;
  next();
}

export function optionalProtect(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) {
    return next();
  }
  try {
    const decoded = verifyToken(token);
    req.userId = decoded.id;
  } catch {
    res.clearCookie(COOKIE_NAME, clearCookieOptions);
  }
  next();
}

export async function requireAdmin(req, res, next) {
  const user = await findById(req.userId);
  if (user?.role !== "admin") {
    throw new AppError("Admin access required", 403);
  }
  next();
}
