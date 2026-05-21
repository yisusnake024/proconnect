import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Inicio from './pages/Inicio';
import Perfil from './pages/Perfil';
import Empleos from './pages/Empleos';
import Mensajes from './pages/Mensajes';
import Notificaciones from './pages/Notificaciones';
import Configuracion from './pages/Configuracion';
import Auth from './pages/Auth';
import { initializeData } from './data/mockData';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user exists to determine authentication status
    const checkAuth = () => {
      const user = localStorage.getItem('user');
      setIsAuthenticated(!!user);
    };
    
    checkAuth();
    
    // Listen for custom logout event
    window.addEventListener('auth-change', checkAuth);
    return () => window.removeEventListener('auth-change', checkAuth);
  }, []);

  const handleLogin = () => {
    initializeData(); // Ensure mock data exists
    setIsAuthenticated(true);
  };

  if (!isAuthenticated) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Inicio />} />
          <Route path="perfil" element={<Perfil />} />
          <Route path="empleos" element={<Empleos />} />
          <Route path="mensajes" element={<Mensajes />} />
          <Route path="notificaciones" element={<Notificaciones />} />
          <Route path="configuracion" element={<Configuracion />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
