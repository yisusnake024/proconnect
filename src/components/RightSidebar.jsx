import { useState } from 'react';
import { trendingTopics, suggestedConnections } from '../data/mockData';
import { TrendingUp, Users, Check } from 'lucide-react';

const RightSidebar = () => {
  const [connections, setConnections] = useState(suggestedConnections.map(c => ({ ...c, status: 'none' })));

  const handleConnect = (id) => {
    setConnections(connections.map(c => 
      c.id === id ? { ...c, status: c.status === 'none' ? 'pending' : 'none' } : c
    ));
  };

  return (
    <div className="w-80 h-screen sticky top-0 p-6 overflow-y-auto hidden lg:block">
      {/* Tendencias */}
      <div className="bg-white rounded-2xl p-5 mb-6 shadow-sm border border-gray-100">
        <div className="flex items-center space-x-2 mb-4">
          <TrendingUp className="w-5 h-5 text-brand-500" />
          <h2 className="font-bold text-gray-800 text-lg">Tendencias</h2>
        </div>
        <div className="space-y-4">
          {trendingTopics.map((topic) => (
            <div key={topic.id} className="cursor-pointer group">
              <p className="font-semibold text-brand-600 group-hover:underline">
                {topic.tag}
              </p>
              <p className="text-xs text-gray-500">{topic.count} publicaciones</p>
            </div>
          ))}
        </div>
      </div>

      {/* Conexiones Sugeridas */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <div className="flex items-center space-x-2 mb-4">
          <Users className="w-5 h-5 text-brand-500" />
          <h2 className="font-bold text-gray-800 text-lg">Conexiones Sugeridas</h2>
        </div>
        <div className="space-y-4">
          {connections.map((user) => (
            <div key={user.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-10 h-10 rounded-full object-cover border-2 border-brand-50"
                />
                <div>
                  <h3 className="text-sm font-bold text-gray-800">{user.name}</h3>
                  <p className="text-xs text-gray-500 truncate w-24">{user.title}</p>
                </div>
              </div>
              <button 
                onClick={() => handleConnect(user.id)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors flex items-center space-x-1 ${
                  user.status === 'pending' 
                    ? 'bg-gray-100 text-gray-600' 
                    : 'bg-brand-50 hover:bg-brand-500 hover:text-white text-brand-600'
                }`}
              >
                {user.status === 'pending' ? (
                  <>
                    <Check className="w-3 h-3" />
                    <span>Pendiente</span>
                  </>
                ) : (
                  <span>Conectar</span>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RightSidebar;
