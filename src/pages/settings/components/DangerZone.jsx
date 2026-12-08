import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DangerZone = ({ onLogout, onDeleteAccount }) => {
  const handleLogout = () => {
    if (window.confirm('Are you sure you want to log out?')) {
      onLogout();
    }
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      onDeleteAccount();
    }
  };

  return (
    <div className="bg-surface rounded-2xl shadow-elevation-1 overflow-hidden border border-error-100">
      <div className="p-4 border-b border-error-100 bg-error-50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-error-100 rounded-xl flex items-center justify-center">
            <Icon name="AlertTriangle" size={20} color="var(--color-error)" />
          </div>
          <h3 className="text-lg font-heading font-semibold text-error">
            Danger Zone
          </h3>
        </div>
      </div>
      
      <div className="p-4 space-y-4">
        <Button
          variant="outline"
          onClick={handleLogout}
          iconName="LogOut"
          iconPosition="left"
          fullWidth
          className="border-warning text-warning hover:bg-warning-50"
        >
          Log Out
        </Button>
        
        <Button
          variant="outline"
          onClick={handleDeleteAccount}
          iconName="Trash2"
          iconPosition="left"
          fullWidth
          className="border-error text-error hover:bg-error-50"
        >
          Delete Account
        </Button>
      </div>
    </div>
  );
};

export default DangerZone;