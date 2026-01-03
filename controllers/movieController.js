import r2 from "../config/r2.js";

const PUBLIC_R2_URL = "https://pub-e1b77871534f4e6682200eac74490bbe.r2.dev"; // same as series controller

export const getAllMovies = async (req, res) => {
    try {
        const bucket = process.env.CLOUDFLARE_R2_BUCKET;


        const data = await r2.listObjectsV2({ Bucket: bucket, Prefix: "movies/" }).promise();


        const moviesMap = {};

        data.Contents.forEach(file => {
            if (!file.Key || file.Key.endsWith("/")) return;

            const parts = file.Key.split("/"); // movies/<movieName>/<type>/<filename>
            const movieName = parts[1];
            const folderType = parts[2];
            const fileName = parts[3];

            if (!movieName || !folderType || !fileName) return;

            if (!moviesMap[movieName]) {
                moviesMap[movieName] = {
                    movieName,
                    posterUrl: null,
                    videoUrl: null,
                };
            }

            const fileUrl = `${PUBLIC_R2_URL}/${file.Key}`;

            if (folderType === "poster") {
                moviesMap[movieName].posterUrl = fileUrl;

            }

            if (folderType === "video") {
                moviesMap[movieName].videoUrl = fileUrl;

            }
        });

        const moviesArray = Object.values(moviesMap);


        // Pagination
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const start = (page - 1) * limit;
        const end = start + limit;

        const paginated = moviesArray.slice(start, end);


        res.json(paginated);
    } catch (err) {

        res.status(500).json({ message: "Failed to fetch movies" });
    }
};
