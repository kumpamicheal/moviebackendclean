// test-b2.js
const b2 = require("./config/b2"); // your b2.js

async function testB2() {
    try {
        const auth = await b2.authorize();
        console.log("✅ Authorized! Account ID:", auth.data.accountId);

        const uploadAuth = await b2.getUploadUrl({ bucketId: process.env.B2_BUCKET_ID });
        console.log("✅ Got upload URL:", uploadAuth.data.uploadUrl);
    } catch (err) {
        console.error("❌ B2 Authorization failed:", err);
    }
}

testB2();
