import React from 'react';
import { useNavigate } from 'react-router-dom';

const RegistrationFooter = () => {
  const navigate = useNavigate();

  const handleLoginRedirect = () => {
    navigate('/login');
  };

  return (
    <div className="mt-8 space-y-6">
      {/* Login Redirect */}
      <div className="text-center">
        <p className="text-text-secondary text-sm">
          Already have an account?{' '}
          <button
            onClick={handleLoginRedirect}
            className="text-primary hover:text-primary-600 font-semibold transition-micro"
          >
            Sign in
          </button>
        </p>
      </div>

      {/* Security Notice */}
      <div className="bg-accent-50 border border-accent-100 rounded-xl p-4">
        <div className="flex items-start space-x-3">
          <div className="w-6 h-6 bg-accent-100 rounded-full flex items-center justify-center flex-shrink-0">
            <svg className="w-3 h-3 text-accent-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-accent-700 mb-1">
              Your data is secure
            </h4>
            <p className="text-xs text-accent-600 leading-relaxed">
              We use industry-standard encryption to protect your personal information and never share your data with third parties.
            </p>
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="flex flex-wrap justify-center items-center space-x-4 text-xs text-text-secondary">
        <button
          onClick={() => console.log('Open Help Center')}
          className="hover:text-text-primary transition-micro"
        >
          Help Center
        </button>
        <span>•</span>
        <button
          onClick={() => console.log('Open Terms')}
          className="hover:text-text-primary transition-micro"
        >
          Terms
        </button>
        <span>•</span>
        <button
          onClick={() => console.log('Open Privacy')}
          className="hover:text-text-primary transition-micro"
        >
          Privacy
        </button>
        <span>•</span>
        <button
          onClick={() => console.log('Open Contact')}
          className="hover:text-text-primary transition-micro"
        >
          Contact
        </button>
      </div>

      {/* Copyright */}
      <div className="text-center text-xs text-text-muted">
        © {new Date().getFullYear()} InstaClone. All rights reserved.
      </div>
    </div>
  );
};

export default RegistrationFooter;