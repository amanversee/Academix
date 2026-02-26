const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('cloudinary').v2;

// Configure Cloudinary only if variables exist, else we'll log a warning
if (process.env.CLOUDINARY_CLOUD_NAME) {
    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET
    });
} else {
    console.warn("⚠️ CLOUDINARY configuration missing in .env. File uploads may fail.");
}

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'academix_notes',
        // allowedFormats: ['pdf', 'doc', 'docx', 'txt', 'png', 'jpg'], // Optional format restriction
        resource_type: 'auto' // Supports non-image files like PDFs
    },
});

const upload = multer({ storage: storage });

module.exports = upload;
