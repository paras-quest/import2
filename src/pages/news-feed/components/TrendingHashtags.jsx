import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const TrendingHashtags = () => {
  const [trendingTags] = useState([
    {
      id: 1,
      tag: 'photography',
      postCount: 1250000,
      growth: '+12%'
    },
    {
      id: 2,
      tag: 'travel',
      postCount: 890000,
      growth: '+8%'
    },
    {
      id: 3,
      tag: 'foodie',
      postCount: 650000,
      growth: '+15%'
    },
    {
      id: 4,
      tag: 'art',
      postCount: 420000,
      growth: '+5%'
    },
    {
      id: 5,
      tag: 'fitness',
      postCount: 380000,
      growth: '+20%'
    }
  ]);

  const formatCount = (count) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    }
    if (count >= 1000) {
      return `${(count / 1000).toFixed(0)}K`;
    }
    return count.toString();
  };

  const handleTagClick = (tag) => {
    console.log('Exploring hashtag:', tag);
  };

  return (
    <div className="bg-surface rounded-2xl shadow-elevation-1 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading font-semibold text-text-primary">
          Trending
        </h3>
        <Icon name="TrendingUp" size={20} color="var(--color-primary)" />
      </div>

      <div className="space-y-3">
        {trendingTags.map((item, index) => (
          <button
            key={item.id}
            onClick={() => handleTagClick(item.tag)}
            className="w-full flex items-center justify-between p-2 hover:bg-muted rounded-xl transition-micro text-left"
          >
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary-50 rounded-lg flex items-center justify-center">
                <span className="text-primary font-bold text-sm">
                  {index + 1}
                </span>
              </div>
              <div>
                <h4 className="font-semibold text-text-primary">
                  #{item.tag}
                </h4>
                <p className="text-xs text-text-secondary">
                  {formatCount(item.postCount)} posts
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-xs text-success font-medium">
                {item.growth}
              </span>
              <Icon name="ChevronRight" size={16} color="var(--color-text-secondary)" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TrendingHashtags;