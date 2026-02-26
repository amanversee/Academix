const ChapterContent = require('../models/ChapterContent');
const Chapter = require('../models/Chapter');

// Helper to extract YouTube ID
const getYouTubeID = (url) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
};

// @desc    Add content to a chapter (Video, Theory, Note)
// @route   POST /api/admin/chapters/:chapterId/content
// @access  Private/Admin
exports.addContent = async (req, res) => {
    try {
        const { contentType, data, order } = req.body;
        const chapterId = req.params.chapterId;

        // Check if chapter exists
        const chapter = await Chapter.findById(chapterId);
        if (!chapter) {
            return res.status(404).json({ success: false, error: `No chapter found with id ${chapterId}` });
        }

        let finalData = data;

        // 1. YouTube Validation & Extraction
        if (contentType === 'video') {
            const videoId = getYouTubeID(data);
            if (!videoId) {
                return res.status(400).json({ success: false, error: 'Invalid YouTube URL provided.' });
            }
            finalData = videoId; // Store only the ID
        }

        // 2. File Upload Handling (Notes/Cheatsheets) -> Cloudinary
        if (contentType === 'note') {
            if (!req.file) {
                return res.status(400).json({ success: false, error: 'Please upload a file for the note content type.' });
            }
            finalData = req.file.path; // Cloudinary URL returned by multer-storage-cloudinary
        }

        // 3. Theory (HTML) is passed as is from req.body.data. (Consider using DOMPurify on frontend or a backend sanitizer like 'xss' if needed. For now, we trust the Admin).

        // Determine order
        let contentOrder = order;
        if (contentOrder === undefined) {
            const contentCount = await ChapterContent.countDocuments({ chapter: chapterId });
            contentOrder = contentCount + 1;
        }

        const contentRow = await ChapterContent.create({
            chapter: chapterId,
            contentType,
            data: finalData,
            order: contentOrder
        });

        // Add reference to chapter
        chapter.contents.push(contentRow._id);
        await chapter.save();

        res.status(201).json({
            success: true,
            data: contentRow
        });

    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
