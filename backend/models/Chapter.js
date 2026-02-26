const mongoose = require('mongoose');

const chapterSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a chapter title'],
        trim: true
    },
    course: {
        type: mongoose.Schema.ObjectId,
        ref: 'Course',
        required: true,
        index: true
    },
    order: {
        type: Number,
        required: true,
        default: 0
    },
    contents: [{
        type: mongoose.Schema.ObjectId,
        ref: 'ChapterContent'
    }]
}, {
    timestamps: true
});

// Ensure order is sequential per course if needed
chapterSchema.index({ course: 1, order: 1 });

module.exports = mongoose.model('Chapter', chapterSchema);
