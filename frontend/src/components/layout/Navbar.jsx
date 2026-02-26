import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const { user, logout } = useContext(AuthContext);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container nav-container">

                <a href="#" className="nav-logo">
                    <div className="logo-icon">A</div>
                    <span>Acade<span className="text-gradient">mix</span></span>
                </a>

                {/* Desktop Menu */}
                <ul className="nav-links">
                    <li><a href="#courses" className="nav-link">Courses</a></li>
                    <li><a href="#features" className="nav-link">Features</a></li>
                    <li><a href="#testimonials" className="nav-link">Testimonials</a></li>
                    <li><a href="#about" className="nav-link">About</a></li>
                </ul>

                <div className="nav-actions">
                    {user ? (
                        <>
                            <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className="nav-link" style={{ marginRight: '1rem' }}>Dashboard</Link>
                            <button onClick={logout} className="btn-primary">Log Out</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="nav-link" style={{ marginRight: '1rem' }}>Log In</Link>
                            <Link to="/signup" className="btn-primary" style={{ textDecoration: 'none' }}>Get Started</Link>
                        </>
                    )}
                </div>

                {/* Mobile Toggle */}
                <button
                    className="btn-icon"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    {menuOpen ? '✕' : '☰'}
                </button>

                {/* Mobile Menu */}
                {menuOpen && (
                    <div className="mobile-menu animate-fade-in">
                        <ul className="nav-links">
                            <li><a href="#courses" className="nav-link" onClick={() => setMenuOpen(false)}>Courses</a></li>
                            <li><a href="#features" className="nav-link" onClick={() => setMenuOpen(false)}>Features</a></li>
                            <li><a href="#testimonials" className="nav-link" onClick={() => setMenuOpen(false)}>Testimonials</a></li>
                            <li><a href="#about" className="nav-link" onClick={() => setMenuOpen(false)}>About</a></li>
                        </ul>
                        <div className="nav-actions">
                            {user ? (
                                <>
                                    <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className="nav-link" onClick={() => setMenuOpen(false)}>Dashboard</Link>
                                    <button onClick={() => { logout(); setMenuOpen(false); }} className="btn-primary">Log Out</button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" className="nav-link" onClick={() => setMenuOpen(false)}>Log In</Link>
                                    <Link to="/signup" className="btn-primary" onClick={() => setMenuOpen(false)} style={{ textDecoration: 'none' }}>Get Started</Link>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
