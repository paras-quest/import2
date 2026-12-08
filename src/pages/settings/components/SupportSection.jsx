import React from 'react';
import SettingsSection from './SettingsSection';
import SettingsItem from './SettingsItem';

const SupportSection = () => {
  const supportItems = [
    {
      id: 'help-center',
      label: 'Help Center',
      description: 'Get help and find answers to common questions',
      icon: 'BookOpen',
      action: () => console.log('Help center')
    },
    {
      id: 'report-problem',
      label: 'Report a Problem',
      description: 'Report bugs or issues with the app',
      icon: 'Flag',
      action: () => console.log('Report problem')
    },
    {
      id: 'contact-support',
      label: 'Contact Support',
      description: 'Get in touch with our support team',
      icon: 'MessageCircle',
      action: () => console.log('Contact support')
    },
    {
      id: 'community-guidelines',
      label: 'Community Guidelines',
      description: 'Learn about our community standards',
      icon: 'Users',
      action: () => console.log('Community guidelines')
    },
    {
      id: 'terms-service',
      label: 'Terms of Service',
      description: 'Read our terms and conditions',
      icon: 'FileText',
      action: () => console.log('Terms of service')
    },
    {
      id: 'privacy-policy',
      label: 'Privacy Policy',
      description: 'Learn how we protect your privacy',
      icon: 'Lock',
      action: () => console.log('Privacy policy')
    },
    {
      id: 'about',
      label: 'About InstaClone',
      description: 'App version and information',
      icon: 'Info',
      action: () => console.log('About')
    }
  ];

  return (
    <SettingsSection title="Support & Legal" icon="HelpCircle">
      <div className="space-y-1">
        {supportItems.map((item) => (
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

export default SupportSection;