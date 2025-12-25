import mongoose from "mongoose";

const SeriesSchema = new mongoose.Schema({
    seriesName: { type: String, required: true, unique: true },
    description: { type: String, default: "No description available." },
    posterUrl: { type: String }, // R2 poster URL
    episodes: [{ type: String }], // Array of R2 episode URLs
}, { timestamps: true });

export default mongoose.model("Series", SeriesSchema);
