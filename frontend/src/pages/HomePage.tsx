import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShoppingCart, 
  Users, 
  BarChart3, 
  Shield, 
  Zap, 
  Globe,
  ArrowRight,
  CheckCircle,
  Star,
  Github,
  Twitter,
  Linkedin
} from 'lucide-react';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navegación */}
      <nav className="navbar fixed top-0 w-full z-50">
        <div className="container-responsive">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gradient">NeonSaaS</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link to="/login" className="btn-outline">
                Iniciar Sesión
              </Link>
              <Link to="/register" className="btn-primary">
                Registrarse
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Sistema de Compras
            <br />
            <span className="text-gradient">Multi-tenant</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto animate-slide-up">
            Gestiona tus compras, proveedores y finanzas con nuestra plataforma moderna 
            desarrollada con React, Node.js y PostgreSQL en Neon.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-bounce-in">
            <Link to="/register" className="btn-primary text-lg px-8 py-3">
              Empezar Gratis
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link to="/login" className="btn-outline text-lg px-8 py-3 bg-white/10 border-white text-white hover:bg-white/20">
              Demo (demo@test.com)
            </Link>
          </div>
        </div>
      </section>

      {/* Características */}
      <section className="section-padding bg-gray-50">
        <div className="container-responsive">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Características Principales
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Un sistema completo para la gestión moderna de compras y finanzas empresariales.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card-gradient text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                <ShoppingCart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Gestión de Productos</h3>
              <p className="text-gray-600">
                Alta, edición y control de productos con gestión de costos, precios y utilidades automáticas.
              </p>
            </div>
            
            <div className="card-gradient text-center">
              <div className="w-16 h-16 bg-gradient-secondary rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Proveedores</h3>
              <p className="text-gray-600">
                Registro y administración completa de proveedores con información de contacto y historial.
              </p>
            </div>
            
            <div className="card-gradient text-center">
              <div className="w-16 h-16 bg-gradient-success rounded-lg flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Dashboard Financiero</h3>
              <p className="text-gray-600">
                Reportes en tiempo real con gráficos interactivos de ingresos, egresos y utilidades.
              </p>
            </div>
            
            <div className="card-gradient text-center">
              <div className="w-16 h-16 bg-warning-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Multi-tenant Seguro</h3>
              <p className="text-gray-600">
                Aislamiento completo de datos por tenant con autenticación JWT y roles de usuario.
              </p>
            </div>
            
            <div className="card-gradient text-center">
              <div className="w-16 h-16 bg-purple-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Tecnología Moderna</h3>
              <p className="text-gray-600">
                React 18, Node.js, TypeScript, Prisma ORM y PostgreSQL 17 en Neon para máximo rendimiento.
              </p>
            </div>
            
            <div className="card-gradient text-center">
              <div className="w-16 h-16 bg-indigo-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Docker Ready</h3>
              <p className="text-gray-600">
                Contenedores Docker para desarrollo y producción, fácil despliegue y escalabilidad.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tecnologías */}
      <section className="section-padding">
        <div className="container-responsive">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Stack Tecnológico
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Construido con las mejores herramientas y frameworks del mercado.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: 'React 18', desc: 'Frontend moderno' },
              { name: 'Node.js', desc: 'Backend escalable' },
              { name: 'TypeScript', desc: 'Tipado estático' },
              { name: 'Prisma ORM', desc: 'Base de datos' },
              { name: 'PostgreSQL 17', desc: 'En Neon Cloud' },
              { name: 'Tailwind CSS', desc: 'Estilos modernos' },
              { name: 'Docker', desc: 'Contenedores' },
              { name: 'JWT Auth', desc: 'Autenticación' },
            ].map((tech, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Star className="w-8 h-8 text-gray-600" />
                </div>
                <h4 className="font-semibold text-gray-900">{tech.name}</h4>
                <p className="text-sm text-gray-600">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Funcionalidades */}
      <section className="section-padding bg-gray-50">
        <div className="container-responsive">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Todo lo que necesitas para gestionar tu negocio
              </h2>
              <div className="space-y-4">
                {[
                  'Alta y gestión de productos con control de utilidades',
                  'Registro completo de proveedores y contactos',
                  'Sistema de órdenes de compra automatizado',
                  'Dashboard financiero con gráficos en tiempo real',
                  'Transacciones de ingresos y egresos',
                  'Reportes de ventas y análisis de productos',
                  'Autenticación segura con roles de usuario',
                  'Arquitectura multi-tenant con datos aislados'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-success-500 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="card-gradient">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                ¿Listo para empezar?
              </h3>
              <p className="text-gray-600 mb-6">
                Regístrate ahora y comienza a gestionar tu negocio con nuestro sistema completo.
              </p>
              <div className="space-y-3">
                <Link to="/register" className="btn-primary w-full justify-center">
                  Crear Cuenta Gratis
                </Link>
                <Link to="/login" className="btn-outline w-full justify-center">
                  Probar Demo
                </Link>
              </div>
              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Usuario demo:</strong> demo@test.com<br />
                  <strong>Contraseña:</strong> demo2025
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white section-padding">
        <div className="container-responsive">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">NeonSaaS</span>
              </div>
              <p className="text-gray-400">
                Sistema moderno de gestión de compras multi-tenant.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Producto</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Características</a></li>
                <li><a href="#" className="hover:text-white">Precios</a></li>
                <li><a href="#" className="hover:text-white">API</a></li>
                <li><a href="#" className="hover:text-white">Documentación</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Acerca de</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Contacto</a></li>
                <li><a href="#" className="hover:text-white">Soporte</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Síguenos</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white">
                  <Twitter className="w-6 h-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <Github className="w-6 h-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <Linkedin className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2025 NeonSaaS. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
