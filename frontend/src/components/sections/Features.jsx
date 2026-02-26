import React from 'react';
import './Features.css';

const featureData = [
    {
        icon: '💻', // We can use emojis or SVG icons. Keeping it simple and fast with emojis for now, styled elegantly.
        title: 'Interactive Courses',
        description: 'Learn by doing with hands-on projects, coding environments, and interactive quizzes.'
    },
    {
        icon: '📈',
        title: 'Progress Tracking',
        description: 'Monitor your learning journey with detailed analytics and personal dashboards.'
    },
    {
        icon: '👨‍🏫',
        title: 'Expert Instructors',
        description: 'Learn from industry professionals and experts with years of real-world experience.'
    },
    {
        icon: '🏆',
        title: 'Certification & Rewards',
        description: 'Earn recognized certificates and unlock rewards as you achieve new milestones.'
    }
];

const Features = () => {
    return (
        <section id="features" className="section features-section">
            <div className="container">
                <div className="section-header text-center">
                    <h2 className="section-title">Why Choose <span className="text-gradient">Academix</span></h2>
                    <p className="section-subtitle">
                        Experience a new standard of online education designed for maximum engagement and results.
                    </p>
                </div>

                <div className="features-grid">
                    {featureData.map((feature, index) => (
                        <div key={index} className="feature-card glass-panel">
                            <div className="feature-icon">{feature.icon}</div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-desc">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
