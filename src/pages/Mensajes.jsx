import { useState, useEffect, useRef } from 'react';
import { Search, Phone, Video, MoreVertical, Send } from 'lucide-react';
import { suggestedConnections } from '../data/mockData';

const initialConversations = suggestedConnections.map((user, idx) => ({
  ...user,
  lastMessage: idx === 0 ? '¡Genial! Nos vemos mañana entonces' : 
               idx === 1 ? '¿Tienes tiempo para una llamada?' :
               idx === 2 ? 'Te envío los diseños por email' :
               'Perfecto, gracias!',
  time: idx === 0 ? '10:30' : idx === 1 ? 'Ayer' : idx === 2 ? 'Lun' : 'Dom',
  unread: idx === 0 ? 2 : 0,
  online: idx % 2 === 0
}));

const getInitialChats = () => {
  const saved = localStorage.getItem('chats');
  if (saved) return JSON.parse(saved);

  // Initialize mock chats
  const initial = {
    1: [
      { id: 1, text: '¡Hola! ¿Cómo estás?', sender: 'them', time: '10:15' },
      { id: 2, text: 'Muy bien, gracias! ¿Y tú?', sender: 'me', time: '10:16' },
      { id: 3, text: 'Excelente! Quería comentarte sobre el proyecto nuevo.', sender: 'them', time: '10:18' },
      { id: 4, text: 'Claro, cuéntame.', sender: 'me', time: '10:19' },
      { id: 5, text: '¿Podemos reunirnos mañana para discutir los detalles?', sender: 'them', time: '10:25' },
      { id: 6, text: '¡Genial! Nos vemos mañana entonces.', sender: 'me', time: '10:30' },
    ],
    2: [
      { id: 1, text: 'Hola, ¿Tienes tiempo para una llamada?', sender: 'them', time: 'Ayer' }
    ],
    3: [
      { id: 1, text: 'Te envío los diseños por email', sender: 'them', time: 'Lun' }
    ],
    4: [
      { id: 1, text: 'Perfecto, gracias!', sender: 'them', time: 'Dom' }
    ]
  };
  localStorage.setItem('chats', JSON.stringify(initial));
  return initial;
};

const Mensajes = () => {
  const [conversations, setConversations] = useState(initialConversations);
  const [activeChat, setActiveChat] = useState(initialConversations[0]);
  const [newMessage, setNewMessage] = useState('');
  const [chats, setChats] = useState(getInitialChats());
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeChat, chats]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMsg = {
      id: Date.now(),
      text: newMessage,
      sender: 'me',
      time: timeString
    };

    const updatedChats = {
      ...chats,
      [activeChat.id]: [...(chats[activeChat.id] || []), newMsg]
    };

    setChats(updatedChats);
    localStorage.setItem('chats', JSON.stringify(updatedChats));

    // Update conversation last message
    const updatedConversations = conversations.map(c => 
      c.id === activeChat.id ? { ...c, lastMessage: newMsg.text, time: timeString, unread: 0 } : c
    );
    setConversations(updatedConversations);
    
    setNewMessage('');
  };

  const handleChatSelect = (chat) => {
    setActiveChat(chat);
    // Mark as read
    const updatedConversations = conversations.map(c => 
      c.id === chat.id ? { ...c, unread: 0 } : c
    );
    setConversations(updatedConversations);
  };

  const activeMessages = chats[activeChat.id] || [];

  return (
    <div className="flex h-[calc(100vh-2px)] bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden m-2">
      {/* Conversations List */}
      <div className="w-1/3 border-r border-gray-200 flex flex-col h-full bg-white">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Mensajes</h2>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-full bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
              placeholder="Buscar conversaciones..."
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {conversations.map((chat) => (
            <div
              key={chat.id}
              onClick={() => handleChatSelect(chat)}
              className={`flex items-start space-x-3 p-4 cursor-pointer transition-colors border-l-4 ${
                activeChat.id === chat.id
                  ? 'bg-brand-50 border-brand-500'
                  : 'border-transparent hover:bg-gray-50'
              }`}
            >
              <div className="relative">
                <img src={chat.avatar} alt={chat.name} className="w-12 h-12 rounded-full object-cover" />
                {chat.online && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className={`text-sm font-bold truncate ${activeChat.id === chat.id ? 'text-gray-900' : 'text-gray-800'}`}>
                    {chat.name}
                  </h3>
                  <span className="text-xs text-gray-500 whitespace-nowrap ml-2">{chat.time}</span>
                </div>
                <p className="text-xs text-gray-500 truncate mb-1">{chat.title}</p>
                <div className="flex justify-between items-center">
                  <p className={`text-sm truncate ${chat.unread > 0 ? 'font-semibold text-gray-900' : 'text-gray-500'}`}>
                    {chat.lastMessage}
                  </p>
                  {chat.unread > 0 && (
                    <span className="bg-brand-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center ml-2">
                      {chat.unread}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      <div className="w-2/3 flex flex-col h-full bg-gray-50/30">
        {/* Chat Header */}
        <div className="p-4 border-b border-gray-200 bg-white flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <img src={activeChat.avatar} alt={activeChat.name} className="w-10 h-10 rounded-full object-cover" />
              {activeChat.online && (
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></div>
              )}
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm">{activeChat.name}</h3>
              <p className="text-xs text-brand-600 font-medium">{activeChat.title}</p>
            </div>
          </div>
          <div className="flex space-x-3 text-gray-400">
            <button onClick={() => alert(`Llamando a ${activeChat.name}...`)} className="p-2 hover:bg-gray-100 hover:text-gray-600 rounded-full transition-colors">
              <Phone className="w-5 h-5" />
            </button>
            <button onClick={() => alert(`Iniciando videollamada con ${activeChat.name}...`)} className="p-2 hover:bg-gray-100 hover:text-gray-600 rounded-full transition-colors">
              <Video className="w-5 h-5" />
            </button>
            <button onClick={() => alert('Opciones del chat')} className="p-2 hover:bg-gray-100 hover:text-gray-600 rounded-full transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {activeMessages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[70%] rounded-2xl px-4 py-3 shadow-sm ${
                msg.sender === 'me' 
                  ? 'bg-brand-500 text-white rounded-br-sm' 
                  : 'bg-white border border-gray-100 text-gray-800 rounded-bl-sm'
              }`}>
                <p className="text-sm">{msg.text}</p>
                <span className={`text-[10px] mt-1 block text-right ${msg.sender === 'me' ? 'text-brand-100' : 'text-gray-400'}`}>
                  {msg.time}
                </span>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Chat Input */}
        <div className="p-4 bg-white border-t border-gray-200">
          <form onSubmit={handleSendMessage} className="flex items-end space-x-2">
            <div className="flex-1 bg-gray-50 border border-gray-200 rounded-2xl px-4 py-2 focus-within:ring-2 focus-within:ring-brand-500/50 focus-within:border-brand-500 transition-all">
              <textarea
                className="w-full bg-transparent text-sm text-gray-800 placeholder-gray-400 focus:outline-none resize-none min-h-[40px] max-h-32 pt-2"
                placeholder="Escribe un mensaje..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage(e);
                  }
                }}
              />
            </div>
            <button
              type="submit"
              disabled={!newMessage.trim()}
              className="bg-brand-500 hover:bg-brand-600 disabled:bg-brand-300 text-white p-3 rounded-full transition-colors flex-shrink-0"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Mensajes;
