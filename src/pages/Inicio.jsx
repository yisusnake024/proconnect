import { useState, useEffect } from 'react';
import { Image as ImageIcon, Link as LinkIcon, Heart, MessageCircle, Share2, MoreHorizontal } from 'lucide-react';

const Inicio = () => {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [likedPosts, setLikedPosts] = useState([]);

  const loadData = () => {
    const loadedPosts = JSON.parse(localStorage.getItem('posts')) || [];
    const loadedUser = JSON.parse(localStorage.getItem('user'));
    const loadedLikes = JSON.parse(localStorage.getItem('likedPosts')) || [];
    setPosts(loadedPosts);
    setCurrentUser(loadedUser);
    setLikedPosts(loadedLikes);
  };

  useEffect(() => {
    loadData();
    window.addEventListener('post-created', loadData);
    return () => window.removeEventListener('post-created', loadData);
  }, []);

  const handlePostSubmit = () => {
    if (!newPost.trim()) return;

    const post = {
      id: Date.now(),
      user: {
        name: currentUser.name,
        title: currentUser.title,
        avatar: currentUser.avatar,
      },
      time: 'Justo ahora',
      content: newPost,
      likes: 0,
      comments: 0,
      shares: 0,
    };

    const updatedPosts = [post, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem('posts', JSON.stringify(updatedPosts));
    setNewPost('');
  };

  const handleLike = (id) => {
    let updatedLikes;
    const isLiked = likedPosts.includes(id);

    if (isLiked) {
      updatedLikes = likedPosts.filter(postId => postId !== id);
    } else {
      updatedLikes = [...likedPosts, id];
    }
    
    setLikedPosts(updatedLikes);
    localStorage.setItem('likedPosts', JSON.stringify(updatedLikes));

    // Update post like count visually
    const updatedPosts = posts.map(post => {
      if (post.id === id) {
        return { ...post, likes: isLiked ? post.likes - 1 : post.likes + 1 };
      }
      return post;
    });
    setPosts(updatedPosts);
    localStorage.setItem('posts', JSON.stringify(updatedPosts));
  };

  const handleAction = (action) => {
    alert(`Funcionalidad de "${action}" activada en el prototipo.`);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-6 py-4 border-b border-gray-200 sticky top-0 bg-white/80 backdrop-blur-md z-10">
        <h2 className="text-xl font-bold text-gray-800">Inicio</h2>
      </header>

      {/* Create Post */}
      <div className="p-6 border-b border-gray-200">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <div className="flex space-x-4 mb-4">
            <img
              src={currentUser?.avatar}
              alt="Avatar"
              className="w-10 h-10 rounded-full object-cover"
            />
            <textarea
              className="w-full bg-gray-50 rounded-xl p-3 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500/50 resize-none min-h-[80px]"
              placeholder="¿Qué estás pensando?"
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
            ></textarea>
          </div>
          <div className="flex justify-between items-center pl-14">
            <div className="flex space-x-2 text-gray-500">
              <button onClick={() => handleAction('Añadir Imagen')} className="p-2 hover:bg-brand-50 hover:text-brand-600 rounded-lg transition-colors">
                <ImageIcon className="w-5 h-5" />
              </button>
              <button onClick={() => handleAction('Añadir Enlace')} className="p-2 hover:bg-brand-50 hover:text-brand-600 rounded-lg transition-colors">
                <LinkIcon className="w-5 h-5" />
              </button>
            </div>
            <button
              onClick={handlePostSubmit}
              disabled={!newPost.trim()}
              className="bg-brand-500 hover:bg-brand-600 disabled:bg-brand-300 text-white font-medium py-2 px-6 rounded-full transition-colors"
            >
              Publicar
            </button>
          </div>
        </div>
      </div>

      {/* Feed */}
      <div className="flex-1 pb-20">
        {posts.map((post) => {
          const isLiked = likedPosts.includes(post.id);
          return (
            <div key={post.id} className="p-6 border-b border-gray-100 bg-white">
              <div className="flex justify-between items-start mb-4">
                <div className="flex space-x-3">
                  <img
                    src={post.user.avatar}
                    alt={post.user.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-brand-50"
                  />
                  <div>
                    <h3 className="font-bold text-gray-800">{post.user.name}</h3>
                    <p className="text-xs text-gray-500">{post.user.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{post.time}</p>
                  </div>
                </div>
                <button onClick={() => handleAction('Opciones de publicación')} className="text-gray-400 hover:text-gray-600">
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-4 text-gray-800 whitespace-pre-wrap">
                {post.content}
              </div>

              {post.image && (
                <img
                  src={post.image}
                  alt="Post content"
                  className="w-full rounded-2xl mb-4 object-cover max-h-96"
                />
              )}

              <div className="flex items-center text-xs text-gray-500 mb-4 px-2 space-x-4">
                <span>{post.likes} me gusta</span>
                <span>{post.comments} comentarios</span>
                <span>{post.shares} compartidos</span>
              </div>

              <div className="flex justify-between border-t border-gray-100 pt-2">
                <button 
                  onClick={() => handleLike(post.id)}
                  className={`flex-1 flex justify-center items-center space-x-2 py-2 rounded-lg transition-colors ${
                    isLiked ? 'text-brand-600 bg-brand-50' : 'text-gray-500 hover:bg-gray-50 hover:text-brand-600'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                  <span className="font-medium">Me gusta</span>
                </button>
                <button onClick={() => handleAction('Comentar')} className="flex-1 flex justify-center items-center space-x-2 py-2 text-gray-500 hover:bg-gray-50 hover:text-brand-600 rounded-lg transition-colors">
                  <MessageCircle className="w-5 h-5" />
                  <span className="font-medium">Comentar</span>
                </button>
                <button onClick={() => handleAction('Compartir')} className="flex-1 flex justify-center items-center space-x-2 py-2 text-gray-500 hover:bg-gray-50 hover:text-brand-600 rounded-lg transition-colors">
                  <Share2 className="w-5 h-5" />
                  <span className="font-medium">Compartir</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Inicio;
