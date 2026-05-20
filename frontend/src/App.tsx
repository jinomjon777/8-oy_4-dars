import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { authApi } from './api/auth.api';
import { useAuthStore } from './store/auth.store';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ProtectedRoute from './components/common/ProtectedRoute';

import HomePage from './pages/home/HomePage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ProfilePage from './pages/auth/ProfilePage';
import MastersPage from './pages/masters/MastersPage';
import MasterDetailPage from './pages/masters/MasterDetailPage';
import MasterDashboardPage from './pages/masters/MasterDashboardPage';
import OrdersPage from './pages/orders/OrdersPage';
import { UserRole } from './types';

export default function App() {
  const { token, setAuth, logout } = useAuthStore();

  useEffect(() => {
    if (!token) return;
    authApi.getProfile()
      .then(res => {
        const { user } = res.data;
        setAuth(user, token);
      })
      .catch(() => logout());
  }, []);

  return (
    <BrowserRouter>
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: '#0f0f23',
        color: '#fff',
        fontFamily: "'Segoe UI', system-ui, sans-serif",
      }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/masters" element={<MastersPage />} />
            <Route path="/masters/:id" element={<MasterDetailPage />} />
            <Route path="/profile" element={
              <ProtectedRoute><ProfilePage /></ProtectedRoute>
            } />
            <Route path="/orders" element={
              <ProtectedRoute><OrdersPage /></ProtectedRoute>
            } />
            <Route path="/master/dashboard" element={
              <ProtectedRoute role={UserRole.MASTER}><MasterDashboardPage /></ProtectedRoute>
            } />
            <Route path="*" element={
              <div style={{ textAlign: 'center', padding: '80px 24px' }}>
                <p style={{ fontSize: 80, margin: '0 0 16px' }}>404</p>
                <p style={{ color: '#888', fontSize: 18 }}>Sahifa topilmadi</p>
              </div>
            } />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
