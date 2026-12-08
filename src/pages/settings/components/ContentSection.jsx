import React from 'react';
import SettingsSection from './SettingsSection';
import SettingsItem from './SettingsItem';

const ContentSection = () => {
  const contentItems = [
    {
      id: 'data-usage',
      label: 'Data Usage',
      description: 'Manage how much data the app uses',
      icon: 'Wifi',
      action: () => console.log('Data usage')
    },
    {
      id: 'language',
      label: 'Language',
      description: 'Change your language preference',
      icon: 'Globe',
      action: () => console.log('Language')
    },
    {
      id: 'accessibility',
      label: 'Accessibility',
      description: 'Adjust accessibility settings',
      icon: 'Eye',
      action: () => console.log('Accessibility')
    },
    {
      id: 'auto-play',
      label: 'Auto-Play Videos',
      description: 'Control when videos play automatically',
      icon: 'Play',
      action: () => console.log('Auto-play')
    },
    {
      id: 'media-quality',
      label: 'Media Quality',
      description: 'Choose upload and download quality',
      icon: 'Image',
      action: () => console.log('Media quality')
    },
    {
      id: 'storage',
      label: 'Storage & Cache',
      description: 'Manage app storage and clear cache',
      icon: 'HardDrive',
      action: () => console.log('Storage')
    }
  ];

  return (
    <SettingsSection title="Content & Display" icon="Monitor">
      <div className="space-y-1">
        {contentItems.map((item) => (
          <SettingsItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            description={item.description}
            onClick={item.action}
          />
        ))}
      </div>
    </SettingsSection>
  );
};

export default ContentSection;