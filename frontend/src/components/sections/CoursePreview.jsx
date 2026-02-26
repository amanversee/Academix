import React from 'react';
import { Link } from 'react-router-dom';
import './CoursePreview.css';

const courses = [
    {
        title: 'Full-Stack Web Development',
        instructor: 'Sarah Jenkins',
        duration: '12 Weeks',
        level: 'Beginner to Pro',
        imageColor: 'linear-gradient(135deg, #FF6B6B, #FF8E53)'
    },
    {
        title: 'Machine Learning A-Z',
        instructor: 'Dr. Alan Smith',
        duration: '16 Weeks',
        level: 'Intermediate',
        imageColor: 'linear-gradient(135deg, #4facfe, #00f2fe)'
    },
    {
        title: 'UI/UX Masterclass',
        instructor: 'Emily Carter',
        duration: '8 Weeks',
        level: 'All Levels',
        imageColor: 'linear-gradient(135deg, #f093fb, #f5576c)'
    }
];

const CoursePreview = () => {
    return (
        <section id="courses" className="section courses-section">
            <div className="container">
                <div className="section-header text-center">
                    <h2 className="section-title">Popular <span className="text-gradient">Courses</span></h2>
                    <p className="section-subtitle">
                        Explore our most sought-after programs chosen by thousands of students worldwide.
                    </p>
                </div>

                <div className="courses-grid">
                    {courses.map((course, index) => (
                        <div key={index} className="course-card glass-panel">
                            <div
                                className="course-image-placeholder"
                                style={{ background: course.imageColor }}
                            >
                                <div className="play-icon">▶</div>
                            </div>
                            <div className="course-content">
                                <div className="course-meta">
                                    <span className="badge">{course.level}</span>
                                    <span className="duration">⏱ {course.duration}</span>
                                </div>
                                <h3 className="course-title">{course.title}</h3>
                                <p className="course-instructor">Instructor: {course.instructor}</p>
                                <div className="course-footer">
                                    <Link to="/signup" className="btn-secondary enroll-btn" style={{ textDecoration: 'none', textAlign: 'center', display: 'block' }}>Enroll Now</Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center" style={{ marginTop: '3rem' }}>
                    <Link to="/signup" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>View All Courses</Link>
                </div>
            </div>
        </section>
    );
};

export default CoursePreview;
