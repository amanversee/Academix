import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <a href="#" className="nav-logo" style={{ display: 'inline-flex', marginBottom: '1rem' }}>
                            <div className="logo-icon">A</div>
                            <span>Acade<span className="text-gradient">mix</span></span>
                        </a>
                        <p className="footer-desc">
                            Your ultimate learning & skill development platform. Master new skills, achieve your career goals, and build a brighter future today.
                        </p>
                    </div>

                    <div className="footer-links-group">
                        <h4 className="footer-title">Platform</h4>
                        <div className="footer-links">
                            <a href="#" className="footer-link">Browse Courses</a>
                            <a href="#" className="footer-link">Career Paths</a>
                            <a href="#" className="footer-link">Certifications</a>
                            <a href="#" className="footer-link">Pricing Plans</a>
                        </div>
                    </div>

                    <div className="footer-links-group">
                        <h4 className="footer-title">Company</h4>
                        <div className="footer-links">
                            <a href="#about" className="footer-link">About Us</a>
                            <a href="#" className="footer-link">Careers</a>
                            <a href="#" className="footer-link">Blog</a>
                            <a href="#" className="footer-link">Contact</a>
                        </div>
                    </div>

                    <div className="footer-links-group">
                        <h4 className="footer-title">Resources</h4>
                        <div className="footer-links">
                            <a href="#" className="footer-link">Help Center</a>
                            <a href="#" className="footer-link">Student Success</a>
                            <a href="#" className="footer-link">Terms of Service</a>
                            <a href="#" className="footer-link">Privacy Policy</a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Academix. All rights reserved.</p>
                    <div className="social-links">
                        <a href="#" className="social-icon" aria-label="Twitter">
                            <span>TW</span>
                        </a>
                        <a href="#" className="social-icon" aria-label="LinkedIn">
                            <span>LI</span>
                        </a>
                        <a href="#" className="social-icon" aria-label="YouTube">
                            <span>YT</span>
                        </a>
                        <a href="#" className="social-icon" aria-label="Instagram">
                            <span>IG</span>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
