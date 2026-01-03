// controllers/movieMetadataController.js
import Movie from "../models/Movie.js";

// GET all movie metadata
export const getAllMovieMetadata = async (req, res) => {
    try {
        const metadata = await Movie.find({})
            .select("-_id movieName description genre")
            .lean();

        res.json(metadata);
    } catch (err) {
        console.error("❌ Failed to fetch movie metadata:", err);
        res.status(500).json({ message: "Failed to fetch movie metadata" });
    }
};
