import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginHeader from './components/LoginHeader';
import LoginForm from './components/LoginForm';
import SocialLogin from './components/SocialLogin';
import LoginFooter from './components/LoginFooter';

const LoginPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already authenticated
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (isAuthenticated === 'true') {
      navigate('/news-feed');
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-surface to-muted flex items-center justify-center px-4 py-8">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-secondary rounded-full blur-2xl"></div>
        <div className="absolute bottom-20 left-20 w-40 h-40 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 right-10 w-28 h-28 bg-primary rounded-full blur-2xl"></div>
      </div>

      {/* Main Content */}
      <div className="relative w-full max-w-md">
        {/* Login Container */}
        <div className="bg-surface rounded-3xl shadow-elevation-3 p-8 border border-border-muted">
          {/* Header Section */}
          <LoginHeader />

          {/* Login Form */}
          <div className="mb-6">
            <LoginForm />
          </div>

          {/* Social Login */}
          <div className="mb-6">
            <SocialLogin />
          </div>
        </div>

        {/* Footer Section */}
        <div className="mt-8">
          <LoginFooter />
        </div>
      </div>

      {/* Mobile Optimization */}
      <style jsx>{`
        @media (max-width: 640px) {
          .bg-gradient-to-br {
            background: var(--color-background);
          }
        }
      `}</style>
    </div>
  );
};

export default LoginPage;