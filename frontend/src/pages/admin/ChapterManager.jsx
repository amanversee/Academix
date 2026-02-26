import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ChapterManager = () => {
    const [courses, setCourses] = useState([]);
    const [selectedCourse, setSelectedCourse] = useState('');
    const [title, setTitle] = useState('');
    const [msg, setMsg] = useState({ type: '', text: '' });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchCourses();
    }, []);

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

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedCourse) return;
        setLoading(true);
        setMsg({ type: '', text: '' });

        try {
            await axios.post(`/api/admin/courses/${selectedCourse}/chapters`, { title });
            setMsg({ type: 'success', text: 'Chapter created successfully!' });
            setTitle('');
        } catch (err) {
            setMsg({ type: 'error', text: err.response?.data?.error || 'Failed to create chapter' });
        }
        setLoading(false);
    };

    return (
        <div className="admin-card glass-panel">
            <h3>Create New Chapter</h3>

            {msg.text && (
                <div className={`auth-error ${msg.type === 'success' ? 'success' : ''}`}
                    style={msg.type === 'success' ? { background: 'rgba(16, 185, 129, 0.1)', color: '#6EE7B7', borderColor: 'rgba(16,185,129,0.3)' } : {}}>
                    {msg.text}
                </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form" style={{ maxWidth: '600px' }}>
                <div className="form-group">
                    <label>Select Course</label>
                    <select value={selectedCourse} onChange={(e) => setSelectedCourse(e.target.value)} required>
                        <option value="" disabled>-- Select a Course --</option>
                        {courses.map(course => (
                            <option key={course._id} value={course._id}>{course.title}</option>
                        ))}
                    </select>
                </div>
                <div className="form-group">
                    <label>Chapter Title</label>
                    <input
                        type="text"
                        required
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g. Introduction to React Router"
                    />
                </div>
                <button type="submit" className="btn-primary" disabled={loading} style={{ width: 'fit-content' }}>
                    {loading ? 'Creating...' : 'Create Chapter'}
                </button>
            </form>
        </div>
    );
};

export default ChapterManager;
