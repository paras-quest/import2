import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PrivateAccountMessage = ({ username, onFollowRequest }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
        <Icon name="Lock" size={40} color="var(--color-text-secondary)" />
      </div>
      
      <h3 className="text-xl font-heading font-semibold text-text-primary mb-2">
        This Account is Private
      </h3>
      
      <p className="text-text-secondary text-center mb-6 max-w-sm">
        Follow @{username} to see their photos and videos.
      </p>
      
      <Button
        variant="primary"
        onClick={onFollowRequest}
        className="px-8"
      >
        Follow
      </Button>
    </div>
  );
};

export default PrivateAccountMessage;