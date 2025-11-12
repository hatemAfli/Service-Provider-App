// backend/src/routes/users.js
import express from "express";
import {
  getMe,
  updateMe,
  changePassword,
} from "../controllers/userController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// get logged-in user
router.get("/me", authenticateToken, getMe);

// update the logged-in user's name, email, phone
router.put("/me", authenticateToken, updateMe);

// update the logged-in user's password
router.put("/me/password", authenticateToken, changePassword);

export default router;
