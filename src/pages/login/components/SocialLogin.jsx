import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';

const SocialLogin = () => {
  const navigate = useNavigate();
  const [loadingProvider, setLoadingProvider] = useState(null);

  const handleSocialLogin = async (provider) => {
    setLoadingProvider(provider);
    
    try {
      // Simulate social login API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock successful social login
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userEmail', `user@${provider.toLowerCase()}.com`);
      localStorage.setItem('loginProvider', provider);
      
      navigate('/news-feed');
    } catch (error) {
      console.error(`${provider} login failed:`, error);
      alert(`${provider} login failed. Please try again.`);
    } finally {
      setLoadingProvider(null);
    }
  };

  const socialProviders = [
    {
      name: 'Google',
      icon: 'Chrome',
      color: 'text-red-600',
      bgColor: 'hover:bg-red-50',
      borderColor: 'border-red-200'
    },
    {
      name: 'Facebook',
      icon: 'Facebook',
      color: 'text-blue-600',
      bgColor: 'hover:bg-blue-50',
      borderColor: 'border-blue-200'
    }
  ];

  return (
    <div className="space-y-4">
      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-surface text-text-secondary">Or continue with</span>
        </div>
      </div>

      {/* Social Login Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {socialProviders.map((provider) => (
          <Button
            key={provider.name}
            variant="outline"
            onClick={() => handleSocialLogin(provider.name)}
            iconName={provider.icon}
            iconPosition="left"
            fullWidth
            loading={loadingProvider === provider.name}
            disabled={loadingProvider !== null}
            className={`${provider.borderColor} ${provider.bgColor} ${provider.color}`}
          >
            {loadingProvider === provider.name ? 'Connecting...' : provider.name}
          </Button>
        ))}
      </div>

      {/* Alternative Login Methods */}
      <div className="text-center">
        <p className="text-xs text-text-muted">
          By continuing, you agree to our{' '}
          <button className="text-primary hover:text-primary-600 transition-micro">
            Terms of Service
          </button>{' '}
          and{' '}
          <button className="text-primary hover:text-primary-600 transition-micro">
            Privacy Policy
          </button>
        </p>
      </div>
    </div>
  );
};

export default SocialLogin;