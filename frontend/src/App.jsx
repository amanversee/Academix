import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/layout/ProtectedRoute';

// Layout & Public Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Features from './components/sections/Features';
import CoursePreview from './components/sections/CoursePreview';
import DashboardPreview from './components/sections/DashboardPreview';
import LearningCategories from './components/sections/LearningCategories';
import Testimonials from './components/sections/Testimonials';

// Auth Pages
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';

// Admin Pages
import AdminLayout from './pages/admin/AdminLayout';
import CourseManager from './pages/admin/CourseManager';
import ChapterManager from './pages/admin/ChapterManager';
import ContentUploader from './pages/admin/ContentUploader';

const LandingPage = () => (
  <>
    <Navbar />
    <main>
      <Hero />
      <Features />
      <CoursePreview />
      <DashboardPreview />
      <LearningCategories />
      <Testimonials />
    </main>
    <Footer />
  </>
);

const LearnerDashboard = () => (
  <>
    <Navbar />
    <div style={{ minHeight: '100vh', paddingTop: '80px' }}>
      <DashboardPreview />
    </div>
    <Footer />
  </>
);

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="app-container">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Protected Routes - General (Learners) */}
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<LearnerDashboard />} />
            </Route>

            {/* Protected Routes - Admin Only */}
            <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={
                  <div className="admin-card glass-panel text-center">
                    <h3 style={{ fontSize: '2rem' }}>Welcome to Admin Control</h3>
                    <p className="text-secondary">Select an option from the sidebar to manage platform content.</p>
                  </div>
                } />
                <Route path="courses" element={<CourseManager />} />
                <Route path="chapters" element={<ChapterManager />} />
                <Route path="content" element={<ContentUploader />} />
              </Route>
            </Route>

          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
