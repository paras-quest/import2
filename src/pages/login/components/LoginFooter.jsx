import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';

const LoginFooter = () => {
  const navigate = useNavigate();

  const handleSignUpClick = () => {
    navigate('/register');
  };

  return (
    <div className="space-y-6">
      {/* Sign Up Link */}
      <div className="text-center">
        <p className="text-text-secondary mb-4">
          Don't have an account?
        </p>
        <Button
          variant="outline"
          onClick={handleSignUpClick}
          iconName="UserPlus"
          iconPosition="left"
          fullWidth
        >
          Create New Account
        </Button>
      </div>

      {/* App Info */}
      <div className="text-center space-y-2">
        <p className="text-xs text-text-muted">
          InstaClone v1.0.0
        </p>
        <div className="flex items-center justify-center space-x-4 text-xs text-text-muted">
          <button className="hover:text-primary transition-micro">
            Help
          </button>
          <span>•</span>
          <button className="hover:text-primary transition-micro">
            Privacy
          </button>
          <span>•</span>
          <button className="hover:text-primary transition-micro">
            Terms
          </button>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center">
        <p className="text-xs text-text-muted">
          © {new Date().getFullYear()} InstaClone. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default LoginFooter;