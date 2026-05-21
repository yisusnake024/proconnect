import { useState, useEffect } from 'react';
import { MapPin, Link as LinkIcon, Calendar, Edit2, Save } from 'lucide-react';

const Perfil = () => {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('Acerca de');
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({});

  useEffect(() => {
    const loadedUser = JSON.parse(localStorage.getItem('user'));
    setUser(loadedUser);
    setEditForm(loadedUser);
  }, []);

  if (!user) return null;

  const handleSave = () => {
    setUser(editForm);
    localStorage.setItem('user', JSON.stringify(editForm));
    setIsEditing(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white pb-20">
      <header className="px-6 py-4 border-b border-gray-200 sticky top-0 bg-white/80 backdrop-blur-md z-10">
        <h2 className="text-xl font-bold text-gray-800">Perfil</h2>
      </header>

      {/* Cover & Avatar */}
      <div className="relative">
        <div className="h-48 w-full bg-gradient-to-r from-brand-300 to-brand-600">
          {user.cover && (
            <img src={user.cover} alt="Cover" className="w-full h-full object-cover mix-blend-overlay opacity-80" />
          )}
        </div>
        <div className="absolute -bottom-16 left-6">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-32 h-32 rounded-full border-4 border-white object-cover shadow-md bg-white"
          />
        </div>
        <div className="absolute right-6 -bottom-14">
          {isEditing ? (
            <button 
              onClick={handleSave}
              className="bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-6 rounded-full shadow-md transition-colors flex items-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>Guardar</span>
            </button>
          ) : (
            <button 
              onClick={() => setIsEditing(true)}
              className="bg-brand-500 hover:bg-brand-600 text-white font-medium py-2 px-6 rounded-full shadow-md transition-colors flex items-center space-x-2"
            >
              <Edit2 className="w-4 h-4" />
              <span>Editar Perfil</span>
            </button>
          )}
        </div>
      </div>

      {/* User Info */}
      <div className="mt-20 px-6">
        {isEditing ? (
          <div className="space-y-3 mb-4 max-w-md">
            <input 
              type="text" 
              value={editForm.name} 
              onChange={(e) => setEditForm({...editForm, name: e.target.value})}
              className="block w-full border border-gray-300 rounded-lg px-3 py-2 text-xl font-bold"
            />
            <input 
              type="text" 
              value={editForm.title} 
              onChange={(e) => setEditForm({...editForm, title: e.target.value})}
              className="block w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-600"
            />
          </div>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
            <p className="text-gray-600 text-lg mb-4">{user.title}</p>
          </>
        )}
        
        <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
          <div className="flex items-center space-x-1">
            <MapPin className="w-4 h-4" />
            {isEditing ? (
              <input type="text" value={editForm.location} onChange={(e) => setEditForm({...editForm, location: e.target.value})} className="border border-gray-300 rounded px-2 py-1 text-xs"/>
            ) : (
              <span>{user.location}</span>
            )}
          </div>
          <div className="flex items-center space-x-1">
            <LinkIcon className="w-4 h-4" />
            <a href={`https://${user.portfolio}`} className="text-brand-500 hover:underline">
              {user.portfolio}
            </a>
          </div>
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>Miembro desde {user.memberSince}</span>
          </div>
        </div>

        <div className="flex space-x-6 text-sm mb-6">
          <p><span className="font-bold text-gray-900">{user.connectionsCount}</span> <span className="text-gray-500">Conexiones</span></p>
          <p><span className="font-bold text-gray-900">{user.followersCount}</span> <span className="text-gray-500">Seguidores</span></p>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 border-b border-gray-200">
        <div className="flex space-x-8">
          {['Acerca de', 'Experiencia', 'Publicaciones'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 font-medium text-sm transition-colors relative ${
                activeTab === tab ? 'text-brand-600' : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-500 rounded-t-full"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {activeTab === 'Acerca de' && (
          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <h3 className="font-bold text-gray-900 text-lg mb-3">Sobre mí</h3>
            {isEditing ? (
              <textarea 
                value={editForm.about}
                onChange={(e) => setEditForm({...editForm, about: e.target.value})}
                className="w-full border border-gray-300 rounded-lg p-3 min-h-[100px]"
              />
            ) : (
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {user.about}
              </p>
            )}
          </div>
        )}
        {activeTab === 'Experiencia' && (
          <div className="text-gray-500 text-center py-10">
            Aún no has añadido tu experiencia laboral.
          </div>
        )}
        {activeTab === 'Publicaciones' && (
          <div className="text-gray-500 text-center py-10">
            Aquí aparecerán tus publicaciones.
          </div>
        )}
      </div>
    </div>
  );
};

export default Perfil;
