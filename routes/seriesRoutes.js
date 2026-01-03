import express from "express";
import { getAllSeries } from "../controllers/seriesController.js";

const router = express.Router();

// GET paginated series from R2
router.get("/", getAllSeries);

export default router;
