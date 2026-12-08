import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const SocialRegistration = ({ onSocialRegister, isLoading }) => {
  const socialProviders = [
    {
      id: 'google',
      name: 'Google',
      icon: 'Chrome',
      color: 'text-red-500',
      bgColor: 'hover:bg-red-50'
    },
    {
      id: 'facebook',
      name: 'Facebook',
      icon: 'Facebook',
      color: 'text-blue-600',
      bgColor: 'hover:bg-blue-50'
    },
    {
      id: 'apple',
      name: 'Apple',
      icon: 'Apple',
      color: 'text-gray-800',
      bgColor: 'hover:bg-gray-50'
    }
  ];

  const handleSocialRegister = (provider) => {
    onSocialRegister(provider);
  };

  return (
    <div className="space-y-4">
      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-surface text-text-secondary font-medium">
            Or continue with
          </span>
        </div>
      </div>

      {/* Social Login Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {socialProviders.map((provider) => (
          <Button
            key={provider.id}
            variant="outline"
            onClick={() => handleSocialRegister(provider)}
            disabled={isLoading}
            className={`flex items-center justify-center space-x-2 py-3 ${provider.bgColor} transition-micro`}
          >
            <Icon 
              name={provider.icon} 
              size={18} 
              className={provider.color}
            />
            <span className="font-medium">{provider.name}</span>
          </Button>
        ))}
      </div>

      {/* Benefits of Social Registration */}
      <div className="mt-6 p-4 bg-primary-50 rounded-xl border border-primary-100">
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
            <Icon name="Zap" size={16} color="var(--color-primary)" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-primary mb-1">
              Quick & Secure Registration
            </h4>
            <p className="text-xs text-primary-700 leading-relaxed">
              Register instantly with your existing social account. We'll never post anything without your permission.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialRegistration;