import React from 'react';

const ToggleSwitch = ({ 
  value, 
  onChange, 
  disabled = false,
  size = 'md',
  className = "" 
}) => {
  const sizeClasses = {
    sm: 'h-5 w-9',
    md: 'h-6 w-11',
    lg: 'h-7 w-13'
  };

  const thumbSizeClasses = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5'
  };

  const translateClasses = {
    sm: value ? 'translate-x-5' : 'translate-x-1',
    md: value ? 'translate-x-6' : 'translate-x-1',
    lg: value ? 'translate-x-7' : 'translate-x-1'
  };

  return (
    <button
      onClick={() => !disabled && onChange(!value)}
      className={`relative inline-flex ${sizeClasses[size]} items-center rounded-full transition-micro ${
        value ? 'bg-primary' : 'bg-border'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${className}`}
      disabled={disabled}
      role="switch"
      aria-checked={value}
    >
      <span
        className={`inline-block ${thumbSizeClasses[size]} transform rounded-full bg-white transition-micro shadow-sm ${
          translateClasses[size]
        }`}
      />
    </button>
  );
};

export default ToggleSwitch;