import express from "express";
// const express = require("express");
import {
  getAllCategories,
  createCategory,
  createService,
  getCategoryBySlug,
} from "../controllers/categoriesController.js";
import { uploadMiddleware } from "../controllers/uploadsController.js";

const router = express.Router();

router.get("/", getAllCategories);
router.get("/:slug", getCategoryBySlug); // ✅ fetch single category by slug

router.post(
  "/",
  (req, res, next) => {
    req.query.type = "category"; // for upload folder
    next();
  },
  uploadMiddleware,
  createCategory
);

// Create a service under category
router.post("/:categoryId/services", createService);

export default router;
// module.exports = router;
