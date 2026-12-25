import bcrypt from "bcryptjs";
import crypto from "node:crypto";
import { AppError } from "../utils/AppError.js";
import {
  validateRegister,
  validateLogin,
  validatePassword,
} from "../utils/validator.js";
import {
  signToken,
  COOKIE_NAME,
  cookieOptions,
  clearCookieOptions,
} from "../utils/token.js";
import {
  createUser,
  findByEmail,
  findById,
  setPasswordResetToken,
  findByResetToken,
  updatePassword,
} from "../models/userModel.js";
import { sendPasswordResetMail } from "../utils/mailer.js";

const RESET_TOKEN_TTL_MS = 60 * 60 * 1000;

function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}
function toPublicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
  };
}

export async function register(req, res) {
  const error = validateRegister(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const name = req.body.name.trim();
  const email = req.body.email.trim().toLowerCase();
  const existing = await findByEmail(email);
  if (existing) {
    throw new AppError("Email already registered", 409);
  }
  const passwordHash = await bcrypt.hash(req.body.password, 10);
  const user = await createUser(
    name,
    email,
    passwordHash,
    req.body.phone?.trim() || null,
  );
  res
    .status(201)
    .json({ message: "Registered successfully", user: toPublicUser(user) });
}

export async function login(req, res) {
  const error = validateLogin(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const email = req.body.email.trim().toLowerCase();
  const user = await findByEmail(email);
  const passwordMatches = user
    ? await bcrypt.compare(req.body.password, user.password)
    : false;
  if (!user || !passwordMatches) {
    throw new AppError("Invalid email or password", 401);
  }
  const token = signToken(user.id);
  res.cookie(COOKIE_NAME, token, cookieOptions);
  res.json({
    message: "Logged in successfully",
    user: toPublicUser(user),
  });
}

export async function me(req, res) {
  if (!req.userId) {
    return res.json({ user: null });
  }
  const user = await findById(req.userId);
  if (!user) {
    return res.json({ user: null });
  }
  res.json({ user: toPublicUser(user) });
}

export async function logout(req, res) {
  res.clearCookie(COOKIE_NAME, clearCookieOptions);
  res.json({ message: "Logged out successfully" });
}

export async function forgotPassword(req, res) {
  const email =
    typeof req.body?.email === "string"
      ? req.body.email.trim().toLowerCase()
      : "";

  if (!email) {
    throw new AppError("Email is required", 400);
  }

  const user = await findByEmail(email);
  if (user) {
    const token = crypto.randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + RESET_TOKEN_TTL_MS);
    await setPasswordResetToken(email, hashToken(token), expiresAt);

    const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";
    const resetUrl = `${clientUrl}/reset-password?token=${token}`;
    // not awaited: the response time must not reveal whether the email exists
    sendPasswordResetMail(email, resetUrl).catch((error) =>
      console.error("Could not send reset mail:", error.message),
    );
  }

  res.json({
    message:
      "If an account exists for that email, a password reset link has been sent.",
  });
}

export async function resetPassword(req, res) {
  const token =
    typeof req.body?.token === "string" ? req.body.token.trim() : "";
  const password = req.body?.password;
  const confirm = req.body?.confirm;

  if (!token) {
    throw new AppError("Reset token is required", 400);
  }
  const passwordError = validatePassword(password);
  if (passwordError) {
    throw new AppError(passwordError, 400);
  }
  if (confirm !== undefined && confirm !== password) {
    throw new AppError("Passwords do not match", 400);
  }

  const user = await findByResetToken(hashToken(token));
  if (!user) {
    throw new AppError("Reset link is invalid or has expired", 400);
  }
  const passwordHash = await bcrypt.hash(password, 10);
  await updatePassword(user.id, passwordHash);

  res.json({ message: "Password reset successfully. You can log in now." });
}
