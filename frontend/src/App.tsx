import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';

// Páginas
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import ProductosPage from './pages/ProductosPage';
import ProveedoresPage from './pages/ProveedoresPage';
import OrdenesPage from './pages/OrdenesPage';
import FinanzasPage from './pages/FinanzasPage';

// Componentes
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                style: {
                  background: '#10b981',
                },
              },
              error: {
                style: {
                  background: '#ef4444',
                },
              },
            }}
          />
          
          <Routes>
            {/* Rutas públicas */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            
            {/* Rutas protegidas */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Layout>
                  <DashboardPage />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/productos" element={
              <ProtectedRoute>
                <Layout>
                  <ProductosPage />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/proveedores" element={
              <ProtectedRoute>
                <Layout>
                  <ProveedoresPage />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/ordenes" element={
              <ProtectedRoute>
                <Layout>
                  <OrdenesPage />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/finanzas" element={
              <ProtectedRoute>
                <Layout>
                  <FinanzasPage />
                </Layout>
              </ProtectedRoute>
            } />
            
            {/* Ruta de fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
