import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const HeaderNavigation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/news-feed':
        return 'InstaClone';
      case '/profile':
        return 'Profile';
      case '/create-post':
        return 'Create Post';
      case '/settings':
        return 'Settings';
      default:
        return 'InstaClone';
    }
  };

  const showBackButton = () => {
    return ['/create-post', '/settings'].includes(location.pathname);
  };

  const handleBack = () => {
    navigate(-1);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Handle search functionality
      console.log('Searching for:', searchQuery);
    }
  };

  const toggleSearch = () => {
    setShowSearch(!showSearch);
    if (showSearch) {
      setSearchQuery('');
    }
  };

  const handleNotifications = () => {
    // Handle notifications
    console.log('Opening notifications');
  };

  const handleMessages = () => {
    // Handle direct messages
    console.log('Opening messages');
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-surface border-b border-border z-200">
      <div className="flex items-center justify-between px-4 py-3 max-w-screen-xl mx-auto">
        {/* Left Section */}
        <div className="flex items-center space-x-4">
          {showBackButton() ? (
            <button
              onClick={handleBack}
              className="p-2 hover:bg-muted rounded-full transition-micro"
              aria-label="Go back"
            >
              <Icon name="ArrowLeft" size={24} color="var(--color-text-primary)" />
            </button>
          ) : (
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <Icon name="Camera" size={20} color="white" />
              </div>
              <h1 className="text-xl font-heading font-semibold text-text-primary">
                {getPageTitle()}
              </h1>
            </div>
          )}
        </div>

        {/* Center Section - Search */}
        {location.pathname === '/news-feed' && (
          <div className="flex-1 max-w-md mx-4">
            {showSearch ? (
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search users, posts..."
                  className="w-full pl-10 pr-4 py-2 bg-muted border border-border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-micro"
                  autoFocus
                />
                <Icon
                  name="Search"
                  size={18}
                  color="var(--color-text-secondary)"
                  className="absolute left-3 top-1/2 transform -translate-y-1/2"
                />
              </form>
            ) : (
              <button
                onClick={toggleSearch}
                className="w-full flex items-center space-x-2 px-4 py-2 bg-muted rounded-full text-left hover:bg-border transition-micro"
              >
                <Icon name="Search" size={18} color="var(--color-text-secondary)" />
                <span className="text-sm text-text-secondary">Search</span>
              </button>
            )}
          </div>
        )}

        {/* Right Section */}
        <div className="flex items-center space-x-2">
          {location.pathname === '/news-feed' && (
            <>
              {showSearch && (
                <button
                  onClick={toggleSearch}
                  className="p-2 hover:bg-muted rounded-full transition-micro"
                  aria-label="Close search"
                >
                  <Icon name="X" size={20} color="var(--color-text-secondary)" />
                </button>
              )}
              <button
                onClick={handleNotifications}
                className="relative p-2 hover:bg-muted rounded-full transition-micro"
                aria-label="Notifications"
              >
                <Icon name="Heart" size={24} color="var(--color-text-primary)" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-error text-white text-xs rounded-full flex items-center justify-center font-medium">
                  3
                </span>
              </button>
              <button
                onClick={handleMessages}
                className="relative p-2 hover:bg-muted rounded-full transition-micro"
                aria-label="Messages"
              >
                <Icon name="MessageCircle" size={24} color="var(--color-text-primary)" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full"></span>
              </button>
            </>
          )}
          
          {location.pathname === '/profile' && (
            <button
              onClick={() => navigate('/settings')}
              className="p-2 hover:bg-muted rounded-full transition-micro"
              aria-label="Settings"
            >
              <Icon name="Settings" size={24} color="var(--color-text-primary)" />
            </button>
          )}

          {location.pathname === '/create-post' && (
            <button
              className="px-4 py-2 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary-600 transition-micro"
              onClick={() => {
                // Handle post sharing
                console.log('Sharing post');
              }}
            >
              Share
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default HeaderNavigation;