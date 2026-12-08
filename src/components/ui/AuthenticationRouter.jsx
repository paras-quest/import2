import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import Input from './Input';

const AuthenticationRouter = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(false);

  const isLoginPage = location.pathname === '/login';
  const isRegisterPage = location.pathname === '/register';

  // Login form state
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  });

  // Register form state
  const [registerData, setRegisterData] = useState({
    fullName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Handle successful login
      console.log('Login successful:', loginData);
      navigate('/news-feed');
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    
    if (registerData.password !== registerData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Handle successful registration
      console.log('Registration successful:', registerData);
      navigate('/news-feed');
    } catch (error) {
      console.error('Registration failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    console.log(`Login with ${provider}`);
    // Handle social authentication
  };

  const handleLoginInputChange = (field, value) => {
    setLoginData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleRegisterInputChange = (field, value) => {
    setRegisterData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Don't render if not on auth pages
  if (!isLoginPage && !isRegisterPage) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl mb-4 shadow-elevation-2">
            <Icon name="Camera" size={32} color="white" />
          </div>
          <h1 className="text-3xl font-heading font-bold text-text-primary mb-2">
            InstaClone
          </h1>
          <p className="text-text-secondary">
            {isLoginPage ? 'Welcome back! Sign in to continue.' : 'Join the community and start sharing.'}
          </p>
        </div>

        {/* Authentication Form */}
        <div className="bg-surface rounded-2xl shadow-elevation-2 p-6 mb-6">
          {isLoginPage ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <Input
                  type="email"
                  placeholder="Email address"
                  value={loginData.email}
                  onChange={(e) => handleLoginInputChange('email', e.target.value)}
                  required
                  className="w-full"
                />
              </div>
              
              <div>
                <Input
                  type="password"
                  placeholder="Password"
                  value={loginData.password}
                  onChange={(e) => handleLoginInputChange('password', e.target.value)}
                  required
                  className="w-full"
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center space-x-2">
                  <Input type="checkbox" className="w-4 h-4" />
                  <span className="text-text-secondary">Remember me</span>
                </label>
                <button
                  type="button"
                  className="text-primary hover:text-primary-600 transition-micro"
                >
                  Forgot password?
                </button>
              </div>

              <Button
                type="submit"
                variant="primary"
                fullWidth
                loading={isLoading}
                disabled={!loginData.email || !loginData.password}
              >
                Sign In
              </Button>
            </form>
          ) : (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div>
                <Input
                  type="text"
                  placeholder="Full name"
                  value={registerData.fullName}
                  onChange={(e) => handleRegisterInputChange('fullName', e.target.value)}
                  required
                  className="w-full"
                />
              </div>

              <div>
                <Input
                  type="text"
                  placeholder="Username"
                  value={registerData.username}
                  onChange={(e) => handleRegisterInputChange('username', e.target.value)}
                  required
                  className="w-full"
                />
              </div>
              
              <div>
                <Input
                  type="email"
                  placeholder="Email address"
                  value={registerData.email}
                  onChange={(e) => handleRegisterInputChange('email', e.target.value)}
                  required
                  className="w-full"
                />
              </div>
              
              <div>
                <Input
                  type="password"
                  placeholder="Password"
                  value={registerData.password}
                  onChange={(e) => handleRegisterInputChange('password', e.target.value)}
                  required
                  className="w-full"
                />
              </div>

              <div>
                <Input
                  type="password"
                  placeholder="Confirm password"
                  value={registerData.confirmPassword}
                  onChange={(e) => handleRegisterInputChange('confirmPassword', e.target.value)}
                  required
                  className="w-full"
                />
              </div>

              <div className="text-sm">
                <label className="flex items-start space-x-2">
                  <Input type="checkbox" className="w-4 h-4 mt-0.5" required />
                  <span className="text-text-secondary">
                    I agree to the{' '}
                    <button type="button" className="text-primary hover:text-primary-600 transition-micro">
                      Terms of Service
                    </button>{' '}
                    and{' '}
                    <button type="button" className="text-primary hover:text-primary-600 transition-micro">
                      Privacy Policy
                    </button>
                  </span>
                </label>
              </div>

              <Button
                type="submit"
                variant="primary"
                fullWidth
                loading={isLoading}
                disabled={!registerData.fullName || !registerData.username || !registerData.email || !registerData.password || !registerData.confirmPassword}
              >
                Create Account
              </Button>
            </form>
          )}

          {/* Social Login */}
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-surface text-text-secondary">Or continue with</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                onClick={() => handleSocialLogin('Google')}
                iconName="Chrome"
                iconPosition="left"
                fullWidth
              >
                Google
              </Button>
              <Button
                variant="outline"
                onClick={() => handleSocialLogin('Facebook')}
                iconName="Facebook"
                iconPosition="left"
                fullWidth
              >
                Facebook
              </Button>
            </div>
          </div>
        </div>

        {/* Switch Auth Mode */}
        <div className="text-center">
          <p className="text-text-secondary">
            {isLoginPage ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={() => navigate(isLoginPage ? '/register' : '/login')}
              className="text-primary hover:text-primary-600 font-medium transition-micro"
            >
              {isLoginPage ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthenticationRouter;