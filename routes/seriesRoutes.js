// backend/routes/s3Upload.js
import express from "express";
import { getUploadUrl } from "../controllers/r2UploadController.js";

const router = express.Router();

router.get("/upload-url", getUploadUrl);

export default router;
