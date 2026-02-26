const mongoose = require('mongoose');

const chapterContentSchema = new mongoose.Schema({
    chapter: {
        type: mongoose.Schema.ObjectId,
        ref: 'Chapter',
        required: true,
        index: true
    },
    contentType: {
        type: String,
        enum: ['video', 'theory', 'note'],
        required: true
    },
    data: {
        type: String,
        required: [true, 'Content data is required']
    },
    order: {
        type: Number,
        required: true,
        default: 0
    }
}, {
    timestamps: true
});

chapterContentSchema.index({ chapter: 1, order: 1 });

module.exports = mongoose.model('ChapterContent', chapterContentSchema);
