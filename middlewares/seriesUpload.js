// backend/middlewares/seriesUpload.js
const multer = require("multer");

// Store files in memory first
const storage = multer.memoryStorage();

const upload = multer({ storage });

module.exports = upload;
