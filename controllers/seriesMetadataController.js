// backend/controllers/seriesMetadataController.js
import SeriesModel from "../models/Series.js";

// 🔹 Save or update series metadata in MongoDB
export const saveSeriesMetadata = async (req, res) => {
    try {
        const { seriesName, description, posterUrl, episodes } = req.body;

        if (!seriesName) {
            return res.status(400).json({ message: "Series name is required" });
        }

        // Check if the series already exists
        let series = await SeriesModel.findOne({ seriesName });

        if (series) {
            // Update existing series
            if (posterUrl) series.posterUrl = posterUrl;
            if (description) series.description = description;
            if (episodes?.length > 0) series.episodes = [...series.episodes, ...episodes];
            await series.save();
        } else {
            // Create a new series
            series = await SeriesModel.create({ seriesName, description, posterUrl, episodes });
        }

        res.json({ success: true, series });
    } catch (err) {
        console.error("Failed to save series metadata:", err);
        res.status(500).json({ message: "Failed to save series metadata" });
    }
};

// 🔹 Fetch all series metadata from MongoDB
export const getSeriesMetadata = async (req, res) => {
    try {
        const seriesList = await SeriesModel.find({});
        res.json(seriesList);
    } catch (err) {
        console.error("Failed to fetch series metadata:", err);
        res.status(500).json({ message: "Failed to fetch series metadata" });
    }
};
