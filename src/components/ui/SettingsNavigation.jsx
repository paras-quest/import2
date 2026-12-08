import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const SettingsNavigation = () => {
  const navigate = useNavigate();
  const [expandedSections, setExpandedSections] = useState({});
  const [notifications, setNotifications] = useState({
    likes: true,
    comments: true,
    follows: true,
    messages: false,
    posts: true,
  });
  const [privacy, setPrivacy] = useState({
    profilePrivate: false,
    showActivity: true,
    allowMessages: true,
  });

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const handleNotificationChange = (key, value) => {
    setNotifications(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handlePrivacyChange = (key, value) => {
    setPrivacy(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to log out?')) {
      // Handle logout logic
      console.log('Logging out...');
      navigate('/login');
    }
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      // Handle account deletion
      console.log('Deleting account...');
    }
  };

  const settingSections = [
    {
      id: 'account',
      title: 'Account',
      icon: 'User',
      items: [
        { id: 'edit-profile', label: 'Edit Profile', icon: 'Edit3', action: () => console.log('Edit profile') },
        { id: 'change-password', label: 'Change Password', icon: 'Lock', action: () => console.log('Change password') },
        { id: 'linked-accounts', label: 'Linked Accounts', icon: 'Link', action: () => console.log('Linked accounts') },
      ]
    },
    {
      id: 'privacy',
      title: 'Privacy & Security',
      icon: 'Shield',
      expandable: true,
      items: [
        {
          id: 'private-account',
          label: 'Private Account',
          description: 'Only approved followers can see your posts',
          type: 'toggle',
          value: privacy.profilePrivate,
          onChange: (value) => handlePrivacyChange('profilePrivate', value)
        },
        {
          id: 'activity-status',
          label: 'Show Activity Status',
          description: 'Let others see when you were last active',
          type: 'toggle',
          value: privacy.showActivity,
          onChange: (value) => handlePrivacyChange('showActivity', value)
        },
        {
          id: 'allow-messages',
          label: 'Allow Messages',
          description: 'Let people send you direct messages',
          type: 'toggle',
          value: privacy.allowMessages,
          onChange: (value) => handlePrivacyChange('allowMessages', value)
        },
      ]
    },
    {
      id: 'notifications',
      title: 'Notifications',
      icon: 'Bell',
      expandable: true,
      items: [
        {
          id: 'likes',
          label: 'Likes',
          description: 'Get notified when someone likes your posts',
          type: 'toggle',
          value: notifications.likes,
          onChange: (value) => handleNotificationChange('likes', value)
        },
        {
          id: 'comments',
          label: 'Comments',
          description: 'Get notified when someone comments on your posts',
          type: 'toggle',
          value: notifications.comments,
          onChange: (value) => handleNotificationChange('comments', value)
        },
        {
          id: 'follows',
          label: 'New Followers',
          description: 'Get notified when someone follows you',
          type: 'toggle',
          value: notifications.follows,
          onChange: (value) => handleNotificationChange('follows', value)
        },
        {
          id: 'messages',
          label: 'Direct Messages',
          description: 'Get notified about new messages',
          type: 'toggle',
          value: notifications.messages,
          onChange: (value) => handleNotificationChange('messages', value)
        },
        {
          id: 'posts',
          label: 'Post Updates',
          description: 'Get notified about posts from people you follow',
          type: 'toggle',
          value: notifications.posts,
          onChange: (value) => handleNotificationChange('posts', value)
        },
      ]
    },
    {
      id: 'content',
      title: 'Content & Display',
      icon: 'Image',
      items: [
        { id: 'data-usage', label: 'Data Usage', icon: 'Wifi', action: () => console.log('Data usage') },
        { id: 'language', label: 'Language', icon: 'Globe', action: () => console.log('Language') },
        { id: 'accessibility', label: 'Accessibility', icon: 'Eye', action: () => console.log('Accessibility') },
      ]
    },
    {
      id: 'support',
      title: 'Support',
      icon: 'HelpCircle',
      items: [
        { id: 'help-center', label: 'Help Center', icon: 'BookOpen', action: () => console.log('Help center') },
        { id: 'report-problem', label: 'Report a Problem', icon: 'Flag', action: () => console.log('Report problem') },
        { id: 'about', label: 'About', icon: 'Info', action: () => console.log('About') },
      ]
    }
  ];

  const ToggleSwitch = ({ value, onChange, disabled = false }) => (
    <button
      onClick={() => !disabled && onChange(!value)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-micro ${
        value ? 'bg-primary' : 'bg-border'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      disabled={disabled}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-micro ${
          value ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );

  return (
    <div className="max-w-2xl mx-auto">
      <div className="space-y-6">
        {settingSections.map((section) => (
          <div key={section.id} className="bg-surface rounded-2xl shadow-elevation-1 overflow-hidden">
            <div
              className={`flex items-center justify-between p-4 ${
                section.expandable ? 'cursor-pointer hover:bg-muted transition-micro' : ''
              }`}
              onClick={section.expandable ? () => toggleSection(section.id) : undefined}
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center">
                  <Icon name={section.icon} size={20} color="var(--color-primary)" />
                </div>
                <h3 className="text-lg font-heading font-semibold text-text-primary">
                  {section.title}
                </h3>
              </div>
              {section.expandable && (
                <Icon
                  name="ChevronDown"
                  size={20}
                  color="var(--color-text-secondary)"
                  className={`transform transition-micro ${
                    expandedSections[section.id] ? 'rotate-180' : ''
                  }`}
                />
              )}
            </div>

            <div className={`${
              section.expandable && !expandedSections[section.id] ? 'hidden' : 'block'
            }`}>
              <div className="px-4 pb-4 space-y-1">
                {section.items.map((item) => (
                  <div key={item.id}>
                    {item.type === 'toggle' ? (
                      <div className="flex items-center justify-between py-3 px-3 hover:bg-muted rounded-xl transition-micro">
                        <div className="flex-1">
                          <div className="font-medium text-text-primary">{item.label}</div>
                          {item.description && (
                            <div className="text-sm text-text-secondary mt-1">{item.description}</div>
                          )}
                        </div>
                        <ToggleSwitch
                          value={item.value}
                          onChange={item.onChange}
                        />
                      </div>
                    ) : (
                      <button
                        onClick={item.action}
                        className="w-full flex items-center justify-between py-3 px-3 hover:bg-muted rounded-xl transition-micro text-left"
                      >
                        <div className="flex items-center space-x-3">
                          <Icon name={item.icon} size={18} color="var(--color-text-secondary)" />
                          <span className="font-medium text-text-primary">{item.label}</span>
                        </div>
                        <Icon name="ChevronRight" size={16} color="var(--color-text-secondary)" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}

        {/* Danger Zone */}
        <div className="bg-surface rounded-2xl shadow-elevation-1 overflow-hidden border border-error-100">
          <div className="p-4 border-b border-error-100 bg-error-50">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-error-100 rounded-xl flex items-center justify-center">
                <Icon name="AlertTriangle" size={20} color="var(--color-error)" />
              </div>
              <h3 className="text-lg font-heading font-semibold text-error">
                Danger Zone
              </h3>
            </div>
          </div>
          
          <div className="p-4 space-y-4">
            <Button
              variant="outline"
              onClick={handleLogout}
              iconName="LogOut"
              iconPosition="left"
              fullWidth
              className="border-warning text-warning hover:bg-warning-50"
            >
              Log Out
            </Button>
            
            <Button
              variant="outline"
              onClick={handleDeleteAccount}
              iconName="Trash2"
              iconPosition="left"
              fullWidth
              className="border-error text-error hover:bg-error-50"
            >
              Delete Account
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsNavigation;