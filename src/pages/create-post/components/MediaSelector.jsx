import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const MediaSelector = ({ selectedMedia, onMediaSelect, onMediaRemove, onMediaReorder }) => {
  const fileInputRef = useRef(null);
  const [draggedIndex, setDraggedIndex] = useState(null);

  const handleFileSelect = (event) => {
    const files = Array.from(event.target.files);
    files.forEach(file => {
      if (file.type.startsWith('image/') || file.type.startsWith('video/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const mediaItem = {
            id: Date.now() + Math.random(),
            file,
            url: e.target.result,
            type: file.type.startsWith('image/') ? 'image' : 'video',
            name: file.name,
            size: file.size
          };
          onMediaSelect(mediaItem);
        };
        reader.readAsDataURL(file);
      }
    });
    event.target.value = '';
  };

  const handleCameraCapture = () => {
    // Simulate camera capture
    console.log('Opening camera...');
    fileInputRef.current?.click();
  };

  const handleDragStart = (e, index) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, dropIndex) => {
    e.preventDefault();
    if (draggedIndex !== null && draggedIndex !== dropIndex) {
      onMediaReorder(draggedIndex, dropIndex);
    }
    setDraggedIndex(null);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-4">
      {/* Media Selection Actions */}
      {selectedMedia.length === 0 && (
        <div className="bg-surface rounded-2xl p-8 text-center border-2 border-dashed border-border">
          <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Camera" size={32} color="var(--color-primary)" />
          </div>
          <h3 className="text-lg font-heading font-semibold text-text-primary mb-2">
            Share a photo or video
          </h3>
          <p className="text-text-secondary mb-6">
            Choose from your gallery or take a new photo
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              variant="primary"
              onClick={handleCameraCapture}
              iconName="Camera"
              iconPosition="left"
            >
              Take Photo
            </Button>
            <Button
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              iconName="Image"
              iconPosition="left"
            >
              Choose from Gallery
            </Button>
          </div>
        </div>
      )}

      {/* Selected Media Preview */}
      {selectedMedia.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-heading font-semibold text-text-primary">
              Selected Media ({selectedMedia.length}/10)
            </h3>
            <Button
              variant="outline"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              iconName="Plus"
              iconPosition="left"
              disabled={selectedMedia.length >= 10}
            >
              Add More
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {selectedMedia.map((media, index) => (
              <div
                key={media.id}
                className="relative group bg-surface rounded-xl overflow-hidden shadow-elevation-1"
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, index)}
              >
                <div className="aspect-square relative">
                  {media.type === 'image' ? (
                    <Image
                      src={media.url}
                      alt={media.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-muted flex items-center justify-center">
                      <Icon name="Play" size={32} color="var(--color-text-secondary)" />
                    </div>
                  )}
                  
                  {/* Drag Handle */}
                  <div className="absolute top-2 left-2 w-6 h-6 bg-black bg-opacity-50 rounded-full flex items-center justify-center cursor-move opacity-0 group-hover:opacity-100 transition-micro">
                    <Icon name="GripVertical" size={14} color="white" />
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => onMediaRemove(media.id)}
                    className="absolute top-2 right-2 w-6 h-6 bg-error rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-micro"
                  >
                    <Icon name="X" size={14} color="white" />
                  </button>

                  {/* Media Info */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-2">
                    <div className="text-white text-xs">
                      <div className="font-medium truncate">{media.name}</div>
                      <div className="opacity-75">{formatFileSize(media.size)}</div>
                    </div>
                  </div>

                  {/* Order Indicator */}
                  {selectedMedia.length > 1 && (
                    <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">{index + 1}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {selectedMedia.length > 1 && (
            <div className="bg-accent-50 rounded-xl p-3">
              <div className="flex items-center space-x-2">
                <Icon name="Info" size={16} color="var(--color-accent)" />
                <span className="text-sm text-accent font-medium">
                  Drag to reorder • First image will be the cover
                </span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,video/*"
        multiple
        onChange={handleFileSelect}
        className="hidden"
      />
    </div>
  );
};

export default MediaSelector;