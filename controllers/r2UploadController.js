// backend/controllers/r2UploadController.js
import r2 from "../config/r2.js";

export const getUploadUrl = async (req, res) => {
    try {
        const { seriesName, fileName, type } = req.query;

        if (!seriesName || !fileName || !type) {
            return res.status(400).json({
                message: "seriesName, fileName and type are required",
            });
        }

        const basePath = `series/${seriesName}`;
        let key;

        // =========================
        // POSTER (FIXED LOCATION)
        // =========================
        if (type === "poster") {
            key = `${basePath}/poster/${fileName}`;
        }

            // =========================
            // EPISODES (AUTO NUMBERING)
        // =========================
        else if (type === "episode") {
            // List existing episodes
            const listed = await r2
                .listObjectsV2({
                    Bucket: process.env.CLOUDFLARE_R2_BUCKET,
                    Prefix: `${basePath}/episodes/`,
                })
                .promise();

            const existingCount = listed.Contents
                ? listed.Contents.filter(obj => obj.Key.endsWith(".mp4")).length
                : 0;

            const nextEpisodeNumber = existingCount + 1;

            key = `${basePath}/episodes/episode-${nextEpisodeNumber}.mp4`;
        }
        else {
            return res.status(400).json({ message: "Invalid type" });
        }

        const uploadUrl = await r2.getSignedUrlPromise("putObject", {
            Bucket: process.env.CLOUDFLARE_R2_BUCKET,
            Key: key,
            Expires: 60,
        });

        console.log("SIGNED URL:", key);

        res.json({
            uploadUrl,
            filePath: key,
        });
    } catch (err) {
        console.error("R2 upload URL error:", err);
        res.status(500).json({ message: "Failed to generate upload URL" });
    }
};
