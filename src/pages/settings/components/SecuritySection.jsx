import React, { useState } from 'react';
import SettingsSection from './SettingsSection';
import SettingsItem from './SettingsItem';
import ToggleSettingsItem from './ToggleSettingsItem';

const SecuritySection = () => {
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: false,
    loginAlerts: true,
    saveLoginInfo: true
  });

  const handleSecurityChange = (key, value) => {
    setSecuritySettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const securityItems = [
    {
      id: 'login-activity',
      label: 'Login Activity',
      description: 'See where you\'re logged in and manage sessions',
      icon: 'Activity',
      action: () => console.log('Login activity')
    },
    {
      id: 'connected-apps',
      label: 'Connected Apps',
      description: 'Manage apps connected to your account',
      icon: 'Smartphone',
      action: () => console.log('Connected apps')
    },
    {
      id: 'security-checkup',
      label: 'Security Checkup',
      description: 'Review your security settings',
      icon: 'ShieldCheck',
      action: () => console.log('Security checkup')
    },
    {
      id: 'backup-codes',
      label: 'Backup Codes',
      description: 'Generate backup codes for account recovery',
      icon: 'Key',
      action: () => console.log('Backup codes')
    }
  ];

  return (
    <SettingsSection title="Security" icon="Shield" expandable>
      <div className="space-y-1">
        <ToggleSettingsItem
          label="Two-Factor Authentication"
          description="Add an extra layer of security to your account"
          value={securitySettings.twoFactorAuth}
          onChange={(value) => handleSecurityChange('twoFactorAuth', value)}
        />
        
        <ToggleSettingsItem
          label="Login Alerts"
          description="Get notified when someone logs into your account"
          value={securitySettings.loginAlerts}
          onChange={(value) => handleSecurityChange('loginAlerts', value)}
        />
        
        <ToggleSettingsItem
          label="Save Login Info"
          description="Save your login information for faster access"
          value={securitySettings.saveLoginInfo}
          onChange={(value) => handleSecurityChange('saveLoginInfo', value)}
        />

        <div className="border-t border-border mt-4 pt-2">
          {securityItems.map((item) => (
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

export default SecuritySection;