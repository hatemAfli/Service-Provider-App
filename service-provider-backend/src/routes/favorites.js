// backend/routes/favoriteRoutes.js
import express from "express";
import {
  addFavoriteProvider,
  getFavorites,
  removeFavoriteProvider,
} from "../controllers/favoriteController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authenticateToken, addFavoriteProvider); // add favorite
router.get("/", authenticateToken, getFavorites); // list favorites
router.delete("/:providerId", authenticateToken, removeFavoriteProvider); // remove

export default router;
