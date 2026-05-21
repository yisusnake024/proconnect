import { NavLink } from 'react-router-dom';
import { Home, User, Briefcase, MessageSquare, Bell, Settings, LogOut } from 'lucide-react';

const Sidebar = ({ onOpenModal }) => {
  const navItems = [
    { name: 'Inicio', path: '/', icon: Home },
    { name: 'Perfil', path: '/perfil', icon: User },
    { name: 'Empleos', path: '/empleos', icon: Briefcase },
    { name: 'Mensajes', path: '/mensajes', icon: MessageSquare },
    { name: 'Notificaciones', path: '/notificaciones', icon: Bell },
    { name: 'Configuración', path: '/configuracion', icon: Settings },
  ];

  const handleLogout = () => {
    localStorage.removeItem('user');
    window.dispatchEvent(new Event('auth-change'));
  };

  return (
    <div className="w-64 flex flex-col h-screen sticky top-0 border-r border-gray-200 bg-white p-4">
      <div className="mb-8 px-4">
        <h1 className="text-2xl font-bold text-brand-600">ProConnect</h1>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
                isActive
                  ? 'bg-brand-500 text-white font-medium shadow-md shadow-brand-500/20'
                  : 'text-gray-600 hover:bg-brand-50 hover:text-brand-600'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto space-y-4">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center justify-center space-x-2 text-red-500 hover:bg-red-50 font-medium py-3 px-4 rounded-xl transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Cerrar sesión</span>
        </button>
        <button 
          onClick={onOpenModal}
          className="w-full bg-brand-500 hover:bg-brand-600 text-white font-medium py-3 px-4 rounded-xl shadow-md shadow-brand-500/20 transition-colors"
        >
          Publicar
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
