import express from "express";
import {
  uploadFile,
  uploadMiddleware,
} from "../controllers/uploadsController.js";

const router = express.Router();

// Upload file endpoint with error handling
router.post(
  "/",
  (req, res, next) => {
    uploadMiddleware(req, res, (err) => {
      if (err) {
        if (err.code === "LIMIT_FILE_SIZE") {
          return res
            .status(400)
            .json({ message: "File too large. Maximum size is 5MB." });
        }
        if (err.message === "Only image files are allowed!") {
          return res.status(400).json({ message: err.message });
        }
        return res
          .status(400)
          .json({ message: "Upload failed", error: err.message });
      }
      next();
    });
  },
  uploadFile
);

export default router;
