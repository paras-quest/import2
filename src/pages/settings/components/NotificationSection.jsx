import React, { useState } from 'react';
import SettingsSection from './SettingsSection';
import SettingsItem from './SettingsItem';
import ToggleSettingsItem from './ToggleSettingsItem';

const NotificationSection = () => {
  const [notificationSettings, setNotificationSettings] = useState({
    likes: true,
    comments: true,
    follows: true,
    messages: false,
    posts: true,
    stories: true,
    liveVideos: false,
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false
  });

  const handleNotificationChange = (key, value) => {
    setNotificationSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const notificationItems = [
    {
      id: 'notification-schedule',
      label: 'Notification Schedule',
      description: 'Set quiet hours for notifications',
      icon: 'Clock',
      action: () => console.log('Notification schedule')
    },
    {
      id: 'notification-sounds',
      label: 'Notification Sounds',
      description: 'Customize notification sounds',
      icon: 'Volume2',
      action: () => console.log('Notification sounds')
    }
  ];

  return (
    <SettingsSection title="Notifications" icon="Bell" expandable>
      <div className="space-y-1">
        <div className="mb-4">
          <h4 className="text-sm font-medium text-text-secondary mb-3 px-3">Push Notifications</h4>
          <ToggleSettingsItem
            label="Likes"
            description="Get notified when someone likes your posts"
            value={notificationSettings.likes}
            onChange={(value) => handleNotificationChange('likes', value)}
          />
          
          <ToggleSettingsItem
            label="Comments"
            description="Get notified when someone comments on your posts"
            value={notificationSettings.comments}
            onChange={(value) => handleNotificationChange('comments', value)}
          />
          
          <ToggleSettingsItem
            label="New Followers"
            description="Get notified when someone follows you"
            value={notificationSettings.follows}
            onChange={(value) => handleNotificationChange('follows', value)}
          />
          
          <ToggleSettingsItem
            label="Direct Messages"
            description="Get notified about new messages"
            value={notificationSettings.messages}
            onChange={(value) => handleNotificationChange('messages', value)}
          />
          
          <ToggleSettingsItem
            label="Post Updates"
            description="Get notified about posts from people you follow"
            value={notificationSettings.posts}
            onChange={(value) => handleNotificationChange('posts', value)}
          />
          
          <ToggleSettingsItem
            label="Stories"
            description="Get notified about new stories"
            value={notificationSettings.stories}
            onChange={(value) => handleNotificationChange('stories', value)}
          />
          
          <ToggleSettingsItem
            label="Live Videos"
            description="Get notified when someone goes live"
            value={notificationSettings.liveVideos}
            onChange={(value) => handleNotificationChange('liveVideos', value)}
          />
        </div>

        <div className="border-t border-border pt-4">
          <h4 className="text-sm font-medium text-text-secondary mb-3 px-3">Communication Preferences</h4>
          <ToggleSettingsItem
            label="Email Notifications"
            description="Receive notifications via email"
            value={notificationSettings.emailNotifications}
            onChange={(value) => handleNotificationChange('emailNotifications', value)}
          />
          
          <ToggleSettingsItem
            label="Push Notifications"
            description="Receive push notifications on your device"
            value={notificationSettings.pushNotifications}
            onChange={(value) => handleNotificationChange('pushNotifications', value)}
          />
          
          <ToggleSettingsItem
            label="SMS Notifications"
            description="Receive notifications via text message"
            value={notificationSettings.smsNotifications}
            onChange={(value) => handleNotificationChange('smsNotifications', value)}
          />
        </div>

        <div className="border-t border-border pt-2">
          {notificationItems.map((item) => (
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

export default NotificationSection;