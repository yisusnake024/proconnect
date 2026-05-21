import { useState } from 'react';
import { Heart, MessageCircle, UserPlus, Briefcase, Check } from 'lucide-react';

const initialNotifications = [
  {
    id: 1,
    user: { name: 'María González', avatar: 'https://i.pravatar.cc/150?u=maria' },
    type: 'like',
    content: 'le dio me gusta a tu publicación',
    snippet: '"Muy emocionado de anunciar que..."',
    time: 'Hace 5 minutos',
    read: false,
    icon: Heart,
    iconColor: 'text-pink-500',
    iconBg: 'bg-pink-100'
  },
  {
    id: 2,
    user: { name: 'Carlos Ruiz', avatar: 'https://i.pravatar.cc/150?u=carlos' },
    type: 'comment',
    content: 'comentó tu publicación',
    snippet: '"Excelente perspectiva sobre el tema!"',
    time: 'Hace 15 minutos',
    read: false,
    icon: MessageCircle,
    iconColor: 'text-blue-500',
    iconBg: 'bg-blue-100'
  },
  {
    id: 3,
    user: { name: 'Ana Martínez', avatar: 'https://i.pravatar.cc/150?u=ana' },
    type: 'connection_accepted',
    content: 'aceptó tu solicitud de conexión',
    time: 'Hace 1 hora',
    read: false,
    icon: UserPlus,
    iconColor: 'text-green-500',
    iconBg: 'bg-green-100'
  },
  {
    id: 4,
    user: { name: 'TechCorp', avatar: 'https://i.pravatar.cc/150?u=techcorp' },
    type: 'job',
    content: 'publicó una nueva oferta que podría interesarte',
    snippet: 'Senior Frontend Developer',
    time: 'Hace 2 horas',
    read: true,
    icon: Briefcase,
    iconColor: 'text-brand-500',
    iconBg: 'bg-brand-100'
  },
  {
    id: 5,
    user: { name: 'Luis Torres', avatar: 'https://i.pravatar.cc/150?u=luis' },
    type: 'like_comment',
    content: 'le dio me gusta a tu comentario',
    time: 'Hace 3 horas',
    read: true,
    icon: Heart,
    iconColor: 'text-pink-500',
    iconBg: 'bg-pink-100'
  },
  {
    id: 6,
    user: { name: 'Elena Rodríguez', avatar: 'https://i.pravatar.cc/150?u=elena' },
    type: 'connection_request',
    content: 'quiere conectar contigo',
    time: 'Hace 5 horas',
    read: true,
    icon: UserPlus,
    iconColor: 'text-brand-500',
    iconBg: 'bg-brand-100',
    hasActions: true
  }
];

const Notificaciones = () => {
  const [notifications, setNotifications] = useState(initialNotifications);

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const handleAction = (id, action) => {
    setNotifications(notifications.filter(n => n.id !== id));
    // In a real app, this would send an API request
  };

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-6 py-4 border-b border-gray-200 sticky top-0 bg-white/80 backdrop-blur-md z-10 flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800">Notificaciones</h2>
        <button 
          onClick={markAllAsRead}
          className="flex items-center space-x-2 text-sm text-brand-600 hover:text-brand-700 font-medium transition-colors"
        >
          <Check className="w-4 h-4" />
          <span>Marcar todas como leídas</span>
        </button>
      </header>

      <div className="flex-1 pb-20">
        {notifications.map((notification) => {
          const Icon = notification.icon;
          return (
            <div 
              key={notification.id} 
              className={`p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors flex items-start space-x-4 ${
                !notification.read ? 'bg-brand-50/30' : 'bg-white'
              }`}
            >
              <div className="relative flex-shrink-0">
                <img 
                  src={notification.user.avatar} 
                  alt={notification.user.name} 
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-white flex items-center justify-center ${notification.iconBg}`}>
                  <Icon className={`w-3.5 h-3.5 ${notification.iconColor}`} />
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-800">
                  <span className="font-bold">{notification.user.name}</span> {notification.content}
                </p>
                {notification.snippet && (
                  <p className="text-sm text-gray-500 mt-0.5 truncate">
                    {notification.snippet}
                  </p>
                )}
                <p className="text-xs text-gray-400 mt-1">{notification.time}</p>
                
                {notification.hasActions && (
                  <div className="flex space-x-3 mt-3">
                    <button 
                      onClick={() => handleAction(notification.id, 'accept')}
                      className="bg-brand-500 hover:bg-brand-600 text-white font-medium py-1.5 px-4 rounded-full text-sm transition-colors"
                    >
                      Aceptar
                    </button>
                    <button 
                      onClick={() => handleAction(notification.id, 'ignore')}
                      className="bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 font-medium py-1.5 px-4 rounded-full text-sm transition-colors"
                    >
                      Ignorar
                    </button>
                  </div>
                )}
              </div>
              
              {!notification.read && (
                <div className="flex-shrink-0 w-2.5 h-2.5 bg-brand-500 rounded-full mt-2"></div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Notificaciones;
