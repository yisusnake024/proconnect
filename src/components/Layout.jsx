import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import RightSidebar from './RightSidebar';
import PostModal from './PostModal';

const Layout = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar onOpenModal={() => setIsModalOpen(true)} />
      <main className="flex-1 max-w-3xl mx-auto border-x border-gray-200 bg-white min-h-screen">
        <Outlet />
      </main>
      <RightSidebar />
      <PostModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default Layout;
