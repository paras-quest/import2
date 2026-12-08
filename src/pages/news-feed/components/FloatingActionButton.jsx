import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const FloatingActionButton = () => {
  const navigate = useNavigate();

  const handleCreatePost = () => {
    navigate('/create-post');
  };

  return (
    <button
      onClick={handleCreatePost}
      className="fixed bottom-20 right-4 lg:bottom-6 lg:right-6 w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-full shadow-elevation-3 flex items-center justify-center hover:scale-110 transition-micro z-50"
      aria-label="Create new post"
    >
      <Icon name="Plus" size={24} color="white" strokeWidth={2.5} />
    </button>
  );
};

export default FloatingActionButton;