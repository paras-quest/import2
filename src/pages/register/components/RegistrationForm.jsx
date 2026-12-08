import React, { useState, useEffect } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const RegistrationForm = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
  });

  const [validation, setValidation] = useState({
    fullName: { isValid: false, message: '' },
    username: { isValid: false, message: '', isChecking: false },
    email: { isValid: false, message: '' },
    password: { isValid: false, message: '', strength: 0 },
    confirmPassword: { isValid: false, message: '' }
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Mock usernames that are already taken
  const takenUsernames = ['admin', 'user', 'test', 'john_doe', 'jane_smith', 'instagram', 'instaclone'];

  const validateFullName = (name) => {
    if (!name.trim()) {
      return { isValid: false, message: 'Full name is required' };
    }
    if (name.trim().length < 2) {
      return { isValid: false, message: 'Full name must be at least 2 characters' };
    }
    return { isValid: true, message: '' };
  };

  const validateUsername = async (username) => {
    if (!username.trim()) {
      return { isValid: false, message: 'Username is required', isChecking: false };
    }
    if (username.length < 3) {
      return { isValid: false, message: 'Username must be at least 3 characters', isChecking: false };
    }
    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
      return { isValid: false, message: 'Username can only contain letters, numbers, and underscores', isChecking: false };
    }

    // Simulate API call to check username availability
    setValidation(prev => ({
      ...prev,
      username: { ...prev.username, isChecking: true }
    }));

    await new Promise(resolve => setTimeout(resolve, 800));

    const isTaken = takenUsernames.includes(username.toLowerCase());
    return {
      isValid: !isTaken,
      message: isTaken ? 'Username is already taken' : 'Username is available',
      isChecking: false
    };
  };

  const validateEmail = (email) => {
    if (!email.trim()) {
      return { isValid: false, message: 'Email is required' };
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return { isValid: false, message: 'Please enter a valid email address' };
    }
    return { isValid: true, message: '' };
  };

  const validatePassword = (password) => {
    if (!password) {
      return { isValid: false, message: 'Password is required', strength: 0 };
    }
    
    let strength = 0;
    let message = '';
    
    if (password.length >= 8) strength += 1;
    if (/[a-z]/.test(password)) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^a-zA-Z0-9]/.test(password)) strength += 1;

    if (password.length < 8) {
      message = 'Password must be at least 8 characters';
    } else if (strength < 3) {
      message = 'Password should include uppercase, lowercase, and numbers';
    } else if (strength < 4) {
      message = 'Good password strength';
    } else {
      message = 'Strong password';
    }

    return {
      isValid: password.length >= 8 && strength >= 3,
      message,
      strength
    };
  };

  const validateConfirmPassword = (confirmPassword, password) => {
    if (!confirmPassword) {
      return { isValid: false, message: 'Please confirm your password' };
    }
    if (confirmPassword !== password) {
      return { isValid: false, message: 'Passwords do not match' };
    }
    return { isValid: true, message: 'Passwords match' };
  };

  const handleInputChange = async (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Validate field
    let validationResult = {};
    switch (field) {
      case 'fullName':
        validationResult = validateFullName(value);
        break;
      case 'username':
        if (value.trim()) {
          validationResult = await validateUsername(value);
        } else {
          validationResult = { isValid: false, message: 'Username is required', isChecking: false };
        }
        break;
      case 'email':
        validationResult = validateEmail(value);
        break;
      case 'password':
        validationResult = validatePassword(value);
        // Also revalidate confirm password if it exists
        if (formData.confirmPassword) {
          const confirmValidation = validateConfirmPassword(formData.confirmPassword, value);
          setValidation(prev => ({
            ...prev,
            confirmPassword: confirmValidation
          }));
        }
        break;
      case 'confirmPassword':
        validationResult = validateConfirmPassword(value, formData.password);
        break;
      default:
        break;
    }

    setValidation(prev => ({
      ...prev,
      [field]: validationResult
    }));
  };

  const handleCheckboxChange = (checked) => {
    setFormData(prev => ({
      ...prev,
      agreeToTerms: checked
    }));
  };

  const isFormValid = () => {
    return (
      validation.fullName.isValid &&
      validation.username.isValid &&
      validation.email.isValid &&
      validation.password.isValid &&
      validation.confirmPassword.isValid &&
      formData.agreeToTerms
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid()) {
      onSubmit(formData);
    }
  };

  const getPasswordStrengthColor = (strength) => {
    if (strength <= 2) return 'bg-error';
    if (strength <= 3) return 'bg-warning';
    return 'bg-success';
  };

  const getPasswordStrengthText = (strength) => {
    if (strength <= 2) return 'Weak';
    if (strength <= 3) return 'Good';
    return 'Strong';
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Full Name */}
      <div>
        <Input
          type="text"
          placeholder="Full name"
          value={formData.fullName}
          onChange={(e) => handleInputChange('fullName', e.target.value)}
          className={`w-full ${
            formData.fullName && !validation.fullName.isValid ? 'border-error' : 
            formData.fullName && validation.fullName.isValid ? 'border-success' : ''
          }`}
        />
        {formData.fullName && validation.fullName.message && (
          <p className={`text-sm mt-1 ${validation.fullName.isValid ? 'text-success' : 'text-error'}`}>
            {validation.fullName.message}
          </p>
        )}
      </div>

      {/* Username */}
      <div>
        <div className="relative">
          <Input
            type="text"
            placeholder="Username"
            value={formData.username}
            onChange={(e) => handleInputChange('username', e.target.value)}
            className={`w-full ${
              formData.username && !validation.username.isValid ? 'border-error' : 
              formData.username && validation.username.isValid ? 'border-success' : ''
            }`}
          />
          {validation.username.isChecking && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <div className="animate-spin w-4 h-4 border-2 border-primary border-t-transparent rounded-full"></div>
            </div>
          )}
          {formData.username && validation.username.isValid && !validation.username.isChecking && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <Icon name="Check" size={16} color="var(--color-success)" />
            </div>
          )}
        </div>
        {formData.username && validation.username.message && !validation.username.isChecking && (
          <p className={`text-sm mt-1 ${validation.username.isValid ? 'text-success' : 'text-error'}`}>
            {validation.username.message}
          </p>
        )}
      </div>

      {/* Email */}
      <div>
        <Input
          type="email"
          placeholder="Email address"
          value={formData.email}
          onChange={(e) => handleInputChange('email', e.target.value)}
          className={`w-full ${
            formData.email && !validation.email.isValid ? 'border-error' : 
            formData.email && validation.email.isValid ? 'border-success' : ''
          }`}
        />
        {formData.email && validation.email.message && (
          <p className={`text-sm mt-1 ${validation.email.isValid ? 'text-success' : 'text-error'}`}>
            {validation.email.message}
          </p>
        )}
      </div>

      {/* Password */}
      <div>
        <div className="relative">
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={formData.password}
            onChange={(e) => handleInputChange('password', e.target.value)}
            className={`w-full pr-10 ${
              formData.password && !validation.password.isValid ? 'border-error' : 
              formData.password && validation.password.isValid ? 'border-success' : ''
            }`}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-text-secondary hover:text-text-primary transition-micro"
          >
            <Icon name={showPassword ? "EyeOff" : "Eye"} size={18} />
          </button>
        </div>
        
        {formData.password && (
          <div className="mt-2">
            <div className="flex items-center space-x-2 mb-1">
              <div className="flex-1 bg-muted rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${getPasswordStrengthColor(validation.password.strength)}`}
                  style={{ width: `${(validation.password.strength / 5) * 100}%` }}
                ></div>
              </div>
              <span className={`text-xs font-medium ${
                validation.password.strength <= 2 ? 'text-error' :
                validation.password.strength <= 3 ? 'text-warning' : 'text-success'
              }`}>
                {getPasswordStrengthText(validation.password.strength)}
              </span>
            </div>
            <p className={`text-sm ${validation.password.isValid ? 'text-success' : 'text-error'}`}>
              {validation.password.message}
            </p>
          </div>
        )}
      </div>

      {/* Confirm Password */}
      <div>
        <div className="relative">
          <Input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm password"
            value={formData.confirmPassword}
            onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
            className={`w-full pr-10 ${
              formData.confirmPassword && !validation.confirmPassword.isValid ? 'border-error' : 
              formData.confirmPassword && validation.confirmPassword.isValid ? 'border-success' : ''
            }`}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-text-secondary hover:text-text-primary transition-micro"
          >
            <Icon name={showConfirmPassword ? "EyeOff" : "Eye"} size={18} />
          </button>
        </div>
        {formData.confirmPassword && validation.confirmPassword.message && (
          <p className={`text-sm mt-1 ${validation.confirmPassword.isValid ? 'text-success' : 'text-error'}`}>
            {validation.confirmPassword.message}
          </p>
        )}
      </div>

      {/* Terms and Conditions */}
      <div className="space-y-4">
        <label className="flex items-start space-x-3 cursor-pointer">
          <Input
            type="checkbox"
            checked={formData.agreeToTerms}
            onChange={(e) => handleCheckboxChange(e.target.checked)}
            className="mt-0.5 w-4 h-4"
          />
          <span className="text-sm text-text-secondary leading-relaxed">
            I agree to the{' '}
            <button
              type="button"
              className="text-primary hover:text-primary-600 font-medium transition-micro"
              onClick={() => console.log('Open Terms of Service')}
            >
              Terms of Service
            </button>{' '}
            and{' '}
            <button
              type="button"
              className="text-primary hover:text-primary-600 font-medium transition-micro"
              onClick={() => console.log('Open Privacy Policy')}
            >
              Privacy Policy
            </button>
          </span>
        </label>
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        variant="primary"
        fullWidth
        loading={isLoading}
        disabled={!isFormValid() || isLoading}
        className="py-3"
      >
        Create Account
      </Button>
    </form>
  );
};

export default RegistrationForm;