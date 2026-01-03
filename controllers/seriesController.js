import r2 from "../config/r2.js";

const PUBLIC_R2_URL =
    "https://pub-e1b77871534f4e6682200eac74490bbe.r2.dev";

export const getAllSeries = async (req, res) => {
    try {
        const bucket = process.env.CLOUDFLARE_R2_BUCKET;

        const data = await r2
            .listObjectsV2({
                Bucket: bucket,
                Prefix: "series/",
            })
            .promise();

        // Build series map
        const seriesMap = {};

        data.Contents.forEach((file) => {
            if (!file.Key || file.Key.endsWith("/")) return;

            const parts = file.Key.split("/"); // series/<seriesName>/<type>/<filename>
            const seriesName = parts[1];
            const folderType = parts[2];
            const fileName = parts[3];

            if (!seriesName || !folderType || !fileName) return;

            if (!seriesMap[seriesName]) {
                seriesMap[seriesName] = {
                    season: seriesName,
                    poster: null,
                    episodes: [],
                };
            }

            const fileUrl = `${PUBLIC_R2_URL}/${file.Key}`;

            if (folderType === "poster") seriesMap[seriesName].poster = fileUrl;
            if (folderType === "episodes") seriesMap[seriesName].episodes.push(fileUrl);
        });

        // Convert to array
        const seriesArray = Object.values(seriesMap);

        // Pagination
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const start = (page - 1) * limit;
        const end = start + limit;

        const paginated = seriesArray.slice(start, end);

        res.json({
            data: paginated,
            total: seriesArray.length,
        });
    } catch (err) {
        console.error("❌ Fetch series error:", err);
        res.status(500).json({ message: "Failed to fetch series" });
    }
};
