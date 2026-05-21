import { useState, useEffect } from 'react';
import { User, Bell, Shield } from 'lucide-react';

const ToggleSwitch = ({ id, label, description, isChecked, onChange }) => {
  return (
    <div className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0">
      <div>
        <h4 className="font-bold text-gray-800 text-sm">{label}</h4>
        <p className="text-xs text-gray-500 mt-0.5">{description}</p>
      </div>
      <button 
        onClick={() => onChange(id, !isChecked)}
        className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
          isChecked ? 'bg-brand-500' : 'bg-gray-200'
        }`}
      >
        <span 
          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
            isChecked ? 'translate-x-5' : 'translate-x-0'
          }`} 
        />
      </button>
    </div>
  );
};

const SettingsItem = ({ label, description, actionText = 'Editar' }) => (
  <div className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0">
    <div>
      <h4 className="font-bold text-gray-800 text-sm">{label}</h4>
      <p className="text-xs text-gray-500 mt-0.5">{description}</p>
    </div>
    <button 
      onClick={() => alert(`Abriendo panel para: ${label}`)}
      className="text-sm text-brand-600 font-medium hover:text-brand-700 transition-colors"
    >
      {actionText}
    </button>
  </div>
);

const defaultSettings = {
  emailNotif: true,
  pushNotif: true,
  newConnections: true,
  messagesNotif: true,
  jobAlerts: false
};

const Configuracion = () => {
  const [settings, setSettings] = useState(defaultSettings);

  useEffect(() => {
    const loadedSettings = JSON.parse(localStorage.getItem('userSettings')) || defaultSettings;
    setSettings(loadedSettings);
  }, []);

  const handleToggle = (id, value) => {
    const updated = { ...settings, [id]: value };
    setSettings(updated);
    localStorage.setItem('userSettings', JSON.stringify(updated));
  };

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-6 py-4 border-b border-gray-200 sticky top-0 bg-white/80 backdrop-blur-md z-10">
        <h2 className="text-xl font-bold text-gray-800">Configuración</h2>
      </header>

      <div className="flex-1 p-6 space-y-8">
        {/* Cuenta */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <div className="flex items-center space-x-2 mb-4 text-gray-800">
            <User className="w-5 h-5 text-brand-500" />
            <h3 className="font-bold text-lg">Cuenta</h3>
          </div>
          <div className="pl-7">
            <SettingsItem 
              label="Información personal" 
              description="Actualiza tu nombre, email y foto de perfil"
            />
            <SettingsItem 
              label="Privacidad de la cuenta" 
              description="Gestiona quién puede ver tu perfil"
            />
            <SettingsItem 
              label="Cambiar contraseña" 
              description="Actualiza tu contraseña regularmente"
            />
          </div>
        </div>

        {/* Notificaciones */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <div className="flex items-center space-x-2 mb-4 text-gray-800">
            <Bell className="w-5 h-5 text-brand-500" />
            <h3 className="font-bold text-lg">Notificaciones</h3>
          </div>
          <div className="pl-7">
            <ToggleSwitch 
              id="emailNotif"
              label="Notificaciones por email" 
              description="Recibe actualizaciones en tu correo"
              isChecked={settings.emailNotif}
              onChange={handleToggle}
            />
            <ToggleSwitch 
              id="pushNotif"
              label="Notificaciones push" 
              description="Recibe alertas en tiempo real"
              isChecked={settings.pushNotif}
              onChange={handleToggle}
            />
            <ToggleSwitch 
              id="newConnections"
              label="Nuevas conexiones" 
              description="Notificar cuando alguien te quiera conectar"
              isChecked={settings.newConnections}
              onChange={handleToggle}
            />
            <ToggleSwitch 
              id="messagesNotif"
              label="Mensajes" 
              description="Notificar cuando recibas mensajes"
              isChecked={settings.messagesNotif}
              onChange={handleToggle}
            />
            <ToggleSwitch 
              id="jobAlerts"
              label="Ofertas de empleo" 
              description="Recibe alertas de nuevas ofertas"
              isChecked={settings.jobAlerts}
              onChange={handleToggle}
            />
          </div>
        </div>

        {/* Privacidad y seguridad */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <div className="flex items-center space-x-2 mb-4 text-gray-800">
            <Shield className="w-5 h-5 text-brand-500" />
            <h3 className="font-bold text-lg">Privacidad y seguridad</h3>
          </div>
          <div className="pl-7">
            <SettingsItem 
              label="Autenticación de dos factores" 
              description="Agrega una capa extra de seguridad"
            />
            <SettingsItem 
              label="Dispositivos conectados" 
              description="Ver y gestionar tus sesiones activas"
            />
            <SettingsItem 
              label="Bloquear usuarios" 
              description="Gestiona tu lista de bloqueados"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Configuracion;
