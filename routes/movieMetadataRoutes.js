// routes/movieMetadataRoutes.js
import express from "express";
import { getAllMovieMetadata } from "../controllers/movieMetadataController.js";

const router = express.Router();

router.get("/", getAllMovieMetadata);

export default router;
