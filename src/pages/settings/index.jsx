import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import HeaderNavigation from '../../components/ui/HeaderNavigation';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import SearchSettings from './components/SearchSettings';
import AccountSection from './components/AccountSection';
import PrivacySection from './components/PrivacySection';
import NotificationSection from './components/NotificationSection';
import SecuritySection from './components/SecuritySection';
import ContentSection from './components/ContentSection';
import SupportSection from './components/SupportSection';
import DangerZone from './components/DangerZone';
import Icon from '../../components/AppIcon';


const Settings = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (query) => {
    setSearchQuery(query.toLowerCase());
  };

  const handleLogout = () => {
    console.log('Logging out...');
    navigate('/login');
  };

  const handleDeleteAccount = () => {
    console.log('Deleting account...');
    navigate('/login');
  };

  // Filter sections based on search query
  const shouldShowSection = (sectionTitle, items = []) => {
    if (!searchQuery) return true;
    
    const titleMatch = sectionTitle.toLowerCase().includes(searchQuery);
    const itemMatch = items.some(item => 
      item.toLowerCase().includes(searchQuery)
    );
    
    return titleMatch || itemMatch;
  };

  const accountKeywords = ['profile', 'password', 'phone', 'email', 'linked', 'account'];
  const privacyKeywords = ['private', 'activity', 'messages', 'story', 'blocked', 'security', 'privacy'];
  const notificationKeywords = ['notifications', 'likes', 'comments', 'follows', 'messages', 'push', 'email', 'sms'];
  const securityKeywords = ['security', 'two-factor', 'login', 'apps', 'backup', 'authentication'];
  const contentKeywords = ['data', 'language', 'accessibility', 'video', 'quality', 'storage', 'display'];
  const supportKeywords = ['help', 'support', 'report', 'guidelines', 'terms', 'privacy', 'about'];

  return (
    <div className="min-h-screen bg-background">
      <HeaderNavigation />
      
      <div className="pt-16 pb-20 lg:pb-8 lg:pl-64">
        <div className="max-w-4xl mx-auto px-4 py-6">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-heading font-bold text-text-primary mb-2">
              Settings
            </h1>
            <p className="text-text-secondary">
              Manage your account preferences and privacy settings
            </p>
          </div>

          {/* Search Settings */}
          <SearchSettings 
            onSearch={handleSearch}
            placeholder="Search settings..."
          />

          {/* Settings Sections */}
          <div className="space-y-6">
            {shouldShowSection('Account', accountKeywords) && (
              <AccountSection />
            )}

            {shouldShowSection('Privacy & Security', privacyKeywords) && (
              <PrivacySection />
            )}

            {shouldShowSection('Notifications', notificationKeywords) && (
              <NotificationSection />
            )}

            {shouldShowSection('Security', securityKeywords) && (
              <SecuritySection />
            )}

            {shouldShowSection('Content & Display', contentKeywords) && (
              <ContentSection />
            )}

            {shouldShowSection('Support & Legal', supportKeywords) && (
              <SupportSection />
            )}

            {/* Show Danger Zone only if no search or search matches */}
            {(!searchQuery || 'danger zone logout delete account'.includes(searchQuery)) && (
              <DangerZone 
                onLogout={handleLogout}
                onDeleteAccount={handleDeleteAccount}
              />
            )}
          </div>

          {/* No Results Message */}
          {searchQuery && !shouldShowSection('Account', accountKeywords) && 
           !shouldShowSection('Privacy & Security', privacyKeywords) && 
           !shouldShowSection('Notifications', notificationKeywords) && 
           !shouldShowSection('Security', securityKeywords) && 
           !shouldShowSection('Content & Display', contentKeywords) && 
           !shouldShowSection('Support & Legal', supportKeywords) && 
           !'danger zone logout delete account'.includes(searchQuery) && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Search" size={24} color="var(--color-text-secondary)" />
              </div>
              <h3 className="text-lg font-medium text-text-primary mb-2">
                No settings found
              </h3>
              <p className="text-text-secondary">
                Try searching for something else or browse all settings above.
              </p>
            </div>
          )}

          {/* App Version Info */}
          <div className="mt-12 pt-8 border-t border-border text-center">
            <p className="text-sm text-text-secondary">
              InstaClone v2.1.0 • Built with React
            </p>
            <p className="text-xs text-text-muted mt-1">
              © {new Date().getFullYear()} InstaClone. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      <BottomTabNavigation />
    </div>
  );
};

export default Settings;