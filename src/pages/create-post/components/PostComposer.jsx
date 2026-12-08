import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

import Input from '../../../components/ui/Input';

const PostComposer = ({ onCaptionChange, onLocationChange, onTagsChange, onAudienceChange }) => {
  const [caption, setCaption] = useState('');
  const [location, setLocation] = useState('');
  const [showLocationSearch, setShowLocationSearch] = useState(false);
  const [audience, setAudience] = useState('public');
  const [allowComments, setAllowComments] = useState(true);
  const [allowSharing, setAllowSharing] = useState(true);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [mentionSuggestions, setMentionSuggestions] = useState([]);
  const [hashtagSuggestions, setHashtagSuggestions] = useState([]);
  const [showMentions, setShowMentions] = useState(false);
  const [showHashtags, setShowHashtags] = useState(false);
  const [cursorPosition, setCursorPosition] = useState(0);

  const textareaRef = useRef(null);
  const locationInputRef = useRef(null);

  const maxCaptionLength = 2200;

  // Mock data for suggestions
  const mockUsers = [
    { id: 1, username: 'john_doe', name: 'John Doe', avatar: 'https://randomuser.me/api/portraits/men/1.jpg' },
    { id: 2, username: 'jane_smith', name: 'Jane Smith', avatar: 'https://randomuser.me/api/portraits/women/2.jpg' },
    { id: 3, username: 'mike_wilson', name: 'Mike Wilson', avatar: 'https://randomuser.me/api/portraits/men/3.jpg' },
    { id: 4, username: 'sarah_jones', name: 'Sarah Jones', avatar: 'https://randomuser.me/api/portraits/women/4.jpg' }
  ];

  const mockHashtags = [
    '#photography', '#nature', '#sunset', '#travel', '#food', '#art', '#fashion', '#lifestyle',
    '#fitness', '#motivation', '#love', '#instagood', '#photooftheday', '#beautiful', '#happy'
  ];

  const mockLocations = [
    { id: 1, name: 'Central Park, New York', address: 'New York, NY, USA' },
    { id: 2, name: 'Golden Gate Bridge', address: 'San Francisco, CA, USA' },
    { id: 3, name: 'Times Square', address: 'New York, NY, USA' },
    { id: 4, name: 'Hollywood Sign', address: 'Los Angeles, CA, USA' },
    { id: 5, name: 'Brooklyn Bridge', address: 'New York, NY, USA' }
  ];

  const audienceOptions = [
    { id: 'public', name: 'Public', description: 'Anyone can see this post', icon: 'Globe' },
    { id: 'followers', name: 'Followers', description: 'Only your followers can see this', icon: 'Users' },
    { id: 'close_friends', name: 'Close Friends', description: 'Only close friends can see this', icon: 'Heart' }
  ];

  const handleCaptionChange = (e) => {
    const value = e.target.value;
    const position = e.target.selectionStart;
    
    if (value.length <= maxCaptionLength) {
      setCaption(value);
      setCursorPosition(position);
      onCaptionChange(value);

      // Check for mentions (@)
      const mentionMatch = value.slice(0, position).match(/@(\w*)$/);
      if (mentionMatch) {
        const query = mentionMatch[1].toLowerCase();
        const filtered = mockUsers.filter(user => 
          user.username.toLowerCase().includes(query) || 
          user.name.toLowerCase().includes(query)
        );
        setMentionSuggestions(filtered);
        setShowMentions(true);
        setShowHashtags(false);
      }
      // Check for hashtags (#)
      else if (value.slice(0, position).match(/#(\w*)$/)) {
        const hashtagMatch = value.slice(0, position).match(/#(\w*)$/);
        const query = hashtagMatch[1].toLowerCase();
        const filtered = mockHashtags.filter(tag => 
          tag.toLowerCase().includes(query)
        );
        setHashtagSuggestions(filtered);
        setShowHashtags(true);
        setShowMentions(false);
      } else {
        setShowMentions(false);
        setShowHashtags(false);
      }
    }
  };

  const insertMention = (user) => {
    const beforeCursor = caption.slice(0, cursorPosition);
    const afterCursor = caption.slice(cursorPosition);
    const mentionMatch = beforeCursor.match(/@(\w*)$/);
    
    if (mentionMatch) {
      const beforeMention = beforeCursor.slice(0, mentionMatch.index);
      const newCaption = `${beforeMention}@${user.username} ${afterCursor}`;
      setCaption(newCaption);
      onCaptionChange(newCaption);
      setShowMentions(false);
      
      // Focus back to textarea
      setTimeout(() => {
        textareaRef.current?.focus();
        const newPosition = beforeMention.length + user.username.length + 2;
        textareaRef.current?.setSelectionRange(newPosition, newPosition);
      }, 0);
    }
  };

  const insertHashtag = (hashtag) => {
    const beforeCursor = caption.slice(0, cursorPosition);
    const afterCursor = caption.slice(cursorPosition);
    const hashtagMatch = beforeCursor.match(/#(\w*)$/);
    
    if (hashtagMatch) {
      const beforeHashtag = beforeCursor.slice(0, hashtagMatch.index);
      const newCaption = `${beforeHashtag}${hashtag} ${afterCursor}`;
      setCaption(newCaption);
      onCaptionChange(newCaption);
      setShowHashtags(false);
      
      // Focus back to textarea
      setTimeout(() => {
        textareaRef.current?.focus();
        const newPosition = beforeHashtag.length + hashtag.length + 1;
        textareaRef.current?.setSelectionRange(newPosition, newPosition);
      }, 0);
    }
  };

  const handleLocationSelect = (selectedLocation) => {
    setLocation(selectedLocation.name);
    setShowLocationSearch(false);
    onLocationChange(selectedLocation);
  };

  const handleAudienceSelect = (audienceType) => {
    setAudience(audienceType);
    onAudienceChange(audienceType);
  };

  useEffect(() => {
    onTagsChange({
      allowComments,
      allowSharing
    });
  }, [allowComments, allowSharing, onTagsChange]);

  return (
    <div className="space-y-6">
      {/* Caption Input */}
      <div className="bg-surface rounded-2xl shadow-elevation-1 p-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-semibold text-text-primary">Write a caption</h3>
            <span className={`text-sm ${caption.length > maxCaptionLength * 0.9 ? 'text-warning' : 'text-text-secondary'}`}>
              {caption.length}/{maxCaptionLength}
            </span>
          </div>
          
          <div className="relative">
            <textarea
              ref={textareaRef}
              value={caption}
              onChange={handleCaptionChange}
              placeholder="Write a caption... Use @ to mention people and # for hashtags"
              className="w-full min-h-[120px] p-3 border border-border rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-micro"
              maxLength={maxCaptionLength}
            />
            
            {/* Mention Suggestions */}
            {showMentions && mentionSuggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-surface border border-border rounded-xl shadow-elevation-2 z-10 max-h-48 overflow-y-auto">
                {mentionSuggestions.map((user) => (
                  <button
                    key={user.id}
                    onClick={() => insertMention(user)}
                    className="w-full flex items-center space-x-3 p-3 hover:bg-muted transition-micro text-left"
                  >
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-medium text-text-primary">@{user.username}</div>
                      <div className="text-sm text-text-secondary">{user.name}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
            
            {/* Hashtag Suggestions */}
            {showHashtags && hashtagSuggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-surface border border-border rounded-xl shadow-elevation-2 z-10 max-h-48 overflow-y-auto">
                {hashtagSuggestions.map((hashtag, index) => (
                  <button
                    key={index}
                    onClick={() => insertHashtag(hashtag)}
                    className="w-full flex items-center space-x-3 p-3 hover:bg-muted transition-micro text-left"
                  >
                    <div className="w-8 h-8 bg-primary-50 rounded-full flex items-center justify-center">
                      <Icon name="Hash" size={16} color="var(--color-primary)" />
                    </div>
                    <div className="font-medium text-text-primary">{hashtag}</div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Location */}
      <div className="bg-surface rounded-2xl shadow-elevation-1 p-4">
        <div className="space-y-3">
          <h3 className="font-heading font-semibold text-text-primary">Add location</h3>
          
          <div className="relative">
            <div className="relative">
              <Input
                ref={locationInputRef}
                type="text"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  setShowLocationSearch(e.target.value.length > 0);
                }}
                placeholder="Search for a location..."
                className="pl-10"
              />
              <Icon
                name="MapPin"
                size={18}
                color="var(--color-text-secondary)"
                className="absolute left-3 top-1/2 transform -translate-y-1/2"
              />
            </div>
            
            {showLocationSearch && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-surface border border-border rounded-xl shadow-elevation-2 z-10 max-h-48 overflow-y-auto">
                {mockLocations
                  .filter(loc => loc.name.toLowerCase().includes(location.toLowerCase()))
                  .map((loc) => (
                    <button
                      key={loc.id}
                      onClick={() => handleLocationSelect(loc)}
                      className="w-full flex items-center space-x-3 p-3 hover:bg-muted transition-micro text-left"
                    >
                      <div className="w-8 h-8 bg-accent-50 rounded-full flex items-center justify-center">
                        <Icon name="MapPin" size={16} color="var(--color-accent)" />
                      </div>
                      <div>
                        <div className="font-medium text-text-primary">{loc.name}</div>
                        <div className="text-sm text-text-secondary">{loc.address}</div>
                      </div>
                    </button>
                  ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Audience Selection */}
      <div className="bg-surface rounded-2xl shadow-elevation-1 p-4">
        <div className="space-y-3">
          <h3 className="font-heading font-semibold text-text-primary">Who can see this?</h3>
          
          <div className="space-y-2">
            {audienceOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => handleAudienceSelect(option.id)}
                className={`w-full flex items-center space-x-3 p-3 rounded-xl transition-micro ${
                  audience === option.id
                    ? 'bg-primary-50 border-2 border-primary text-primary' :'border-2 border-border hover:border-primary-200'
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  audience === option.id ? 'bg-primary text-white' : 'bg-muted'
                }`}>
                  <Icon name={option.icon} size={18} />
                </div>
                <div className="flex-1 text-left">
                  <div className="font-medium">{option.name}</div>
                  <div className={`text-sm ${audience === option.id ? 'text-primary-600' : 'text-text-secondary'}`}>
                    {option.description}
                  </div>
                </div>
                {audience === option.id && (
                  <Icon name="Check" size={20} color="var(--color-primary)" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Advanced Options */}
      <div className="bg-surface rounded-2xl shadow-elevation-1 overflow-hidden">
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="w-full flex items-center justify-between p-4 hover:bg-muted transition-micro"
        >
          <h3 className="font-heading font-semibold text-text-primary">Advanced options</h3>
          <Icon
            name="ChevronDown"
            size={20}
            color="var(--color-text-secondary)"
            className={`transform transition-micro ${showAdvanced ? 'rotate-180' : ''}`}
          />
        </button>
        
        {showAdvanced && (
          <div className="px-4 pb-4 space-y-4 border-t border-border">
            <div className="flex items-center justify-between py-2">
              <div>
                <div className="font-medium text-text-primary">Allow comments</div>
                <div className="text-sm text-text-secondary">Let people comment on your post</div>
              </div>
              <button
                onClick={() => setAllowComments(!allowComments)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-micro ${
                  allowComments ? 'bg-primary' : 'bg-border'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-micro ${
                    allowComments ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
            
            <div className="flex items-center justify-between py-2">
              <div>
                <div className="font-medium text-text-primary">Allow sharing</div>
                <div className="text-sm text-text-secondary">Let people share your post</div>
              </div>
              <button
                onClick={() => setAllowSharing(!allowSharing)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-micro ${
                  allowSharing ? 'bg-primary' : 'bg-border'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-micro ${
                    allowSharing ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PostComposer;