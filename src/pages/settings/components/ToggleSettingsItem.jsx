import React from 'react';
import ToggleSwitch from './ToggleSwitch';

const ToggleSettingsItem = ({ 
  label, 
  description, 
  value, 
  onChange, 
  disabled = false,
  className = "" 
}) => {
  return (
    <div className={`flex items-center justify-between py-3 px-3 hover:bg-muted rounded-xl transition-micro ${className}`}>
      <div className="flex-1">
        <div className="font-medium text-text-primary">{label}</div>
        {description && (
          <div className="text-sm text-text-secondary mt-1">{description}</div>
        )}
      </div>
      <ToggleSwitch
        value={value}
        onChange={onChange}
        disabled={disabled}
      />
    </div>
  );
};

export default ToggleSettingsItem;