import { Router } from "express";
import {
  getAllNews,
  getNews,
  getMyNews,
  addNews,
  editNews,
  removeNews,
} from "../controllers/newsController.js";
import { protect, optionalProtect } from "../middleware/authMiddleware.js";
import { uploadNewsImage } from "../middleware/upload.js";

const router = Router();
router.get("/", getAllNews);
router.get("/mine", protect, getMyNews); // must stay above "/:id"
router.get("/:id", optionalProtect, getNews);
router.post("/", protect, uploadNewsImage, addNews);
router.put("/:id", protect, uploadNewsImage, editNews);
router.delete("/:id", protect, removeNews);
export default router;
