import AWS from "aws-sdk";
import dotenv from "dotenv";

// ✅ Load default .env
dotenv.config();

// Debug check
console.log("R2 ENV CHECK:", {
    endpoint: process.env.CLOUDFLARE_R2_ENDPOINT,
    accessKey: process.env.CLOUDFLARE_R2_ACCESS_KEY_ID,
    secretKey: process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY,
    bucket: process.env.CLOUDFLARE_R2_BUCKET,
});

const r2 = new AWS.S3({
    endpoint: process.env.CLOUDFLARE_R2_ENDPOINT,
    accessKeyId: process.env.CLOUDFLARE_R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY,
    signatureVersion: "v4",
    region: "auto",
});

export default r2;
