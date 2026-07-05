import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { PublicLayout } from './components/layout/PublicLayout';
import { AdminLayout } from './components/layout/AdminLayout';

// Public Pages
import Home from './pages/public/Home';
import About from './pages/public/About';
import Admissions from './pages/public/Admissions';
import Academics from './pages/public/Academics';
import Facilities from './pages/public/Facilities';
import Gallery from './pages/public/Gallery';
import Achievements from './pages/public/Achievements';
import Faculty from './pages/public/Faculty';
import StudentCorner from './pages/public/StudentCorner';
import ParentsCorner from './pages/public/ParentsCorner';
import NewsEvents from './pages/public/NewsEvents';
import Career from './pages/public/Career';
import Contact from './pages/public/Contact';
import NotFound from './pages/public/NotFound';

// Admin Pages
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import ManageHome from './pages/admin/ManageHome';
import ManageGallery from './pages/admin/ManageGallery';
import ManageNews from './pages/admin/ManageNews';
import ManageStaff from './pages/admin/ManageStaff';
import ManageFacilities from './pages/admin/ManageFacilities';

const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, isAdmin, loading } = useAuth();
  
  if (loading) return <div className="min-h-screen flex items-center justify-center bg-gray-50">Loading...</div>;
  if (!user || !isAdmin) return <Navigate to="/admin/login" replace />;
  
  return <>{children}</>;
};

const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, isAdmin, loading } = useAuth();
  
  if (loading) return <div className="min-h-screen flex items-center justify-center bg-gray-50">Loading...</div>;
  if (user && isAdmin) return <Navigate to="/admin/dashboard" replace />;
  
  return <>{children}</>;
};

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="admissions" element={<Admissions />} />
            <Route path="academics" element={<Academics />} />
            <Route path="facilities" element={<Facilities />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="achievements" element={<Achievements />} />
            <Route path="faculty" element={<Faculty />} />
            <Route path="student-corner" element={<StudentCorner />} />
            <Route path="parents-corner" element={<ParentsCorner />} />
            <Route path="news-events" element={<NewsEvents />} />
            <Route path="career" element={<Career />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          {/* Admin Auth Route */}
          <Route 
            path="/admin/login" 
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            } 
          />

          {/* Protected Admin Routes */}
          <Route 
            path="/admin" 
            element={
              <AdminRoute>
                <AdminLayout />
              </AdminRoute>
            }
          >
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="home" element={<ManageHome />} />
            <Route path="gallery" element={<ManageGallery />} />
            <Route path="news" element={<ManageNews />} />
            <Route path="faculty" element={<ManageStaff />} />
            <Route path="facilities" element={<ManageFacilities />} />
            {/* Add more admin routes here as requested */}
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
