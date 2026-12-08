import React from 'react';
import SettingsSection from './SettingsSection';
import SettingsItem from './SettingsItem';

const AccountSection = () => {
  const accountItems = [
    {
      id: 'edit-profile',
      label: 'Edit Profile',
      description: 'Update your profile information and photo',
      icon: 'Edit3',
      action: () => console.log('Edit profile')
    },
    {
      id: 'change-password',
      label: 'Change Password',
      description: 'Update your account password',
      icon: 'Lock',
      action: () => console.log('Change password')
    },
    {
      id: 'phone-number',
      label: 'Phone Number',
      description: 'Add or update your phone number',
      icon: 'Phone',
      action: () => console.log('Phone number')
    },
    {
      id: 'email-settings',
      label: 'Email Settings',
      description: 'Manage your email preferences',
      icon: 'Mail',
      action: () => console.log('Email settings')
    },
    {
      id: 'linked-accounts',
      label: 'Linked Accounts',
      description: 'Connect with other social platforms',
      icon: 'Link',
      action: () => console.log('Linked accounts')
    }
  ];

  return (
    <SettingsSection title="Account" icon="User">
      <div className="space-y-1">
        {accountItems.map((item) => (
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

export default AccountSection;