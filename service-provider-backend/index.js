import express from "express";
import path from "path";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";
import connectDB from "./src/config/db.js";
import authRoutes from "./src/routes/auth.js";
import categoriesRoutes from "./src/routes/categories.js";
import providersRoutes from "./src/routes/providers.js";
import favoriteRoutes from "./src/routes/favorites.js";
import usersRoutes from "./src/routes/users.js";
import serviceRoutes from "./src/routes/services.js";
import uploadsRoutes from "./src/routes/uploads.js";

dotenv.config();

// connect to mongo
connectDB();

const app = express();
app.use(helmet());
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:3000", // your frontend URL
    credentials: true, // allow cookies if needed
  })
);

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
  })
);

// static uploads
app.use(
  "/uploads",
  (req, res, next) => {
    //res.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
    res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
    next();
  },
  express.static(path.join(process.cwd(), "src/uploads/"))
);

// routes
app.use("/api/auth", authRoutes);
app.use("/api/categories", categoriesRoutes);
app.use("/api/providers", providersRoutes);
app.use("/api/favorites", favoriteRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/uploads", uploadsRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
