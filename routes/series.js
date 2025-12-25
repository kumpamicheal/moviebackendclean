import express from "express";
import { getAllSeries } from "../controllers/seriesController.js";

const router = express.Router();

// GET /api/series → list all uploaded series
router.get("/", getAllSeries);

export default router;
