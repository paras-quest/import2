import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RegistrationHeader from './components/RegistrationHeader';
import RegistrationForm from './components/RegistrationForm';
import SocialRegistration from './components/SocialRegistration';
import RegistrationProgress from './components/RegistrationProgress';
import RegistrationFooter from './components/RegistrationFooter';

const Register = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [registrationData, setRegistrationData] = useState(null);

  // Mock registration steps
  const registrationSteps = [
    {
      id: 'account',
      label: 'Account',
      title: 'Create Your Account',
      description: 'Enter your basic information to get started'
    },
    {
      id: 'verification',
      label: 'Verify',
      title: 'Verify Your Email',
      description: 'Check your email and click the verification link'
    },
    {
      id: 'profile',
      label: 'Profile',
      title: 'Complete Your Profile',
      description: 'Add a profile picture and bio to personalize your account'
    }
  ];

  const handleFormSubmit = async (formData) => {
    setIsLoading(true);
    setRegistrationData(formData);

    try {
      // Simulate API call for registration
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock registration success
      console.log('Registration successful:', formData);
      
      // Simulate email verification step
      setCurrentStep(2);
      
      // After a short delay, simulate email verification completion
      setTimeout(() => {
        setCurrentStep(3);
        // Navigate to profile setup or news feed
        setTimeout(() => {
          navigate('/news-feed');
        }, 1500);
      }, 3000);
      
    } catch (error) {
      console.error('Registration failed:', error);
      // Handle registration error
      alert('Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialRegistration = async (provider) => {
    setIsLoading(true);
    
    try {
      // Simulate social registration
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log(`Registration with ${provider.name} successful`);
      
      // For social registration, skip email verification
      setCurrentStep(3);
      
      setTimeout(() => {
        navigate('/news-feed');
      }, 1000);
      
    } catch (error) {
      console.error(`${provider.name} registration failed:`, error);
      alert(`Registration with ${provider.name} failed. Please try again.`);
    } finally {
      setIsLoading(false);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-8">
            <RegistrationForm 
              onSubmit={handleFormSubmit}
              isLoading={isLoading}
            />
            <SocialRegistration 
              onSocialRegister={handleSocialRegistration}
              isLoading={isLoading}
            />
          </div>
        );
      
      case 2:
        return (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-heading font-semibold text-text-primary mb-2">
              Check Your Email
            </h3>
            <p className="text-text-secondary mb-6">
              We've sent a verification link to{' '}
              <span className="font-medium text-text-primary">
                {registrationData?.email}
              </span>
            </p>
            <div className="bg-accent-50 border border-accent-100 rounded-xl p-4">
              <p className="text-sm text-accent-700">
                Didn't receive the email? Check your spam folder or{' '}
                <button className="text-primary hover:text-primary-600 font-medium transition-micro">
                  resend verification email
                </button>
              </p>
            </div>
          </div>
        );
      
      case 3:
        return (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-heading font-semibold text-text-primary mb-2">
              Welcome to InstaClone!
            </h3>
            <p className="text-text-secondary mb-6">
              Your account has been created successfully. Redirecting you to your feed...
            </p>
            <div className="flex justify-center">
              <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="flex items-center justify-center min-h-screen px-4 py-8">
        <div className="w-full max-w-md">
          <RegistrationHeader showBackButton={currentStep === 1} />
          
          {/* Progress Indicator */}
          <RegistrationProgress 
            currentStep={currentStep}
            totalSteps={registrationSteps.length}
            steps={registrationSteps}
          />
          
          {/* Main Content */}
          <div className="bg-surface rounded-2xl shadow-elevation-2 p-6 mb-6">
            {renderStepContent()}
          </div>
          
          {/* Footer - Only show on first step */}
          {currentStep === 1 && <RegistrationFooter />}
        </div>
      </div>
    </div>
  );
};

export default Register;