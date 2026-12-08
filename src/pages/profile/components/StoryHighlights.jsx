import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const StoryHighlights = ({ highlights, isOwnProfile, onAddHighlight }) => {
  if (!highlights || highlights.length === 0) {
    return null;
  }

  return (
    <div className="bg-surface px-4 py-4 border-b border-border">
      <div className="flex items-center space-x-4 overflow-x-auto scrollbar-hide">
        {isOwnProfile && (
          <button
            onClick={onAddHighlight}
            className="flex-shrink-0 flex flex-col items-center space-y-2 group"
          >
            <div className="w-16 h-16 rounded-full border-2 border-dashed border-border flex items-center justify-center group-hover:border-primary transition-micro">
              <Icon name="Plus" size={24} color="var(--color-text-secondary)" />
            </div>
            <span className="text-xs text-text-secondary">New</span>
          </button>
        )}
        
        {highlights.map((highlight) => (
          <button
            key={highlight.id}
            className="flex-shrink-0 flex flex-col items-center space-y-2 group"
          >
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-border group-hover:border-primary transition-micro">
              <Image
                src={highlight.coverImage}
                alt={highlight.title}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xs text-text-primary font-medium max-w-16 truncate">
              {highlight.title}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default StoryHighlights;