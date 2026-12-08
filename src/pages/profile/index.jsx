import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import HeaderNavigation from '../../components/ui/HeaderNavigation';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import ProfileHeader from './components/ProfileHeader';
import StoryHighlights from './components/StoryHighlights';
import ProfileTabs from './components/ProfileTabs';
import PostGrid from './components/PostGrid';
import PrivateAccountMessage from './components/PrivateAccountMessage';

const Profile = () => {
  const navigate = useNavigate();
  const { username } = useParams();
  const [activeTab, setActiveTab] = useState('posts');
  const [isFollowing, setIsFollowing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Mock current user data
  const currentUser = {
    id: 1,
    username: 'johndoe',
    fullName: 'John Doe',
    email: 'john@example.com'
  };

  // Mock user profile data
  const [profileUser] = useState({
    id: username ? 2 : 1,
    username: username || 'johndoe',
    fullName: username ? 'Jane Smith' : 'John Doe',
    bio: `📸 Photography enthusiast\n🌍 Travel lover\n☕ Coffee addict\n#photography #travel #lifestyle`,
    website: 'https://johndoe.com',
    profilePicture: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    isVerified: true,
    isPrivate: username === 'private_user',
    postsCount: 127,
    followersCount: 1250,
    followingCount: 890
  });

  // Mock story highlights
  const storyHighlights = [
    {
      id: 1,
      title: 'Travel',
      coverImage: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=200&h=200&fit=crop'
    },
    {
      id: 2,
      title: 'Food',
      coverImage: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=200&h=200&fit=crop'
    },
    {
      id: 3,
      title: 'Work',
      coverImage: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=200&h=200&fit=crop'
    },
    {
      id: 4,
      title: 'Friends',
      coverImage: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=200&h=200&fit=crop'
    }
  ];

  // Mock posts data
  const mockPosts = [
    {
      id: 1,
      type: 'image',
      images: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop'],
      thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
      likesCount: 245,
      commentsCount: 18,
      caption: 'Beautiful sunset at the beach 🌅'
    },
    {
      id: 2,
      type: 'image',
      images: [
        'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&h=400&fit=crop'
      ],
      thumbnail: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=400&fit=crop',
      likesCount: 189,
      commentsCount: 12,
      caption: 'Amazing food experience'
    },
    {
      id: 3,
      type: 'video',
      images: ['https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop'],
      thumbnail: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop',
      likesCount: 312,
      commentsCount: 25,
      caption: 'City lights at night'
    },
    {
      id: 4,
      type: 'image',
      images: ['https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=400&fit=crop'],
      thumbnail: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=400&fit=crop',
      likesCount: 156,
      commentsCount: 8,
      caption: 'Forest adventure'
    },
    {
      id: 5,
      type: 'image',
      images: ['https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=400&fit=crop'],
      thumbnail: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=400&fit=crop',
      likesCount: 203,
      commentsCount: 15,
      caption: 'Mountain peak view'
    },
    {
      id: 6,
      type: 'image',
      images: ['https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&h=400&fit=crop'],
      thumbnail: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&h=400&fit=crop',
      likesCount: 278,
      commentsCount: 22,
      caption: 'Starry night sky'
    }
  ];

  const mockTaggedPosts = [
    {
      id: 7,
      type: 'image',
      images: ['https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?w=400&h=400&fit=crop'],
      thumbnail: 'https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?w=400&h=400&fit=crop',
      likesCount: 89,
      commentsCount: 5,
      caption: 'Tagged in this awesome photo!'
    },
    {
      id: 8,
      type: 'image',
      images: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop'],
      thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
      likesCount: 134,
      commentsCount: 9,
      caption: 'Great memories with friends'
    }
  ];

  const mockSavedPosts = [
    {
      id: 9,
      type: 'image',
      images: ['https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=400&h=400&fit=crop'],
      thumbnail: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=400&h=400&fit=crop',
      likesCount: 456,
      commentsCount: 32,
      caption: 'Inspiration for future travels'
    }
  ];

  const isOwnProfile = !username || username === currentUser.username;

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [username]);

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    console.log(isFollowing ? 'Unfollowed' : 'Followed', profileUser.username);
  };

  const handleMessage = () => {
    console.log('Opening message with', profileUser.username);
    // Navigate to messages or open message modal
  };

  const handleEditProfile = () => {
    console.log('Edit profile');
    // Navigate to edit profile page
  };

  const handleAddHighlight = () => {
    console.log('Add new highlight');
    // Open highlight creation modal
  };

  const handlePostClick = (post) => {
    console.log('Opening post', post.id);
    // Navigate to post detail view
  };

  const handleFollowRequest = () => {
    console.log('Sending follow request to', profileUser.username);
    setIsFollowing(true);
  };

  const getCurrentPosts = () => {
    switch (activeTab) {
      case 'tagged':
        return mockTaggedPosts;
      case 'saved':
        return isOwnProfile ? mockSavedPosts : [];
      default:
        return mockPosts;
    }
  };

  const getEmptyMessage = () => {
    switch (activeTab) {
      case 'tagged':
        return isOwnProfile ? "No tagged posts yet" : `No tagged posts for ${profileUser.username}`;
      case 'saved':
        return "No saved posts yet";
      default:
        return isOwnProfile ? "No posts yet" : `No posts from ${profileUser.username}`;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <HeaderNavigation />
        <div className="pt-16 pb-20 lg:pl-64">
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </div>
        <BottomTabNavigation />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <HeaderNavigation />
      
      <div className="pt-16 pb-20 lg:pl-64">
        <div className="max-w-4xl mx-auto">
          <ProfileHeader
            user={profileUser}
            isOwnProfile={isOwnProfile}
            isFollowing={isFollowing}
            onFollow={handleFollow}
            onMessage={handleMessage}
            onEditProfile={handleEditProfile}
          />

          {!profileUser.isPrivate || isOwnProfile || isFollowing ? (
            <>
              <StoryHighlights
                highlights={storyHighlights}
                isOwnProfile={isOwnProfile}
                onAddHighlight={handleAddHighlight}
              />

              <ProfileTabs
                activeTab={activeTab}
                onTabChange={setActiveTab}
                isOwnProfile={isOwnProfile}
              />

              <div className="bg-surface">
                <PostGrid
                  posts={getCurrentPosts()}
                  onPostClick={handlePostClick}
                  emptyMessage={getEmptyMessage()}
                />
              </div>
            </>
          ) : (
            <div className="bg-surface">
              <PrivateAccountMessage
                username={profileUser.username}
                onFollowRequest={handleFollowRequest}
              />
            </div>
          )}
        </div>
      </div>

      <BottomTabNavigation />
    </div>
  );
};

export default Profile;