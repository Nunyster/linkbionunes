import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';

// Componentes
import Navbar from './components/Layout/Navbar';
import Sidebar from './components/Layout/Sidebar';
import LoadingSpinner from './components/UI/LoadingSpinner';

// Páginas
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Dashboard from './pages/Dashboard/Dashboard';
import Pages from './pages/Dashboard/Pages';
import PageEditor from './pages/Dashboard/PageEditor';
import Analytics from './pages/Dashboard/Analytics';
import Settings from './pages/Dashboard/Settings';
import Domains from './pages/Dashboard/Domains';
import PublicPage from './pages/Public/PublicPage';
import AdminDashboard from './pages/Admin/AdminDashboard';
import AdminUsers from './pages/Admin/AdminUsers';
import AdminPlans from './pages/Admin/AdminPlans';
import NotFound from './pages/NotFound';

// Interfaces
interface LayoutProps {
  children: React.ReactNode;
}

// Layout protegido
const ProtectedLayout: React.FC<LayoutProps> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 ml-64 p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

// Layout de administrador
const AdminLayout: React.FC<LayoutProps> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (!user || !user.isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 ml-64 p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

// Layout público
const PublicLayout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen">
      {children}
    </div>
  );
};

// Layout de autenticação
const AuthLayout: React.FC<LayoutProps> = ({ children }) => {
  const { user } = useAuth();

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      {children}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <LanguageProvider>
        <Router>
          <div className="App">
            <Routes>
              {/* Rotas de autenticação */}
              <Route path="/login" element={
                <AuthLayout>
                  <Login />
                </AuthLayout>
              } />
              <Route path="/register" element={
                <AuthLayout>
                  <Register />
                </AuthLayout>
              } />

              {/* Rotas protegidas do dashboard */}
              <Route path="/dashboard" element={
                <ProtectedLayout>
                  <Dashboard />
                </ProtectedLayout>
              } />
              <Route path="/pages" element={
                <ProtectedLayout>
                  <Pages />
                </ProtectedLayout>
              } />
              <Route path="/pages/new" element={
                <ProtectedLayout>
                  <PageEditor />
                </ProtectedLayout>
              } />
              <Route path="/pages/:id/edit" element={
                <ProtectedLayout>
                  <PageEditor />
                </ProtectedLayout>
              } />
              <Route path="/analytics" element={
                <ProtectedLayout>
                  <Analytics />
                </ProtectedLayout>
              } />
              <Route path="/domains" element={
                <ProtectedLayout>
                  <Domains />
                </ProtectedLayout>
              } />
              <Route path="/settings" element={
                <ProtectedLayout>
                  <Settings />
                </ProtectedLayout>
              } />

              {/* Rotas de administrador */}
              <Route path="/admin" element={
                <AdminLayout>
                  <AdminDashboard />
                </AdminLayout>
              } />
              <Route path="/admin/users" element={
                <AdminLayout>
                  <AdminUsers />
                </AdminLayout>
              } />
              <Route path="/admin/plans" element={
                <AdminLayout>
                  <AdminPlans />
                </AdminLayout>
              } />

              {/* Rotas públicas */}
              <Route path="/:username" element={
                <PublicLayout>
                  <PublicPage />
                </PublicLayout>
              } />
              <Route path="/:username/:pageName" element={
                <PublicLayout>
                  <PublicPage />
                </PublicLayout>
              } />

              {/* Redirecionamentos */}
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="*" element={<NotFound />} />
            </Routes>

            {/* Notificações Toast */}
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: '#363636',
                  color: '#fff',
                },
                success: {
                  duration: 3000,
                  iconTheme: {
                    primary: '#4ade80',
                    secondary: '#fff',
                  },
                },
                error: {
                  duration: 5000,
                  iconTheme: {
                    primary: '#ef4444',
                    secondary: '#fff',
                  },
                },
              }}
            />
          </div>
        </Router>
      </LanguageProvider>
    </AuthProvider>
  );
};

export default App;