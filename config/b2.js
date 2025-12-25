// backend/b2.js
const B2 = require("backblaze-b2");
require("dotenv").config();

const b2 = new B2({
    applicationKeyId: process.env.B2_APPLICATION_KEY_ID,  // ✅ matches .env
    applicationKey: process.env.B2_APPLICATION_KEY,       // ✅ matches .env
});

module.exports = b2;
