import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PostCard = ({ post }) => {
  const [isLiked, setIsLiked] = useState(post.isLiked || false);
  const [isSaved, setIsSaved] = useState(post.isSaved || false);
  const [likeCount, setLikeCount] = useState(post.likes || 0);
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
  };

  const handleShare = () => {
    console.log('Sharing post:', post.id);
  };

  const handleComment = () => {
    setShowComments(!showComments);
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (newComment.trim()) {
      console.log('Adding comment:', newComment);
      setNewComment('');
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const postTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - postTime) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'now';
    if (diffInMinutes < 60) return `${diffInMinutes}m`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h`;
    return `${Math.floor(diffInMinutes / 1440)}d`;
  };

  return (
    <article className="bg-surface border-b border-border">
      {/* Post Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center space-x-3">
          <Image
            src={post.user.avatar}
            alt={`${post.user.username}'s avatar`}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h3 className="font-semibold text-text-primary">{post.user.username}</h3>
            {post.location && (
              <p className="text-sm text-text-secondary">{post.location}</p>
            )}
          </div>
        </div>
        <button className="p-2 hover:bg-muted rounded-full transition-micro">
          <Icon name="MoreHorizontal" size={20} color="var(--color-text-secondary)" />
        </button>
      </div>

      {/* Post Content */}
      <div className="relative">
        {post.type === 'video' ? (
          <div className="relative bg-black">
            <video
              className="w-full max-h-96 object-cover"
              controls
              poster={post.thumbnail}
            >
              <source src={post.media} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        ) : (
          <div className="relative">
            <Image
              src={post.media}
              alt={post.caption || 'Post image'}
              className="w-full max-h-96 object-cover"
            />
            {post.mediaCount > 1 && (
              <div className="absolute top-4 right-4 bg-black bg-opacity-50 text-white px-2 py-1 rounded-full text-sm">
                1/{post.mediaCount}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Post Actions */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-4">
            <button
              onClick={handleLike}
              className="p-1 hover:bg-muted rounded-full transition-micro"
            >
              <Icon
                name={isLiked ? "Heart" : "Heart"}
                size={24}
                color={isLiked ? "var(--color-error)" : "var(--color-text-primary)"}
                fill={isLiked ? "var(--color-error)" : "none"}
                strokeWidth={isLiked ? 0 : 2}
              />
            </button>
            <button
              onClick={handleComment}
              className="p-1 hover:bg-muted rounded-full transition-micro"
            >
              <Icon name="MessageCircle" size={24} color="var(--color-text-primary)" />
            </button>
            <button
              onClick={handleShare}
              className="p-1 hover:bg-muted rounded-full transition-micro"
            >
              <Icon name="Send" size={24} color="var(--color-text-primary)" />
            </button>
          </div>
          <button
            onClick={handleSave}
            className="p-1 hover:bg-muted rounded-full transition-micro"
          >
            <Icon
              name="Bookmark"
              size={24}
              color="var(--color-text-primary)"
              fill={isSaved ? "var(--color-text-primary)" : "none"}
            />
          </button>
        </div>

        {/* Like Count */}
        {likeCount > 0 && (
          <p className="font-semibold text-text-primary mb-2">
            {likeCount.toLocaleString()} {likeCount === 1 ? 'like' : 'likes'}
          </p>
        )}

        {/* Caption */}
        {post.caption && (
          <div className="mb-2">
            <span className="font-semibold text-text-primary mr-2">{post.user.username}</span>
            <span className="text-text-primary">{post.caption}</span>
          </div>
        )}

        {/* Hashtags */}
        {post.hashtags && post.hashtags.length > 0 && (
          <div className="mb-2">
            {post.hashtags.map((tag, index) => (
              <span key={index} className="text-accent mr-1">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Comments Preview */}
        {post.comments && post.comments.length > 0 && (
          <div className="mb-2">
            {post.comments.length > 2 && (
              <button
                onClick={handleComment}
                className="text-text-secondary text-sm mb-1 hover:text-text-primary transition-micro"
              >
                View all {post.comments.length} comments
              </button>
            )}
            {post.comments.slice(0, 2).map((comment) => (
              <div key={comment.id} className="text-sm mb-1">
                <span className="font-semibold text-text-primary mr-2">{comment.username}</span>
                <span className="text-text-primary">{comment.text}</span>
              </div>
            ))}
          </div>
        )}

        {/* Timestamp */}
        <p className="text-xs text-text-secondary uppercase tracking-wide">
          {formatTimeAgo(post.timestamp)}
        </p>

        {/* Add Comment */}
        <form onSubmit={handleAddComment} className="flex items-center space-x-3 mt-3 pt-3 border-t border-border">
          <Image
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face"
            alt="Your avatar"
            className="w-8 h-8 rounded-full object-cover"
          />
          <input
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Add a comment..."
            className="flex-1 bg-transparent text-text-primary placeholder-text-secondary focus:outline-none"
          />
          {newComment.trim() && (
            <Button
              type="submit"
              variant="text"
              className="text-primary font-semibold"
            >
              Post
            </Button>
          )}
        </form>
      </div>
    </article>
  );
};

export default PostCard;