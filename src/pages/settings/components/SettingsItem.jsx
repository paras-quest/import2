import React from 'react';
import Icon from '../../../components/AppIcon';

const SettingsItem = ({ 
  icon, 
  label, 
  description, 
  onClick, 
  showArrow = true,
  className = "" 
}) => {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between py-3 px-3 hover:bg-muted rounded-xl transition-micro text-left ${className}`}
    >
      <div className="flex items-center space-x-3">
        {icon && (
          <Icon name={icon} size={18} color="var(--color-text-secondary)" />
        )}
        <div className="flex-1">
          <div className="font-medium text-text-primary">{label}</div>
          {description && (
            <div className="text-sm text-text-secondary mt-1">{description}</div>
          )}
        </div>
      </div>
      {showArrow && (
        <Icon name="ChevronRight" size={16} color="var(--color-text-secondary)" />
      )}
    </button>
  );
};

export default SettingsItem;