import React from 'react';
import Icon from '../../../components/AppIcon';

const LoginHeader = () => {
  return (
    <div className="text-center mb-8">
      {/* App Logo */}
      <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-3xl mb-6 shadow-elevation-2">
        <Icon name="Camera" size={36} color="white" />
      </div>
      
      {/* App Name */}
      <h1 className="text-4xl font-heading font-bold text-text-primary mb-3">
        InstaClone
      </h1>
      
      {/* Welcome Message */}
      <p className="text-lg text-text-secondary max-w-sm mx-auto leading-relaxed">
        Welcome back! Sign in to continue sharing your moments with the world.
      </p>
      
      {/* Decorative Elements */}
      <div className="flex items-center justify-center space-x-2 mt-4">
        <div className="w-2 h-2 bg-primary rounded-full opacity-60"></div>
        <div className="w-2 h-2 bg-secondary rounded-full opacity-60"></div>
        <div className="w-2 h-2 bg-accent rounded-full opacity-60"></div>
      </div>
    </div>
  );
};

export default LoginHeader;