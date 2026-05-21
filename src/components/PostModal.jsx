import { useState, useEffect } from 'react';
import { X, Image as ImageIcon, Paperclip, Smile } from 'lucide-react';

const PostModal = ({ isOpen, onClose }) => {
  const [content, setContent] = useState('');
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    setCurrentUser(user);
  }, []);

  if (!isOpen || !currentUser) return null;

  const handlePost = () => {
    if (!content.trim()) return;

    const posts = JSON.parse(localStorage.getItem('posts')) || [];
    const newPost = {
      id: Date.now(),
      user: {
        name: currentUser.name,
        title: currentUser.title,
        avatar: currentUser.avatar,
      },
      time: 'Justo ahora',
      content: content,
      likes: 0,
      comments: 0,
      shares: 0,
    };

    const updatedPosts = [newPost, ...posts];
    localStorage.setItem('posts', JSON.stringify(updatedPosts));
    
    // Dispatch a custom event to notify Inicio to reload posts
    window.dispatchEvent(new Event('post-created'));
    
    setContent('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-800">Crear publicación</h2>
          <button 
            onClick={onClose}
            className="p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4">
          <div className="flex items-center space-x-3 mb-4">
            <img 
              src={currentUser.avatar} 
              alt={currentUser.name} 
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h3 className="font-bold text-gray-900 text-sm">{currentUser.name}</h3>
              <p className="text-xs text-gray-500">{currentUser.title}</p>
            </div>
          </div>

          <div className="border border-brand-300 rounded-xl p-3 focus-within:ring-2 focus-within:ring-brand-500/50 focus-within:border-brand-500 transition-all bg-white shadow-sm mb-4">
            <textarea
              className="w-full bg-transparent text-gray-800 placeholder-gray-400 focus:outline-none resize-none min-h-[120px] text-lg"
              placeholder="¿Qué quieres compartir?"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              autoFocus
            />
          </div>

          {/* Tools */}
          <div className="flex space-x-4 text-sm text-gray-500 font-medium">
            <button onClick={() => alert('Selector de imágenes')} className="flex items-center space-x-2 hover:text-brand-600 transition-colors">
              <ImageIcon className="w-5 h-5" />
              <span>Imagen</span>
            </button>
            <button onClick={() => alert('Selector de archivos')} className="flex items-center space-x-2 hover:text-brand-600 transition-colors">
              <Paperclip className="w-5 h-5" />
              <span>Adjuntar</span>
            </button>
            <button onClick={() => alert('Selector de emojis')} className="flex items-center space-x-2 hover:text-brand-600 transition-colors">
              <Smile className="w-5 h-5" />
              <span>Emoji</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end space-x-3 p-4 border-t border-gray-100 bg-gray-50/50">
          <button 
            onClick={onClose}
            className="px-5 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl transition-colors shadow-sm"
          >
            Cancelar
          </button>
          <button 
            onClick={handlePost}
            disabled={!content.trim()}
            className="px-5 py-2 text-sm font-medium text-white bg-brand-500 hover:bg-brand-600 disabled:bg-brand-300 rounded-xl transition-colors shadow-sm"
          >
            Publicar
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostModal;
