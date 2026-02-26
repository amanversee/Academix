import React from 'react';
import './LearningCategories.css';

const categories = [
    { icon: '💻', title: 'Programming', count: '45 Courses' },
    { icon: '🎨', title: 'Design', count: '32 Courses' },
    { icon: '📊', title: 'Data Science', count: '28 Courses' },
    { icon: '💼', title: 'Business', count: '18 Courses' },
    { icon: '📝', title: 'Competitive Exams', count: '15 Courses' },
    { icon: '🧠', title: 'Personal Dev', count: '24 Courses' },
    { icon: '📱', title: 'App Dev', count: '20 Courses' },
    { icon: '🤖', title: 'AI & ML', count: '30 Courses' }
];

const LearningCategories = () => {
    return (
        <section id="categories" className="section categories-section">
            <div className="container">
                <div className="section-header text-center">
                    <h2 className="section-title">Top <span className="text-gradient">Categories</span></h2>
                    <p className="section-subtitle">
                        Find the perfect learning path tailored to your professional goals and aspirations.
                    </p>
                </div>

                <div className="categories-grid">
                    {categories.map((category, index) => (
                        <a href="#" key={index} className="category-card glass-panel">
                            <div className="cat-icon">{category.icon}</div>
                            <div className="cat-info">
                                <h3>{category.title}</h3>
                                <p>{category.count}</p>
                            </div>
                            <div className="cat-arrow">→</div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LearningCategories;
