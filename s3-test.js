// backend/r2-test.js
import AWS from "aws-sdk";
import dotenv from "dotenv";

dotenv.config();

// Create an S3 client using your B2 S3-compatible credentials
const s3 = new AWS.S3({
    endpoint: process.env.S3_ENDPOINT,
    accessKeyId: process.env.S3_ACCESS_KEY_ID,
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY,
    signatureVersion: "v4",      // Required for presigned URLs
    s3ForcePathStyle: true       // Important for B2
});

async function testPresignedUrl() {
    try {
        const params = {
            Bucket: process.env.S3_BUCKET_NAME,
            Key: "test-file.txt",      // File name to upload
            ContentType: "text/plain",
            Expires: 60                // URL valid for 60 seconds
        };

        // Generate presigned URL
        const uploadUrl = await s3.getSignedUrlPromise("putObject", params);
        console.log("✅ Presigned URL generated successfully:\n", uploadUrl);
    } catch (err) {
        console.error("❌ Failed to generate presigned URL:", err);
    }
}

testPresignedUrl();
