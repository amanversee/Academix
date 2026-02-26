const Course = require('../models/Course');
const Chapter = require('../models/Chapter');

// @desc    Create new course
// @route   POST /api/admin/courses
// @access  Private/Admin
exports.createCourse = async (req, res) => {
    try {
        req.body.createdBy = req.user.id;

        // Check if course title already exists to prevent duplicates (optional)
        const existingCourse = await Course.findOne({ title: req.body.title });
        if (existingCourse) {
            return res.status(400).json({ success: false, error: 'Course title already exists' });
        }

        const course = await Course.create(req.body);

        res.status(201).json({
            success: true,
            data: course
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Get all courses (for admin dashboard list)
// @route   GET /api/admin/courses
// @access  Private/Admin
exports.getCourses = async (req, res) => {
    try {
        const courses = await Course.find().populate('chapters');

        res.status(200).json({
            success: true,
            count: courses.length,
            data: courses
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Create a chapter for a specific course
// @route   POST /api/admin/courses/:courseId/chapters
// @access  Private/Admin
exports.createChapter = async (req, res) => {
    try {
        const { title, order } = req.body;
        const courseId = req.params.courseId;

        // Check if course exists
        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({ success: false, error: `No course found with id ${courseId}` });
        }

        // Determine order
        let chapterOrder = order;
        if (chapterOrder === undefined) {
            const chapterCount = await Chapter.countDocuments({ course: courseId });
            chapterOrder = chapterCount + 1; // Append to end automatically
        }

        const chapter = await Chapter.create({
            title,
            course: courseId,
            order: chapterOrder
        });

        // Add chapter reference to course
        course.chapters.push(chapter._id);
        await course.save();

        res.status(201).json({
            success: true,
            data: chapter
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
