import React from 'react';
import Icon from '../../../components/AppIcon';

const ProfileTabs = ({ activeTab, onTabChange, isOwnProfile }) => {
  const tabs = [
    { id: 'posts', label: 'Posts', icon: 'Grid3X3' },
    { id: 'tagged', label: 'Tagged', icon: 'User' },
    ...(isOwnProfile ? [{ id: 'saved', label: 'Saved', icon: 'Bookmark' }] : [])
  ];

  return (
    <div className="bg-surface border-b border-border">
      <div className="flex">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex-1 flex items-center justify-center space-x-2 py-4 border-b-2 transition-micro ${
              activeTab === tab.id
                ? 'border-primary text-primary' :'border-transparent text-text-secondary hover:text-text-primary'
            }`}
          >
            <Icon
              name={tab.icon}
              size={20}
              color={activeTab === tab.id ? 'var(--color-primary)' : 'currentColor'}
            />
            <span className="hidden sm:inline font-medium">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProfileTabs;