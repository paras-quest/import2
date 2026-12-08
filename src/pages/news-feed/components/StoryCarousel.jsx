import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const StoryCarousel = () => {
  const [stories] = useState([
    {
      id: 'add-story',
      type: 'add',
      username: 'Your Story',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face',
      isViewed: false
    },
    {
      id: 1,
      username: 'sarah_jones',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      isViewed: false,
      hasNewStory: true
    },
    {
      id: 2,
      username: 'mike_photo',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      isViewed: true,
      hasNewStory: false
    },
    {
      id: 3,
      username: 'travel_diary',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      isViewed: false,
      hasNewStory: true
    },
    {
      id: 4,
      username: 'foodie_life',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      isViewed: false,
      hasNewStory: true
    },
    {
      id: 5,
      username: 'art_studio',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
      isViewed: true,
      hasNewStory: false
    }
  ]);

  const handleStoryClick = (story) => {
    if (story.type === 'add') {
      console.log('Opening camera for new story');
    } else {
      console.log('Opening story:', story.username);
    }
  };

  return (
    <div className="bg-surface border-b border-border">
      <div className="px-4 py-3">
        <div className="flex space-x-4 overflow-x-auto scrollbar-hide">
          {stories.map((story) => (
            <button
              key={story.id}
              onClick={() => handleStoryClick(story)}
              className="flex-shrink-0 flex flex-col items-center space-y-1 group"
            >
              <div className="relative">
                {story.type === 'add' ? (
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-elevation-2 group-hover:scale-105 transition-micro">
                    <Icon name="Plus" size={24} color="white" strokeWidth={2.5} />
                  </div>
                ) : (
                  <div className={`w-16 h-16 rounded-full p-0.5 ${
                    story.hasNewStory && !story.isViewed
                      ? 'bg-gradient-to-br from-primary to-secondary' :'bg-border'
                  }`}>
                    <div className="w-full h-full rounded-full bg-surface p-0.5">
                      <Image
                        src={story.avatar}
                        alt={`${story.username}'s story`}
                        className="w-full h-full rounded-full object-cover group-hover:scale-105 transition-micro"
                      />
                    </div>
                  </div>
                )}
              </div>
              <span className={`text-xs font-medium max-w-16 truncate ${
                story.type === 'add' ? 'text-primary' : 'text-text-secondary'
              }`}>
                {story.username}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StoryCarousel;