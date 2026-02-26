import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            {/* Decorative background elements */}
            <div className="hero-glow shape-1"></div>
            <div className="hero-glow shape-2"></div>

            <div className="container hero-container">
                <div className="hero-content animate-fade-in">
                    <div className="hero-badge">
                        <span className="badge-dot"></span> New: AI-Powered Learning Paths
                    </div>

                    <h1 className="hero-title">
                        Learn <span className="text-gradient">Smarter.</span><br />
                        Achieve Faster.
                    </h1>

                    <p className="hero-subtitle">
                        The ultimate interactive platform for students and professionals. Master in-demand skills with expert-led courses, real-world projects, and personalized tracking.
                    </p>

                    <div className="hero-actions">
                        <Link to="/signup" className="btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem', textDecoration: 'none', display: 'inline-block' }}>
                            Get Started
                        </Link>
                        <a href="#courses" className="btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.1rem', textDecoration: 'none', display: 'inline-block' }}>
                            Explore Courses
                        </a>
                    </div>

                    <div className="hero-stats">
                        <div className="stat-item">
                            <h4>100+</h4>
                            <p>Premium Courses</p>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <h4>50k+</h4>
                            <p>Active Students</p>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <h4>4.9/5</h4>
                            <p>Average Rating</p>
                        </div>
                    </div>
                </div>

                <div className="hero-visual animate-fade-in" style={{ animationDelay: '0.2s' }}>
                    {/* Abstract education visual setup using glassmorphism */}
                    <div className="visual-card main-card glass-panel">
                        <div className="card-header">
                            <div className="code-dots">
                                <span></span><span></span><span></span>
                            </div>
                        </div>
                        <div className="card-body placeholder-lines">
                            <div className="line l-1"></div>
                            <div className="line l-2"></div>
                            <div className="line l-3"></div>
                            <div className="line l-4"></div>
                            <div className="line l-5"></div>
                        </div>
                    </div>
                    <div className="visual-card floating-card-1 glass-panel">
                        <div className="icon-circle text-gradient">⚛</div>
                        <div>
                            <h5>React Mastery</h5>
                            <div className="progress-bar"><div className="fill" style={{ width: '75%' }}></div></div>
                        </div>
                    </div>
                    <div className="visual-card floating-card-2 glass-panel">
                        <div className="icon-circle" style={{ color: '#10B981' }}>✓</div>
                        <div>
                            <h5>Certificate Earned</h5>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>UI/UX Design</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
