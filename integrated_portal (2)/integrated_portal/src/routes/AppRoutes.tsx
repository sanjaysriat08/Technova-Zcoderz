import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { ProtectedRoute } from './ProtectedRoute';
import { LoginPage } from '../modules/login/LoginPage';
import GRMApp from '../GRMApp';
import AdminApp from '../modules/admin/App';

const RootRedirect = () => {
  const { currentUser, userData, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (!currentUser || !userData) return <Navigate to="/login" replace />;
  
  const roleRoutes: Record<string, string> = {
    Admin: '/admin',
    Moderator: '/moderator',
    Staff: '/staff',
    User: '/user'
  };
  return <Navigate to={roleRoutes[userData.role] || '/login'} replace />;
};

export const AppRoutes: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          
          <Route path="/admin/*" element={
            <ProtectedRoute allowedRoles={['Admin']}>
              <AdminApp />
            </ProtectedRoute>
          } />

          <Route path="/moderator/*" element={
            <ProtectedRoute allowedRoles={['Moderator']}>
              <GRMApp forcedRole="moderator" />
            </ProtectedRoute>
          } />

          <Route path="/staff/*" element={
            <ProtectedRoute allowedRoles={['Staff']}>
              <GRMApp forcedRole="staff" />
            </ProtectedRoute>
          } />

          <Route path="/user/*" element={
            <ProtectedRoute allowedRoles={['User']}>
              <GRMApp forcedRole="student" />
            </ProtectedRoute>
          } />

          <Route path="/" element={<RootRedirect />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};
