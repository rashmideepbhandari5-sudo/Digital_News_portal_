import { Router } from "express";
import { getUsers, editUser } from "../controllers/adminController.js";
import {
  getAdminNews,
  moderateNews,
  removeNews,
} from "../controllers/newsController.js";
import { protect, requireAdmin } from "../middleware/authMiddleware.js";

const router = Router();
router.use(protect, requireAdmin); // every route below is admin only
router.get("/users", getUsers);
router.patch("/users/:id", editUser);
router.get("/news", getAdminNews);
router.patch("/news/:id", moderateNews);
router.delete("/news/:id", removeNews);
export default router;
