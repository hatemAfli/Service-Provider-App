// routes/serviceRoutes.js
import express from "express";
import {
  addService,
  getCategoriesWithServices,
} from "../controllers/serviceController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// Provider adds a new service
router.post("/add", authenticateToken, addService);

// Get categories + services
router.get("/categories", getCategoriesWithServices);

export default router;
