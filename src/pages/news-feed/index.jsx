import React, { useState, useEffect, useCallback } from 'react';
import HeaderNavigation from '../../components/ui/HeaderNavigation';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import StoryCarousel from './components/StoryCarousel';
import PostCard from './components/PostCard';
import FloatingActionButton from './components/FloatingActionButton';
import SuggestedUsers from './components/SuggestedUsers';
import TrendingHashtags from './components/TrendingHashtags';
import Icon from '../../components/AppIcon';

const NewsFeed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);

  // Mock posts data
  const mockPosts = [
    {
      id: 1,
      user: {
        id: 1,
        username: 'sarah_jones',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
      },
      type: 'image',
      media: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
      caption: `Beautiful sunset at the beach today! 🌅 Nothing beats the peaceful sound of waves and the golden hour light. Perfect end to a perfect day.`,
      hashtags: ['sunset', 'beach', 'photography', 'nature'],
      likes: 1247,
      comments: [
        { id: 1, username: 'mike_photo', text: 'Stunning capture! 📸' },
        { id: 2, username: 'travel_diary', text: 'This is absolutely gorgeous!' }
      ],
      timestamp: new Date(Date.now() - 3600000),
      location: 'Malibu Beach, CA',
      isLiked: false,
      isSaved: false
    },
    {
      id: 2,
      user: {
        id: 2,
        username: 'chef_marco',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
      },
      type: 'image',
      media: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800&h=600&fit=crop',
      caption: `Homemade pizza night! 🍕 Fresh basil, mozzarella, and tomatoes from the garden. There's nothing quite like making everything from scratch.`,
      hashtags: ['homemade', 'pizza', 'cooking', 'foodie'],
      likes: 892,
      comments: [
        { id: 1, username: 'foodie_life', text: 'Recipe please! 🙏' },
        { id: 2, username: 'italian_mama', text: 'Looks authentic!' },
        { id: 3, username: 'hungry_always', text: 'Making me so hungry right now' }
      ],
      timestamp: new Date(Date.now() - 7200000),
      isLiked: true,
      isSaved: true
    },
    {
      id: 3,
      user: {
        id: 3,
        username: 'art_studio',avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face'
      },
      type: 'image',media: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=600&fit=crop',
      caption: `Work in progress 🎨 Experimenting with abstract forms and bold colors. Art is about expressing what words cannot say.`,
      hashtags: ['art', 'painting', 'abstract', 'creative'],
      likes: 634,
      comments: [
        { id: 1, username: 'color_lover', text: 'Love the color palette!' }
      ],
      timestamp: new Date(Date.now() - 10800000),
      isLiked: false,
      isSaved: false
    },
    {
      id: 4,
      user: {
        id: 4,
        username: 'fitness_guru',avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
      },
      type: 'video',media: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',thumbnail: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
      caption: `Morning workout complete! 💪 30 minutes of HIIT to start the day right. Remember, consistency is key to reaching your fitness goals.`,
      hashtags: ['fitness', 'workout', 'HIIT', 'motivation'],
      likes: 1156,
      comments: [
        { id: 1, username: 'gym_buddy', text: 'Crushing it! 🔥' },
        { id: 2, username: 'health_first', text: 'Inspiring as always!' }
      ],
      timestamp: new Date(Date.now() - 14400000),
      isLiked: true,
      isSaved: false
    },
    {
      id: 5,
      user: {
        id: 5,
        username: 'travel_diary',avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
      },
      type: 'image',media: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop',
      caption: `Lost in the mountains ⛰️ Sometimes the best adventures happen when you take the path less traveled. Nature has a way of putting everything into perspective.`,
      hashtags: ['travel', 'mountains', 'hiking', 'adventure'],
      likes: 2103,
      comments: [
        { id: 1, username: 'mountain_lover', text: 'Where is this? Looks incredible!' },
        { id: 2, username: 'wanderlust_soul', text: 'Adding to my bucket list!' },
        { id: 3, username: 'nature_calls', text: 'Breathtaking view!' }
      ],
      timestamp: new Date(Date.now() - 18000000),
      mediaCount: 3,
      isLiked: false,
      isSaved: true
    }
  ];

  const loadPosts = useCallback(async (pageNum = 1, isRefresh = false) => {
    if (loading && !isRefresh) return;
    
    setLoading(true);
    if (isRefresh) setRefreshing(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const startIndex = (pageNum - 1) * 5;
      const endIndex = startIndex + 5;
      const newPosts = mockPosts.slice(startIndex, endIndex);
      
      if (isRefresh) {
        setPosts(newPosts);
        setPage(2);
      } else {
        setPosts(prev => [...prev, ...newPosts]);
        setPage(prev => prev + 1);
      }
      
      setHasMore(endIndex < mockPosts.length);
    } catch (error) {
      console.error('Error loading posts:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [loading]);

  useEffect(() => {
    loadPosts(1, true);
  }, []);

  const handleRefresh = () => {
    loadPosts(1, true);
  };

  const handleLoadMore = () => {
    if (hasMore && !loading) {
      loadPosts(page);
    }
  };

  // Infinite scroll handler
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop
        >= document.documentElement.offsetHeight - 1000
      ) {
        handleLoadMore();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [page, hasMore, loading]);

  return (
    <div className="min-h-screen bg-background">
      <HeaderNavigation />
      
      <main className="pt-16 pb-20 lg:pb-6 lg:pl-64">
        <div className="max-w-screen-xl mx-auto flex gap-6">
          {/* Main Feed */}
          <div className="flex-1 max-w-2xl mx-auto lg:mx-0">
            {/* Stories Carousel */}
            <StoryCarousel />
            
            {/* Pull to Refresh Indicator */}
            {refreshing && (
              <div className="flex items-center justify-center py-4 bg-surface border-b border-border">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-sm text-text-secondary">Refreshing...</span>
                </div>
              </div>
            )}

            {/* Posts Feed */}
            <div className="space-y-0">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>

            {/* Loading Indicator */}
            {loading && !refreshing && (
              <div className="flex items-center justify-center py-8">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-text-secondary">Loading more posts...</span>
                </div>
              </div>
            )}

            {/* End of Feed */}
            {!hasMore && posts.length > 0 && (
              <div className="text-center py-8">
                <div className="inline-flex items-center space-x-2 px-4 py-2 bg-muted rounded-full">
                  <Icon name="Check" size={16} color="var(--color-success)" />
                  <span className="text-sm text-text-secondary">You're all caught up!</span>
                </div>
              </div>
            )}

            {/* Empty State */}
            {posts.length === 0 && !loading && (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="Image" size={32} color="var(--color-text-secondary)" />
                </div>
                <h3 className="text-lg font-heading font-semibold text-text-primary mb-2">
                  No posts yet
                </h3>
                <p className="text-text-secondary mb-6">
                  Follow some users to see their posts in your feed
                </p>
                <button
                  onClick={handleRefresh}
                  className="px-6 py-2 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary-600 transition-micro"
                >
                  Refresh Feed
                </button>
              </div>
            )}
          </div>

          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-80 space-y-6 sticky top-20 h-fit">
            <SuggestedUsers />
            <TrendingHashtags />
            
            {/* Footer Links */}
            <div className="bg-surface rounded-2xl shadow-elevation-1 p-4">
              <div className="text-xs text-text-secondary space-y-2">
                <div className="flex flex-wrap gap-2">
                  <button className="hover:text-text-primary transition-micro">About</button>
                  <button className="hover:text-text-primary transition-micro">Help</button>
                  <button className="hover:text-text-primary transition-micro">Press</button>
                  <button className="hover:text-text-primary transition-micro">API</button>
                  <button className="hover:text-text-primary transition-micro">Jobs</button>
                  <button className="hover:text-text-primary transition-micro">Privacy</button>
                  <button className="hover:text-text-primary transition-micro">Terms</button>
                </div>
                <p>© {new Date().getFullYear()} InstaClone. All rights reserved.</p>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <FloatingActionButton />
      <BottomTabNavigation />
    </div>
  );
};

export default NewsFeed;