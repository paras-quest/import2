import React, { useState } from 'react';
import SettingsSection from './SettingsSection';
import SettingsItem from './SettingsItem';
import ToggleSettingsItem from './ToggleSettingsItem';

const PrivacySection = () => {
  const [privacySettings, setPrivacySettings] = useState({
    privateAccount: false,
    showActivityStatus: true,
    allowMessages: true,
    showStoryViews: true,
    allowTagging: true
  });

  const handlePrivacyChange = (key, value) => {
    setPrivacySettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const privacyItems = [
    {
      id: 'blocked-users',
      label: 'Blocked Users',
      description: 'Manage blocked accounts',
      icon: 'UserX',
      action: () => console.log('Blocked users')
    },
    {
      id: 'story-settings',
      label: 'Story Settings',
      description: 'Control who can see your stories',
      icon: 'Eye',
      action: () => console.log('Story settings')
    },
    {
      id: 'data-download',
      label: 'Download Data',
      description: 'Download a copy of your data',
      icon: 'Download',
      action: () => console.log('Download data')
    }
  ];

  return (
    <SettingsSection title="Privacy & Security" icon="Shield" expandable defaultExpanded>
      <div className="space-y-1">
        <ToggleSettingsItem
          label="Private Account"
          description="Only approved followers can see your posts"
          value={privacySettings.privateAccount}
          onChange={(value) => handlePrivacyChange('privateAccount', value)}
        />
        
        <ToggleSettingsItem
          label="Show Activity Status"
          description="Let others see when you were last active"
          value={privacySettings.showActivityStatus}
          onChange={(value) => handlePrivacyChange('showActivityStatus', value)}
        />
        
        <ToggleSettingsItem
          label="Allow Messages"
          description="Let people send you direct messages"
          value={privacySettings.allowMessages}
          onChange={(value) => handlePrivacyChange('allowMessages', value)}
        />
        
        <ToggleSettingsItem
          label="Show Story Views"
          description="Let others see who viewed their stories"
          value={privacySettings.showStoryViews}
          onChange={(value) => handlePrivacyChange('showStoryViews', value)}
        />
        
        <ToggleSettingsItem
          label="Allow Tagging"
          description="Let others tag you in their posts"
          value={privacySettings.allowTagging}
          onChange={(value) => handlePrivacyChange('allowTagging', value)}
        />

        <div className="border-t border-border mt-4 pt-2">
          {privacyItems.map((item) => (
            <SettingsItem
              key={item.id}
              icon={item.icon}
              label={item.label}
              description={item.description}
              onClick={item.action}
            />
          ))}
        </div>
      </div>
    </SettingsSection>
  );
};

export default PrivacySection;