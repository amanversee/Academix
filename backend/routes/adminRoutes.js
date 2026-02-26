const express = require('express');
const { createCourse, getCourses, createChapter } = require('../controllers/courseController');
const { addContent } = require('../controllers/contentController'); // We'll create this next
const { protect, authorizeRoles } = require('../middleware/auth');
const upload = require('../middleware/upload'); // Cloudinary multer cfg

const router = express.Router();

// Apply protection and RBAC to all routes below
router.use(protect);
router.use(authorizeRoles('admin', 'contributor')); // Allow contributors and admins

// Course Routes
router.route('/')
    .get(getCourses)
    .post(createCourse);

// Chapter Routes
router.route('/:courseId/chapters')
    .post(createChapter);

// Content Route
// Uses multer upload middleware just in case it's a 'note' upload
router.route('/chapters/:chapterId/content')
    .post(upload.single('file'), addContent);

module.exports = router;
