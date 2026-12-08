import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ProfileHeader = ({ user, isOwnProfile, isFollowing, onFollow, onMessage, onEditProfile }) => {
  const formatCount = (count) => {
    if (count >= 1000000) {
      return (count / 1000000).toFixed(1) + 'M';
    } else if (count >= 1000) {
      return (count / 1000).toFixed(1) + 'K';
    }
    return count.toString();
  };

  return (
    <div className="bg-surface px-4 py-6">
      {/* Profile Picture and Stats */}
      <div className="flex items-start space-x-6 mb-6">
        <div className="relative">
          <div className="w-24 h-24 lg:w-32 lg:h-32 rounded-full overflow-hidden border-2 border-border">
            <Image
              src={user.profilePicture}
              alt={`${user.username}'s profile picture`}
              className="w-full h-full object-cover"
            />
          </div>
          {user.isVerified && (
            <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-primary rounded-full flex items-center justify-center border-2 border-surface">
              <Icon name="Check" size={16} color="white" strokeWidth={3} />
            </div>
          )}
        </div>

        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl lg:text-2xl font-heading font-bold text-text-primary">
              {user.username}
            </h1>
            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-muted rounded-full transition-micro">
                <Icon name="Share" size={20} color="var(--color-text-secondary)" />
              </button>
              <button className="p-2 hover:bg-muted rounded-full transition-micro">
                <Icon name="MoreHorizontal" size={20} color="var(--color-text-secondary)" />
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center space-x-6 mb-4">
            <div className="text-center">
              <div className="text-lg lg:text-xl font-bold text-text-primary">
                {formatCount(user.postsCount)}
              </div>
              <div className="text-sm text-text-secondary">Posts</div>
            </div>
            <button className="text-center hover:opacity-80 transition-micro">
              <div className="text-lg lg:text-xl font-bold text-text-primary">
                {formatCount(user.followersCount)}
              </div>
              <div className="text-sm text-text-secondary">Followers</div>
            </button>
            <button className="text-center hover:opacity-80 transition-micro">
              <div className="text-lg lg:text-xl font-bold text-text-primary">
                {formatCount(user.followingCount)}
              </div>
              <div className="text-sm text-text-secondary">Following</div>
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3">
            {isOwnProfile ? (
              <Button
                variant="outline"
                onClick={onEditProfile}
                iconName="Edit3"
                iconPosition="left"
                className="flex-1"
              >
                Edit Profile
              </Button>
            ) : (
              <>
                <Button
                  variant={isFollowing ? "outline" : "primary"}
                  onClick={onFollow}
                  className="flex-1"
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </Button>
                <Button
                  variant="outline"
                  onClick={onMessage}
                  iconName="MessageCircle"
                  iconPosition="left"
                  className="flex-1"
                >
                  Message
                </Button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Bio Section */}
      <div className="space-y-2">
        {user.fullName && (
          <div className="font-semibold text-text-primary">{user.fullName}</div>
        )}
        {user.bio && (
          <div className="text-text-primary whitespace-pre-line">
            {user.bio.split(' ').map((word, index) => {
              if (word.startsWith('#')) {
                return (
                  <span key={index} className="text-primary hover:text-primary-600 cursor-pointer">
                    {word}{' '}
                  </span>
                );
              } else if (word.startsWith('@')) {
                return (
                  <span key={index} className="text-primary hover:text-primary-600 cursor-pointer">
                    {word}{' '}
                  </span>
                );
              }
              return word + ' ';
            })}
          </div>
        )}
        {user.website && (
          <a
            href={user.website}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary-600 transition-micro inline-flex items-center space-x-1"
          >
            <Icon name="Link" size={16} />
            <span>{user.website.replace(/^https?:\/\//, '')}</span>
          </a>
        )}
      </div>
    </div>
  );
};

export default ProfileHeader;