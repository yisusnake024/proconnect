export const initialPosts = [
  {
    id: 1,
    user: {
      name: 'Laura Sánchez',
      title: 'CEO en TechStart',
      avatar: 'https://i.pravatar.cc/150?u=laura',
    },
    time: 'Hace 2h',
    content: 'Muy emocionada de anunciar que hemos cerrado nuestra ronda de financiación Serie A! 🚀 Gracias a todos los que creyeron en nuestra visión. El futuro de la tecnología está aquí.',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    likes: 342,
    comments: 45,
    shares: 12
  },
  {
    id: 2,
    user: {
      name: 'Elena Rodríguez',
      title: 'Product Manager en InnovateLab',
      avatar: 'https://i.pravatar.cc/150?u=elena',
    },
    time: 'Hace 5h',
    content: '5 lecciones que aprendí después de lanzar 10+ productos:\n\n1. Escucha a tus usuarios\n2. Itera rápidamente\n3. La perfección es enemiga del progreso\n4. El equipo lo es todo\n5. Celebra los pequeños logros\n\n¿Qué agregarían a esta lista?',
    likes: 882,
    comments: 124,
    shares: 67
  }
];

export const initialJobs = [
  {
    id: 1,
    title: 'Senior Frontend Developer',
    company: 'TechCorp',
    location: 'Madrid, España',
    type: 'Tiempo completo',
    time: 'Hace 2 días',
    salary: '60k - 80k €/año',
    description: 'Buscamos un desarrollador frontend senior con experiencia en React y TypeScript para unirse a nuestro equipo de producto.',
    tags: ['React', 'TypeScript', 'CSS/Tailwind', '5+ años de experiencia'],
    featured: false
  },
  {
    id: 2,
    title: 'Product Designer',
    company: 'DesignStudio',
    location: 'Remoto',
    type: 'Tiempo completo',
    time: 'Hace 3 días',
    salary: 'No especificado',
    description: 'Únete a nuestro equipo de diseño para crear experiencias increíbles.',
    tags: ['Figma', 'UI/UX', 'Prototyping'],
    featured: false
  }
];

export const suggestedConnections = [
  { id: 1, name: 'María González', title: 'Desarrolladora Frontend', avatar: 'https://i.pravatar.cc/150?u=maria' },
  { id: 2, name: 'Carlos Ruiz', title: 'Product Manager', avatar: 'https://i.pravatar.cc/150?u=carlos' },
  { id: 3, name: 'Ana Martínez', title: 'UX Designer', avatar: 'https://i.pravatar.cc/150?u=ana' },
  { id: 4, name: 'Luis Torres', title: 'Data Scientist', avatar: 'https://i.pravatar.cc/150?u=luis' },
];

export const trendingTopics = [
  { id: 1, tag: '#EmpleosTech', count: '12.5k' },
  { id: 2, tag: '#Networking', count: '8.3k' },
  { id: 3, tag: '#DesarrolloWeb', count: '6.7k' },
  { id: 4, tag: '#InteligenciaArtificial', count: '15.2k' },
  { id: 5, tag: '#StartupLife', count: '4.9k' },
];

export const currentUser = {
  name: 'Tu Nombre',
  title: 'Tu Profesión',
  location: 'Madrid, España',
  portfolio: 'tuportfolio.com',
  memberSince: 'Enero 2023',
  connectionsCount: '1,234',
  followersCount: '567',
  about: 'Apasionado por la tecnología y el desarrollo de software. Con más de 5 años de experiencia creando soluciones innovadoras que impactan positivamente en la vida de las personas. Siempre en busca de nuevos desafíos y oportunidades de aprendizaje.',
  avatar: 'https://i.pravatar.cc/150?u=current',
  cover: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
};

export const initializeData = () => {
  if (!localStorage.getItem('posts')) {
    localStorage.setItem('posts', JSON.stringify(initialPosts));
  }
  if (!localStorage.getItem('jobs')) {
    localStorage.setItem('jobs', JSON.stringify(initialJobs));
  }
  if (!localStorage.getItem('user')) {
    localStorage.setItem('user', JSON.stringify(currentUser));
  }
};
