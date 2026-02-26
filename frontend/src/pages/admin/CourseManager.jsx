import React, { useState } from 'react';
import axios from 'axios';

const CourseManager = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [msg, setMsg] = useState({ type: '', text: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMsg({ type: '', text: '' });
        try {
            await axios.post('/api/admin/courses', { title, description });
            setMsg({ type: 'success', text: 'Course created successfully!' });
            setTitle('');
            setDescription('');
        } catch (err) {
            setMsg({ type: 'error', text: err.response?.data?.error || 'Failed to create course' });
        }
        setLoading(false);
    };

    return (
        <div className="admin-card glass-panel">
            <h3>Create New Course</h3>

            {msg.text && (
                <div className={`auth-error ${msg.type === 'success' ? 'success' : ''}`}
                    style={msg.type === 'success' ? { background: 'rgba(16, 185, 129, 0.1)', color: '#6EE7B7', borderColor: 'rgba(16,185,129,0.3)' } : {}}>
                    {msg.text}
                </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form" style={{ maxWidth: '600px' }}>
                <div className="form-group">
                    <label>Course Title</label>
                    <input
                        type="text"
                        required
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g. Advanced System Design"
                    />
                </div>
                <div className="form-group">
                    <label>Course Description</label>
                    <textarea
                        required
                        rows="5"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Detailed course overview..."
                        style={{ width: '100%', padding: '0.8rem', borderRadius: 'var(--radius-md)', background: 'rgba(15,23,42,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-primary)', fontFamily: 'inherit' }}
                    />
                </div>
                <button type="submit" className="btn-primary" disabled={loading} style={{ width: 'fit-content' }}>
                    {loading ? 'Creating...' : 'Create Course'}
                </button>
            </form>
        </div>
    );
};

export default CourseManager;
