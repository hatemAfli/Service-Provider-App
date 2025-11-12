// backend/controllers/uploadsController.js
import path from "path";
import multer from "multer";
import fs from "fs";

// Create folders if they don't exist
const ensureDir = (dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
};

// Configure Multer Storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let folder = "src/uploads/others";

    if (req.query.type === "category") {
      folder = "src/uploads/categories";
    } else if (req.query.type === "provider") {
      folder = "src/uploads/providers";
    } else if (req.query.type === "user") {
      folder = "src/uploads/users";
    }

    ensureDir(folder);
    cb(null, folder);
  },
  filename: (req, file, cb) => {
    // Generate a unique filename with timestamp and original extension
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    // Check if file is an image
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed!"), false);
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
});

// Controller
export const uploadFile = (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  // Return the relative path that matches the static file serving
  const relativePath = req.file.path.replace(/\\/g, "/").replace("src/", "");

  res.json({
    message: "File uploaded successfully",
    filePath: `/${relativePath}`,
  });
};

export const uploadMiddleware = upload.single("file");
