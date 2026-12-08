import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const BottomTabNavigation = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const tabs = [
    {
      id: 'home',
      label: 'Home',
      path: '/news-feed',
      icon: 'Home',
      activeIcon: 'Home',
    },
    {
      id: 'search',
      label: 'Search',
      path: '/search',
      icon: 'Search',
      activeIcon: 'Search',
    },
    {
      id: 'create',
      label: 'Create',
      path: '/create-post',
      icon: 'Plus',
      activeIcon: 'Plus',
      isSpecial: true,
    },
    {
      id: 'activity',
      label: 'Activity',
      path: '/activity',
      icon: 'Heart',
      activeIcon: 'Heart',
      badge: 3,
    },
    {
      id: 'profile',
      label: 'Profile',
      path: '/profile',
      icon: 'User',
      activeIcon: 'User',
    },
  ];

  const handleTabPress = (tab) => {
    if (tab.path === '/search') {
      // Handle search functionality - could open search modal or navigate to search page
      console.log('Opening search');
      return;
    }
    
    if (tab.path === '/activity') {
      // Handle activity/notifications - could open activity modal or navigate to activity page
      console.log('Opening activity');
      return;
    }

    navigate(tab.path);
  };

  const isActive = (tabPath) => {
    if (tabPath === '/news-feed') {
      return location.pathname === '/news-feed' || location.pathname === '/';
    }
    return location.pathname === tabPath;
  };

  // Hide bottom navigation on authentication screens
  if (['/login', '/register'].includes(location.pathname)) {
    return null;
  }

  return (
    <>
      {/* Bottom Tab Navigation - Mobile */}
      <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-border z-100 lg:hidden">
        <div className="flex items-center justify-around px-2 py-2">
          {tabs.map((tab) => {
            const active = isActive(tab.path);
            
            return (
              <button
                key={tab.id}
                onClick={() => handleTabPress(tab)}
                className={`relative flex flex-col items-center justify-center p-2 min-w-0 flex-1 transition-micro ${
                  tab.isSpecial
                    ? 'transform hover:scale-105'
                    : 'hover:bg-muted rounded-lg'
                }`}
                aria-label={tab.label}
              >
                {tab.isSpecial ? (
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-elevation-2">
                    <Icon
                      name={active ? tab.activeIcon : tab.icon}
                      size={24}
                      color="white"
                      strokeWidth={2}
                    />
                  </div>
                ) : (
                  <div className="relative">
                    <Icon
                      name={active ? tab.activeIcon : tab.icon}
                      size={24}
                      color={active ? 'var(--color-primary)' : 'var(--color-text-secondary)'}
                      strokeWidth={active ? 2.5 : 2}
                    />
                    {tab.badge && (
                      <span className="absolute -top-2 -right-2 w-5 h-5 bg-error text-white text-xs rounded-full flex items-center justify-center font-medium">
                        {tab.badge}
                      </span>
                    )}
                  </div>
                )}
                
                {!tab.isSpecial && (
                  <span
                    className={`text-xs mt-1 font-medium transition-micro ${
                      active ? 'text-primary' : 'text-text-secondary'
                    }`}
                  >
                    {tab.label}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Sidebar Navigation - Desktop */}
      <nav className="hidden lg:flex lg:fixed lg:left-0 lg:top-0 lg:h-full lg:w-64 lg:bg-surface lg:border-r lg:border-border lg:z-100">
        <div className="flex flex-col w-full">
          {/* Logo Section */}
          <div className="flex items-center space-x-3 p-6 border-b border-border">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
              <Icon name="Camera" size={24} color="white" />
            </div>
            <h1 className="text-2xl font-heading font-bold text-text-primary">
              InstaClone
            </h1>
          </div>

          {/* Navigation Items */}
          <div className="flex-1 px-4 py-6">
            <div className="space-y-2">
              {tabs.map((tab) => {
                const active = isActive(tab.path);
                
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleTabPress(tab)}
                    className={`w-full flex items-center space-x-4 px-4 py-3 rounded-xl transition-micro ${
                      active
                        ? 'bg-primary-50 text-primary border border-primary-200' :'text-text-secondary hover:bg-muted hover:text-text-primary'
                    }`}
                  >
                    <div className="relative">
                      {tab.isSpecial ? (
                        <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                          <Icon
                            name={tab.icon}
                            size={18}
                            color="white"
                            strokeWidth={2}
                          />
                        </div>
                      ) : (
                        <Icon
                          name={active ? tab.activeIcon : tab.icon}
                          size={24}
                          color={active ? 'var(--color-primary)' : 'currentColor'}
                          strokeWidth={active ? 2.5 : 2}
                        />
                      )}
                      {tab.badge && (
                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-error text-white text-xs rounded-full flex items-center justify-center font-medium">
                          {tab.badge}
                        </span>
                      )}
                    </div>
                    <span className="font-medium text-base">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Settings Link */}
          <div className="px-4 py-6 border-t border-border">
            <button
              onClick={() => navigate('/settings')}
              className={`w-full flex items-center space-x-4 px-4 py-3 rounded-xl transition-micro ${
                location.pathname === '/settings' ?'bg-primary-50 text-primary border border-primary-200' :'text-text-secondary hover:bg-muted hover:text-text-primary'
              }`}
            >
              <Icon
                name="Settings"
                size={24}
                color={location.pathname === '/settings' ? 'var(--color-primary)' : 'currentColor'}
                strokeWidth={location.pathname === '/settings' ? 2.5 : 2}
              />
              <span className="font-medium text-base">Settings</span>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default BottomTabNavigation;