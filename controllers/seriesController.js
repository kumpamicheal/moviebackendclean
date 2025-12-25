import r2 from "../config/r2.js";

export const getAllSeries = async (req, res) => {
    try {
        const bucket = process.env.CLOUDFLARE_R2_BUCKET;
        const PUBLIC_R2_URL =
            "https://pub-e1b77871534f4e6682200eac74490bbe.r2.dev";

        const data = await r2
            .listObjectsV2({
                Bucket: bucket,
                Prefix: "series/",
            })
            .promise();

        const seriesMap = {};

        data.Contents.forEach((file) => {
            if (!file.Key || file.Key.endsWith("/")) return;

            const parts = file.Key.split("/");
            // series/<seriesName>/<type>/<filename>
            const seriesName = parts[1];
            const folderType = parts[2];
            const fileName = parts[3];

            if (!seriesName || !folderType || !fileName) return;

            if (!seriesMap[seriesName]) {
                seriesMap[seriesName] = {
                    poster: null,
                    episodes: [],
                };
            }

            const fileUrl = `${PUBLIC_R2_URL}/${file.Key}`;

            // ✅ POSTER
            if (folderType === "poster") {
                seriesMap[seriesName].poster = fileUrl;
            }

            // ✅ EPISODES
            if (folderType === "episodes") {
                seriesMap[seriesName].episodes.push(fileUrl);
            }
        });

        res.json(seriesMap);
    } catch (err) {
        console.error("❌ Fetch series error:", err);
        res.status(500).json({ message: "Failed to fetch series" });
    }
};
