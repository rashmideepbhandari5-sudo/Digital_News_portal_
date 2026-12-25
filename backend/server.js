import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { initDb } from "./src/config/initDb.js";
import { createNewsTable } from "./src/models/newsModel.js";
import { createCommentsTable } from "./src/models/commentModel.js";
import { createBookmarksTable } from "./src/models/bookmarkModel.js";
import authRoutes from "./src/routes/authRoutes.js";
import newsRoutes from "./src/routes/newsRoutes.js";
import commentRoutes from "./src/routes/commentRoutes.js";
import bookmarkRoutes from "./src/routes/bookmarkRoutes.js";
import adminRoutes from "./src/routes/adminRoutes.js";
import { UPLOAD_DIR } from "./src/middleware/upload.js";

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware first, routes after
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());
app.use(logger);
app.use("/uploads", express.static(UPLOAD_DIR));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/news", newsRoutes);
app.use("/api", commentRoutes);
app.use("/api/bookmarks", bookmarkRoutes);
app.use("/api/admin", adminRoutes);

app.get("/", (req, res) => {
  res.send("backend says hello");
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "server is healthy" });
});

app.get("/api/about", (req, res) => {
  res.json({ project: "class", version: "1.0.1" });
});

// These two must stay last
app.use(notFound);
app.use(errorHandler);

async function start() {
  try {
    await initDb();
    await createNewsTable();
    await createCommentsTable();
    await createBookmarksTable();
    app.listen(PORT, () => {
      console.log(`Server started on ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
}

start();
