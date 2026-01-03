import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import seriesRoutes from "./routes/seriesRoutes.js";
import fetchSeriesRoutes from "./routes/series.js";
import seriesMetadataRoutes from "./routes/seriesMetadataRoutes.js";
import movieRoutes from "./routes/movieRoutes.js";
import movieMetadataRoutes from "./routes/movieMetadataRoutes.js";

dotenv.config(); // MUST be first

const app = express();

app.use(cors());
app.use(express.json());

// ✅ CONNECT DATABASE ONCE
connectDB();

// Routes
app.use("/api/series", seriesRoutes);
app.use("/api/series", fetchSeriesRoutes);
app.use("/api/series-metadata", seriesMetadataRoutes);
app.use("/api/movies", movieRoutes); // returns Cloudflare files (poster/video)
app.use("/api/movies-metadata", movieMetadataRoutes); // returns Mongo metadata

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
    console.log(`🚀 Server running on port ${PORT}`)
);
