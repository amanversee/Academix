import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ContentUploader = () => {
    const [courses, setCourses] = useState([]);
    const [selectedCourse, setSelectedCourse] = useState('');
    const [chapters, setChapters] = useState([]);
    const [selectedChapter, setSelectedChapter] = useState('');

    const [contentType, setContentType] = useState('video');
    const [videoUrl, setVideoUrl] = useState('');
    const [theoryHtml, setTheoryHtml] = useState('');
    const [file, setFile] = useState(null);

    const [msg, setMsg] = useState({ type: '', text: '' });
    const [loading, setLoading] = useState(false);

    // 1. Fetch Courses on Mount
    useEffect(() => {
        fetchCourses();
    }, []);

    // 2. Derive Chapters whenever selectedCourse changes
    useEffect(() => {
        if (selectedCourse) {
            const course = courses.find(c => c._id === selectedCourse);
            setChapters(course?.chapters || []);
            if (course?.chapters?.length > 0) {
                setSelectedChapter(course.chapters[0]._id);
            } else {
                setSelectedChapter('');
            }
        }
    }, [selectedCourse, courses]);

    const fetchCourses = async () => {
        try {
            const res = await axios.get('/api/admin/courses');
            setCourses(res.data.data);
            if (res.data.data.length > 0) {
                setSelectedCourse(res.data.data[0]._id);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedChapter) {
            setMsg({ type: 'error', text: 'Please select a valid chapter.' });
            return;
        }

        setLoading(true);
        setMsg({ type: '', text: '' });

        try {
            let payload;
            let headers = {};

            if (contentType === 'note') {
                // FormData for Multer file upload
                payload = new FormData();
                payload.append('contentType', 'note');
                payload.append('file', file);
                headers = { 'Content-Type': 'multipart/form-data' };
            } else {
                // JSON for video/theory
                const dataValue = contentType === 'video' ? videoUrl : theoryHtml;
                payload = { contentType, data: dataValue };
            }

            await axios.post(`/api/admin/chapters/${selectedChapter}/content`, payload, { headers });

            setMsg({ type: 'success', text: 'Content uploaded successfully!' });
            // Reset form fields
            setVideoUrl('');
            setTheoryHtml('');
            setFile(null);
            // Reset file input in DOM visually
            document.getElementById('fileUploadInput').value = '';

        } catch (err) {
            setMsg({ type: 'error', text: err.response?.data?.error || 'Failed to upload content' });
        }
        setLoading(false);
    };

    return (
        <div className="admin-card glass-panel">
            <h3>Add Content to Chapter</h3>

            {msg.text && (
                <div className={`auth-error ${msg.type === 'success' ? 'success' : ''}`}
                    style={msg.type === 'success' ? { background: 'rgba(16, 185, 129, 0.1)', color: '#6EE7B7', borderColor: 'rgba(16,185,129,0.3)', marginBottom: '1.5rem' } : {}}>
                    {msg.text}
                </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form" style={{ maxWidth: '800px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                        <label>1. Select Course</label>
                        <select value={selectedCourse} onChange={(e) => setSelectedCourse(e.target.value)} required>
                            <option value="" disabled>-- Course --</option>
                            {courses.map(course => (
                                <option key={course._id} value={course._id}>{course.title}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>2. Select Chapter</label>
                        <select value={selectedChapter} onChange={(e) => setSelectedChapter(e.target.value)} required disabled={chapters.length === 0}>
                            <option value="" disabled>{chapters.length === 0 ? '-- No Chapters --' : '-- Chapter --'}</option>
                            {chapters.map(chapter => (
                                <option key={chapter._id} value={chapter._id}>{chapter.title}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="form-group" style={{ marginTop: '1rem' }}>
                    <label>3. Content Type</label>
                    <select value={contentType} onChange={(e) => setContentType(e.target.value)}>
                        <option value="video">YouTube Video</option>
                        <option value="theory">Theory (Rich Text)</option>
                        <option value="note">Note / Cheatsheet (File Upload)</option>
                    </select>
                </div>

                <div style={{ marginTop: '1rem', padding: '1.5rem', background: 'rgba(0,0,0,0.2)', borderRadius: '12px' }}>
                    {contentType === 'video' && (
                        <div className="form-group">
                            <label>YouTube Video URL</label>
                            <input
                                type="url"
                                required
                                value={videoUrl}
                                onChange={(e) => setVideoUrl(e.target.value)}
                                placeholder="https://www.youtube.com/watch?v=..."
                            />
                            <small style={{ color: 'var(--text-tertiary)', marginTop: '0.5rem' }}>ID will be auto-extracted during upload securely.</small>
                        </div>
                    )}

                    {contentType === 'theory' && (
                        <div className="form-group ql-dark-mode">
                            <label style={{ marginBottom: '0.5rem', display: 'block' }}>Theory Editor (HTML permitted)</label>
                            <textarea
                                value={theoryHtml}
                                onChange={(e) => setTheoryHtml(e.target.value)}
                                rows="10"
                                placeholder="<h1>Title</h1><p>Body...</p>"
                                style={{ background: 'rgba(15,23,42,0.5)', color: 'var(--text-primary)', border: '1px solid rgba(255,255,255,0.1)', padding: '1rem', width: '100%', borderRadius: 'var(--radius-md)' }}
                            />
                        </div>
                    )}

                    {contentType === 'note' && (
                        <div className="form-group">
                            <label>Upload File (PDF, Docs)</label>
                            <input
                                type="file"
                                id="fileUploadInput"
                                required
                                onChange={handleFileChange}
                                style={{ padding: '1rem' }}
                            />
                            <small style={{ color: 'var(--text-tertiary)', marginTop: '0.5rem' }}>Files are stored securely in Cloudinary.</small>
                        </div>
                    )}
                </div>

                <button type="submit" className="btn-primary" disabled={loading} style={{ width: 'fit-content', marginTop: '1rem' }}>
                    {loading ? 'Uploading...' : 'Save Content'}
                </button>
            </form>
        </div>
    );
};

export default ContentUploader;
