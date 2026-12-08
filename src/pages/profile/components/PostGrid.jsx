import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const PostGrid = ({ posts, onPostClick, emptyMessage = "No posts yet" }) => {
  if (!posts || posts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
          <Icon name="Camera" size={32} color="var(--color-text-secondary)" />
        </div>
        <h3 className="text-lg font-heading font-semibold text-text-primary mb-2">
          {emptyMessage}
        </h3>
        <p className="text-text-secondary text-center">
          When you share photos and videos, they'll appear on your profile.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-1 lg:gap-2">
      {posts.map((post) => (
        <button
          key={post.id}
          onClick={() => onPostClick(post)}
          className="relative aspect-square bg-muted overflow-hidden group"
        >
          <Image
            src={post.thumbnail || post.images[0]}
            alt={`Post ${post.id}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
          />
          
          {/* Overlay for multiple images or video */}
          {post.images && post.images.length > 1 && (
            <div className="absolute top-2 right-2">
              <Icon name="Copy" size={16} color="white" />
            </div>
          )}
          
          {post.type === 'video' && (
            <div className="absolute top-2 right-2">
              <Icon name="Play" size={16} color="white" />
            </div>
          )}

          {/* Hover overlay with stats */}
          <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
            <div className="flex items-center space-x-1 text-white">
              <Icon name="Heart" size={20} color="white" />
              <span className="font-semibold">{post.likesCount}</span>
            </div>
            <div className="flex items-center space-x-1 text-white">
              <Icon name="MessageCircle" size={20} color="white" />
              <span className="font-semibold">{post.commentsCount}</span>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
};

export default PostGrid;