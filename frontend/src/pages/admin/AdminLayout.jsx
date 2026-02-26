import React, { useContext } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import './Admin.css';

const AdminLayout = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="admin-layout">
            {/* Sidebar */}
            <aside className="admin-sidebar glass-panel">
                <div className="admin-brand">
                    <div className="logo-icon">A</div>
                    <span>Acade<span className="text-gradient">mix</span></span>
                </div>

                <div className="admin-user">
                    <div className="admin-avatar">{user?.name?.charAt(0) || 'A'}</div>
                    <div className="admin-info">
                        <p className="admin-name">{user?.name}</p>
                        <p className="admin-role">{user?.role}</p>
                    </div>
                </div>

                <nav className="admin-nav">
                    <NavLink to="/admin" end className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}>
                        Dashboard
                    </NavLink>
                    <NavLink to="/admin/courses" className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}>
                        Manage Courses
                    </NavLink>
                    <NavLink to="/admin/chapters" className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}>
                        Manage Chapters
                    </NavLink>
                    <NavLink to="/admin/content" className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}>
                        Upload Content
                    </NavLink>
                </nav>

                <button className="admin-logout-btn" onClick={handleLogout}>
                    Log Out
                </button>
            </aside>

            {/* Main Content Area */}
            <main className="admin-main">
                <header className="admin-header glass-panel">
                    <h2>Admin <span className="text-gradient">Portal</span></h2>
                    <a href="/" className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>View Site</a>
                </header>

                <div className="admin-content-wrapper">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;
