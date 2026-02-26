import React from 'react';
import './DashboardPreview.css';

const DashboardPreview = () => {
    return (
        <section id="dashboard" className="section dashboard-section">
            <div className="dashboard-glow"></div>
            <div className="container">
                <div className="section-header text-center">
                    <h2 className="section-title">Your <span className="text-gradient">Personalized</span> Hub</h2>
                    <p className="section-subtitle">
                        Track your progress, manage your certifications, and see your learning statistics in one place.
                    </p>
                </div>

                <div className="dashboard-mockup glass-panel animate-fade-in" style={{ animationDelay: '0.2s' }}>
                    {/* Dashboard Header Mockup */}
                    <div className="db-header">
                        <div className="db-user">
                            <div className="db-avatar"></div>
                            <div>
                                <div style={{ fontWeight: 600 }}>Welcome back, Alex</div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>Student Player</div>
                            </div>
                        </div>
                        <div className="db-actions">
                            <div className="db-btn"></div>
                            <div className="db-btn db-btn-primary"></div>
                        </div>
                    </div>

                    <div className="db-body">
                        {/* Sidebar Mockup */}
                        <div className="db-sidebar">
                            <div className="db-nav-item active"></div>
                            <div className="db-nav-item"></div>
                            <div className="db-nav-item"></div>
                            <div className="db-nav-item" style={{ marginTop: 'auto' }}></div>
                        </div>

                        {/* Main Content Mockup */}
                        <div className="db-content">
                            {/* Stats row */}
                            <div className="db-stats-row">
                                <div className="db-stat-card wrapper-card">
                                    <div className="db-icon bg-blue"></div>
                                    <div className="db-stat-info">
                                        <span className="db-stat-val">12</span>
                                        <span className="db-stat-lbl">Courses Completed</span>
                                    </div>
                                </div>
                                <div className="db-stat-card wrapper-card">
                                    <div className="db-icon bg-purple"></div>
                                    <div className="db-stat-info">
                                        <span className="db-stat-val">48h</span>
                                        <span className="db-stat-lbl">Learning Hours</span>
                                    </div>
                                </div>
                                <div className="db-stat-card wrapper-card">
                                    <div className="db-icon bg-green"></div>
                                    <div className="db-stat-info">
                                        <span className="db-stat-val">5</span>
                                        <span className="db-stat-lbl">Certificates</span>
                                    </div>
                                </div>
                            </div>

                            {/* Charts row */}
                            <div className="db-charts-row">
                                <div className="db-chart-card wrapper-card flex-2">
                                    <div className="db-chart-header">
                                        <div className="db-skeleton-title"></div>
                                        <div className="db-skeleton-pill"></div>
                                    </div>
                                    {/* Mock Bar Chart */}
                                    <div className="db-bar-chart">
                                        <div className="db-bar-col"><div className="db-bar" style={{ height: '40%' }}></div></div>
                                        <div className="db-bar-col"><div className="db-bar" style={{ height: '70%' }}></div></div>
                                        <div className="db-bar-col"><div className="db-bar" style={{ height: '50%' }}></div></div>
                                        <div className="db-bar-col"><div className="db-bar" style={{ height: '90%' }}></div></div>
                                        <div className="db-bar-col"><div className="db-bar" style={{ height: '60%' }}></div></div>
                                        <div className="db-bar-col"><div className="db-bar db-bar-active" style={{ height: '80%' }}></div></div>
                                        <div className="db-bar-col"><div className="db-bar" style={{ height: '30%' }}></div></div>
                                    </div>
                                </div>

                                <div className="db-chart-card wrapper-card flex-1">
                                    <div className="db-chart-header">
                                        <div className="db-skeleton-title"></div>
                                    </div>
                                    <div className="db-pie-chart">
                                        <div className="db-pie-center"></div>
                                    </div>
                                    <div className="db-pie-legend">
                                        <div className="db-legend-item"><span className="dot dot-1"></span></div>
                                        <div className="db-legend-item"><span className="dot dot-2"></span></div>
                                        <div className="db-legend-item"><span className="dot dot-3"></span></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DashboardPreview;
