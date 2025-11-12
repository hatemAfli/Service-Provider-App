import express from "express";
// const express = require("express");
import {
  createProvider,
  getNearbyProviders,
  getAllProviders,
  getProviderById,
  getProvidersByService,
  getServicesOFLoggedProvider,
  getLoggedInProviderProfile,
  updateLoggedInProviderProfile,
} from "../controllers/providerController.js";
import { uploadMiddleware } from "../controllers/uploadsController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// get all providers
router.get("/", getAllProviders);

// create new provider
router.post(
  "/",
  (req, res, next) => {
    req.query.type = "provider"; // for upload folder
    next();
  },
  uploadMiddleware,
  createProvider
);

// get the services of the logged-in provider
router.get("/my-services", authenticateToken, getServicesOFLoggedProvider);

// Nearby providers by geo query
router.get("/nearby", getNearbyProviders);

// get the logged-in provider's profile
router.get("/me", authenticateToken, getLoggedInProviderProfile);

// update the logged-in provider's profile
router.put("/me", authenticateToken, updateLoggedInProviderProfile);

// get providers by service
router.get("/service/:serviceId", getProvidersByService);

// get provider by Id
router.get("/:providerId", getProviderById);

export default router;
// module.exports = router;
