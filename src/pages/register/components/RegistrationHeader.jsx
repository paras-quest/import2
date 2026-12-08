import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const RegistrationHeader = ({ showBackButton = false }) => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate('/login');
  };

  return (
    <div className="text-center mb-8">
      {/* Back Button */}
      {showBackButton && (
        <div className="flex justify-start mb-6">
          <button
            onClick={handleBack}
            className="flex items-center space-x-2 text-text-secondary hover:text-text-primary transition-micro"
          >
            <Icon name="ArrowLeft" size={20} />
            <span className="text-sm font-medium">Back</span>
          </button>
        </div>
      )}

      {/* Logo */}
      <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl mb-6 shadow-elevation-2">
        <Icon name="Camera" size={32} color="white" />
      </div>

      {/* Title and Subtitle */}
      <h1 className="text-3xl font-heading font-bold text-text-primary mb-2">
        Join InstaClone
      </h1>
      <p className="text-text-secondary text-base leading-relaxed max-w-sm mx-auto">
        Create your account and start sharing your moments with the world
      </p>

      {/* Features Highlight */}
      <div className="mt-6 flex items-center justify-center space-x-6 text-xs text-text-secondary">
        <div className="flex items-center space-x-1">
          <Icon name="Users" size={14} color="var(--color-primary)" />
          <span>Connect with friends</span>
        </div>
        <div className="flex items-center space-x-1">
          <Icon name="Image" size={14} color="var(--color-primary)" />
          <span>Share photos</span>
        </div>
        <div className="flex items-center space-x-1">
          <Icon name="Heart" size={14} color="var(--color-primary)" />
          <span>Discover content</span>
        </div>
      </div>
    </div>
  );
};

export default RegistrationHeader;