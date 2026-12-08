import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import MediaSelector from './components/MediaSelector';
import ImageEditor from './components/ImageEditor';
import PostComposer from './components/PostComposer';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const CreatePost = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState('select'); // select, edit, compose
  const [selectedMedia, setSelectedMedia] = useState([]);
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const [postData, setPostData] = useState({
    caption: '',
    location: null,
    audience: 'public',
    tags: {
      allowComments: true,
      allowSharing: true
    }
  });
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleMediaSelect = (mediaItem) => {
    setSelectedMedia(prev => [...prev, mediaItem]);
    if (selectedMedia.length === 0) {
      setCurrentStep('edit');
    }
  };

  const handleMediaRemove = (mediaId) => {
    setSelectedMedia(prev => {
      const filtered = prev.filter(item => item.id !== mediaId);
      if (filtered.length === 0) {
        setCurrentStep('select');
      }
      return filtered;
    });
    
    // Adjust current index if needed
    if (currentMediaIndex >= selectedMedia.length - 1) {
      setCurrentMediaIndex(Math.max(0, selectedMedia.length - 2));
    }
  };

  const handleMediaReorder = (fromIndex, toIndex) => {
    setSelectedMedia(prev => {
      const newMedia = [...prev];
      const [movedItem] = newMedia.splice(fromIndex, 1);
      newMedia.splice(toIndex, 0, movedItem);
      return newMedia;
    });
  };

  const handleMediaUpdate = (updatedMedia) => {
    setSelectedMedia(prev => 
      prev.map(item => 
        item.id === updatedMedia.id ? updatedMedia : item
      )
    );
  };

  const handleCaptionChange = (caption) => {
    setPostData(prev => ({ ...prev, caption }));
  };

  const handleLocationChange = (location) => {
    setPostData(prev => ({ ...prev, location }));
  };

  const handleTagsChange = (tags) => {
    setPostData(prev => ({ ...prev, tags }));
  };

  const handleAudienceChange = (audience) => {
    setPostData(prev => ({ ...prev, audience }));
  };

  const handleNext = () => {
    if (currentStep === 'select' && selectedMedia.length > 0) {
      setCurrentStep('edit');
    } else if (currentStep === 'edit') {
      setCurrentStep('compose');
    }
  };

  const handleBack = () => {
    if (currentStep === 'compose') {
      setCurrentStep('edit');
    } else if (currentStep === 'edit') {
      setCurrentStep('select');
    } else {
      navigate('/news-feed');
    }
  };

  const handleShare = async () => {
    if (selectedMedia.length === 0) return;

    setIsUploading(true);
    setUploadProgress(0);

    try {
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return prev;
          }
          return prev + Math.random() * 10;
        });
      }, 200);

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      clearInterval(progressInterval);
      setUploadProgress(100);

      // Simulate successful post creation
      console.log('Post created successfully:', {
        media: selectedMedia,
        ...postData
      });

      // Show success message and redirect
      setTimeout(() => {
        navigate('/news-feed', { 
          state: { 
            message: 'Post shared successfully!',
            type: 'success'
          }
        });
      }, 500);

    } catch (error) {
      console.error('Failed to create post:', error);
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  const canProceed = () => {
    if (currentStep === 'select') return selectedMedia.length > 0;
    if (currentStep === 'edit') return true;
    if (currentStep === 'compose') return selectedMedia.length > 0;
    return false;
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 'select': return 'Select Media';
      case 'edit': return 'Edit';
      case 'compose': return 'Share';
      default: return 'Create Post';
    }
  };

  // Handle browser back button
  useEffect(() => {
    const handlePopState = () => {
      if (currentStep !== 'select') {
        handleBack();
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [currentStep]);

  return (
    <div className="min-h-screen bg-background">
      {/* Custom Header for Create Post */}
      <header className="fixed top-0 left-0 right-0 bg-surface border-b border-border z-200">
        <div className="flex items-center justify-between px-4 py-3 max-w-screen-xl mx-auto">
          <div className="flex items-center space-x-4">
            <button
              onClick={handleBack}
              className="p-2 hover:bg-muted rounded-full transition-micro"
              aria-label="Go back"
            >
              <Icon name="ArrowLeft" size={24} color="var(--color-text-primary)" />
            </button>
            <h1 className="text-xl font-heading font-semibold text-text-primary">
              {getStepTitle()}
            </h1>
          </div>

          <div className="flex items-center space-x-2">
            {currentStep !== 'select' && currentStep !== 'compose' && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleNext}
                disabled={!canProceed()}
              >
                Next
              </Button>
            )}
            
            {currentStep === 'compose' && (
              <Button
                variant="primary"
                onClick={handleShare}
                disabled={!canProceed() || isUploading}
                loading={isUploading}
              >
                {isUploading ? 'Sharing...' : 'Share'}
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-16 pb-20 lg:pb-8 lg:pl-64">
        <div className="max-w-2xl mx-auto p-4">
          {/* Progress Indicator */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <div className="flex space-x-2">
                {['select', 'edit', 'compose'].map((step, index) => (
                  <div
                    key={step}
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-micro ${
                      currentStep === step
                        ? 'bg-primary text-white'
                        : ['select', 'edit', 'compose'].indexOf(currentStep) > index
                        ? 'bg-success text-white' :'bg-muted text-text-secondary'
                    }`}
                  >
                    {['select', 'edit', 'compose'].indexOf(currentStep) > index ? (
                      <Icon name="Check" size={16} />
                    ) : (
                      index + 1
                    )}
                  </div>
                ))}
              </div>
              <span className="text-sm text-text-secondary">
                Step {['select', 'edit', 'compose'].indexOf(currentStep) + 1} of 3
              </span>
            </div>
            <div className="w-full bg-border rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{
                  width: `${((['select', 'edit', 'compose'].indexOf(currentStep) + 1) / 3) * 100}%`
                }}
              />
            </div>
          </div>

          {/* Upload Progress */}
          {isUploading && (
            <div className="mb-6 bg-surface rounded-2xl p-4 shadow-elevation-1">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-8 h-8 bg-primary-50 rounded-full flex items-center justify-center">
                  <Icon name="Upload" size={18} color="var(--color-primary)" />
                </div>
                <div>
                  <div className="font-medium text-text-primary">Uploading your post...</div>
                  <div className="text-sm text-text-secondary">{Math.round(uploadProgress)}% complete</div>
                </div>
              </div>
              <div className="w-full bg-border rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Step Content */}
          {currentStep === 'select' && (
            <MediaSelector
              selectedMedia={selectedMedia}
              onMediaSelect={handleMediaSelect}
              onMediaRemove={handleMediaRemove}
              onMediaReorder={handleMediaReorder}
            />
          )}

          {currentStep === 'edit' && selectedMedia.length > 0 && (
            <div className="space-y-6">
              {/* Media Navigation */}
              {selectedMedia.length > 1 && (
                <div className="bg-surface rounded-2xl p-4 shadow-elevation-1">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-heading font-semibold text-text-primary">
                      Edit Media ({currentMediaIndex + 1}/{selectedMedia.length})
                    </h3>
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentMediaIndex(Math.max(0, currentMediaIndex - 1))}
                        disabled={currentMediaIndex === 0}
                        iconName="ChevronLeft"
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentMediaIndex(Math.min(selectedMedia.length - 1, currentMediaIndex + 1))}
                        disabled={currentMediaIndex === selectedMedia.length - 1}
                        iconName="ChevronRight"
                      />
                    </div>
                  </div>
                  
                  <div className="flex space-x-2 overflow-x-auto">
                    {selectedMedia.map((media, index) => (
                      <button
                        key={media.id}
                        onClick={() => setCurrentMediaIndex(index)}
                        className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-micro ${
                          index === currentMediaIndex ? 'border-primary' : 'border-border'
                        }`}
                      >
                        <img
                          src={media.url}
                          alt={`Media ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <ImageEditor
                selectedMedia={selectedMedia}
                currentMediaIndex={currentMediaIndex}
                onMediaUpdate={handleMediaUpdate}
              />
            </div>
          )}

          {currentStep === 'compose' && (
            <PostComposer
              onCaptionChange={handleCaptionChange}
              onLocationChange={handleLocationChange}
              onTagsChange={handleTagsChange}
              onAudienceChange={handleAudienceChange}
            />
          )}

          {/* Action Buttons */}
          {currentStep !== 'compose' && selectedMedia.length > 0 && (
            <div className="mt-8 flex justify-end">
              <Button
                variant="primary"
                onClick={handleNext}
                disabled={!canProceed()}
                iconName="ArrowRight"
                iconPosition="right"
              >
                {currentStep === 'select' ? 'Edit' : 'Continue'}
              </Button>
            </div>
          )}
        </div>
      </main>

      <BottomTabNavigation />
    </div>
  );
};

export default CreatePost;