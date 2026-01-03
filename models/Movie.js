// models/Movie.js
import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
    movieName: { type: String, required: true, unique: true },
    description: { type: String, default: "" },
    genre: { type: String, default: "" },
}, { timestamps: true });

export default mongoose.model("Movie", movieSchema);
