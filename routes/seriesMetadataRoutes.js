// backend/routes/seriesMetadataRoutes.js
import express from "express";
import { saveSeriesMetadata, getSeriesMetadata } from "../controllers/seriesMetadataController.js";

const router = express.Router();

// Save or update series metadata
router.post("/save", saveSeriesMetadata);

// Get all series metadata
router.get("/all", getSeriesMetadata);

export default router;
