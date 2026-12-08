import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const SettingsSection = ({ 
  title, 
  icon, 
  children, 
  expandable = false, 
  defaultExpanded = false,
  className = "" 
}) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  const toggleExpanded = () => {
    if (expandable) {
      setIsExpanded(!isExpanded);
    }
  };

  return (
    <div className={`bg-surface rounded-2xl shadow-elevation-1 overflow-hidden ${className}`}>
      <div
        className={`flex items-center justify-between p-4 ${
          expandable ? 'cursor-pointer hover:bg-muted transition-micro' : ''
        }`}
        onClick={toggleExpanded}
      >
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center">
            <Icon name={icon} size={20} color="var(--color-primary)" />
          </div>
          <h3 className="text-lg font-heading font-semibold text-text-primary">
            {title}
          </h3>
        </div>
        {expandable && (
          <Icon
            name="ChevronDown"
            size={20}
            color="var(--color-text-secondary)"
            className={`transform transition-micro ${
              isExpanded ? 'rotate-180' : ''
            }`}
          />
        )}
      </div>

      <div className={`${
        expandable && !isExpanded ? 'hidden' : 'block'
      }`}>
        <div className="px-4 pb-4">
          {children}
        </div>
      </div>
    </div>
  );
};

export default SettingsSection;