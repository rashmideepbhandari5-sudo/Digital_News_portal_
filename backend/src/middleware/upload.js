import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import multer from "multer";
import { AppError } from "../utils/AppError.js";

const UPLOAD_DIR = path.resolve(process.env.UPLOAD_DIR || "uploads");
const UPLOAD_URL_PATH = (process.env.UPLOAD_URL_PATH || "/uploads").replace(
  /\/+$/,
  "",
);
const MAX_UPLOAD_MB = Number(process.env.MAX_UPLOAD_MB) || 8;
const MAX_FILE_SIZE = MAX_UPLOAD_MB * 1024 * 1024;

const MIME_EXTENSIONS = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};

const ALLOWED_TYPES = new Set(
  (process.env.ALLOWED_IMAGE_TYPES || Object.keys(MIME_EXTENSIONS).join(","))
    .split(",")
    .map((type) => type.trim())
    .filter(Boolean),
);

fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const extension =
      MIME_EXTENSIONS[file.mimetype] ||
      path.extname(file.originalname).toLowerCase();
    const uniqueName = `${Date.now()}-${crypto.randomBytes(8).toString("hex")}${extension}`;
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: MAX_FILE_SIZE },
  fileFilter: (req, file, cb) => {
    if (!ALLOWED_TYPES.has(file.mimetype)) {
      return cb(
        new AppError(
          `Image must be one of these types: ${[...ALLOWED_TYPES].join(", ")}`,
          400,
        ),
      );
    }
    cb(null, true);
  },
});

export const uploadNewsImage = upload.single("image");

export function uploadedImageUrl(file, req) {
  if (!file) return undefined;
  const baseUrl = (
    process.env.PUBLIC_URL || `${req.protocol}://${req.get("host")}`
  ).replace(/\/+$/, "");
  return `${baseUrl}${UPLOAD_URL_PATH}/${file.filename}`;
}

function localImagePath(imageUrl) {
  if (typeof imageUrl !== "string" || !imageUrl.includes(`${UPLOAD_URL_PATH}/`)) {
    return null;
  }
  const filename = path.basename(imageUrl.split("?")[0]);
  if (!filename) return null;
  const filePath = path.join(UPLOAD_DIR, filename);
  return filePath.startsWith(UPLOAD_DIR) ? filePath : null;
}

async function removeFile(filePath) {
  if (!filePath) return;
  try {
    await fs.promises.unlink(filePath);
  } catch (error) {
    if (error.code !== "ENOENT") {
      console.error("Could not remove uploaded image:", error.message);
    }
  }
}

export function removeUploadedFile(file) {
  return removeFile(file?.path);
}

export function removeUploadedImage(imageUrl) {
  return removeFile(localImagePath(imageUrl));
}

export { UPLOAD_DIR };
