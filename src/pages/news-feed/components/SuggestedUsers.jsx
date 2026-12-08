import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const SuggestedUsers = () => {
  const [suggestedUsers] = useState([
    {
      id: 1,
      username: 'alex_travels',
      fullName: 'Alex Johnson',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
      mutualFollowers: 12,
      isFollowing: false
    },
    {
      id: 2,
      username: 'design_guru',
      fullName: 'Emma Wilson',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      mutualFollowers: 8,
      isFollowing: false
    },
    {
      id: 3,
      username: 'chef_marco',
      fullName: 'Marco Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      mutualFollowers: 5,
      isFollowing: false
    }
  ]);

  const [followingUsers, setFollowingUsers] = useState({});

  const handleFollow = (userId) => {
    setFollowingUsers(prev => ({
      ...prev,
      [userId]: !prev[userId]
    }));
  };

  const handleDismiss = (userId) => {
    console.log('Dismissing suggestion for user:', userId);
  };

  return (
    <div className="bg-surface rounded-2xl shadow-elevation-1 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading font-semibold text-text-primary">
          Suggested for you
        </h3>
        <button className="text-text-secondary text-sm hover:text-text-primary transition-micro">
          See All
        </button>
      </div>

      <div className="space-y-3">
        {suggestedUsers.map((user) => (
          <div key={user.id} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Image
                src={user.avatar}
                alt={`${user.username}'s avatar`}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-text-primary text-sm truncate">
                  {user.username}
                </h4>
                <p className="text-xs text-text-secondary truncate">
                  {user.fullName}
                </p>
                <p className="text-xs text-text-secondary">
                  {user.mutualFollowers} mutual followers
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant={followingUsers[user.id] ? "outline" : "primary"}
                size="xs"
                onClick={() => handleFollow(user.id)}
              >
                {followingUsers[user.id] ? 'Following' : 'Follow'}
              </Button>
              <button
                onClick={() => handleDismiss(user.id)}
                className="p-1 hover:bg-muted rounded-full transition-micro"
              >
                <Icon name="X" size={16} color="var(--color-text-secondary)" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SuggestedUsers;