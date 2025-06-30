import React, { createContext, useContext, useState, ReactNode } from 'react';
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react';

type NotificationType = 'success' | 'error' | 'warning' | 'info';

interface Notification {
  id: string;
  type: NotificationType;
  message: string;
  duration?: number;
}

interface NotificationContextType {
  notifications: Notification[];
  addNotification: (type: NotificationType, message: string, duration?: number) => void;
  removeNotification: (id: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

interface NotificationProviderProps {
  children: ReactNode;
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const addNotification = (type: NotificationType, message: string, duration = 5000) => {
    const id = Math.random().toString(36).substr(2, 9);
    const notification: Notification = { id, type, message, duration };
    
    setNotifications(prev => [...prev, notification]);
    
    if (duration > 0) {
      setTimeout(() => {
        removeNotification(id);
      }, duration);
    }
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  };

  return (
    <NotificationContext.Provider value={{ notifications, addNotification, removeNotification }}>
      {children}
      <NotificationContainer />
    </NotificationContext.Provider>
  );
};

const NotificationContainer: React.FC = () => {
  const { notifications, removeNotification } = useNotifications();

  if (notifications.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {notifications.map(notification => (
        <NotificationItem
          key={notification.id}
          notification={notification}
          onRemove={() => removeNotification(notification.id)}
        />
      ))}
    </div>
  );
};

interface NotificationItemProps {
  notification: Notification;
  onRemove: () => void;
}

const NotificationItem: React.FC<NotificationItemProps> = ({ notification, onRemove }) => {
  const getIcon = () => {
    switch (notification.type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'error':
        return <XCircle className="w-5 h-5 text-red-600" />;
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-yellow-600" />;
      case 'info':
        return <Info className="w-5 h-5 text-blue-600" />;
    }
  };

  const getBackgroundColor = () => {
    switch (notification.type) {
      case 'success':
        return 'bg-green-50 border-green-200';
      case 'error':
        return 'bg-red-50 border-red-200';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200';
      case 'info':
        return 'bg-blue-50 border-blue-200';
    }
  };

  return (
    <div 
      className={`flex items-start p-4 rounded-lg border shadow-lg min-w-[300px] max-w-[400px] animate-slide-in ${getBackgroundColor()}`}
    >
      <div className="flex-shrink-0">
        {getIcon()}
      </div>
      <div className="ml-3 flex-1">
        <p className="text-sm font-medium text-gray-900">
          {notification.message}
        </p>
      </div>
      <button
        onClick={onRemove}
        className="ml-4 flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

// Utility functions for easy use
export const notify = {
  success: (message: string, duration?: number) => {
    // This will be used with the hook
    return { type: 'success' as const, message, duration };
  },
  
  error: (message: string, duration?: number) => {
    return { type: 'error' as const, message, duration };
  },
  
  warning: (message: string, duration?: number) => {
    return { type: 'warning' as const, message, duration };
  },
  
  info: (message: string, duration?: number) => {
    return { type: 'info' as const, message, duration };
  },
  
  // Custom notifications for common actions
  loginSuccess: (username?: string) => ({
    type: 'success' as const,
    message: `Welcome back${username ? `, ${username}` : ''}!`,
    duration: 3000,
  }),
  
  logoutSuccess: () => ({
    type: 'success' as const,
    message: 'You have been logged out successfully',
    duration: 3000,
  }),
  
  eventSaved: () => ({
    type: 'success' as const,
    message: 'Event saved to your favorites!',
    duration: 3000,
  }),
  
  eventRemoved: () => ({
    type: 'info' as const,
    message: 'Event removed from favorites',
    duration: 3000,
  }),
  
  profileUpdated: () => ({
    type: 'success' as const,
    message: 'Profile updated successfully!',
    duration: 3000,
  }),
  
  articleCreated: () => ({
    type: 'success' as const,
    message: 'Article created successfully!',
    duration: 3000,
  }),
  
  eventCreated: () => ({
    type: 'success' as const,
    message: 'Event created successfully!',
    duration: 3000,
  }),
  
  venueUpdated: () => ({
    type: 'success' as const,
    message: 'Venue information updated!',
    duration: 3000,
  }),
  
  userCreated: () => ({
    type: 'success' as const,
    message: 'User account created successfully!',
    duration: 3000,
  }),
  
  networkError: () => ({
    type: 'error' as const,
    message: 'Network error. Please check your connection and try again.',
    duration: 7000,
  }),
  
  serverError: () => ({
    type: 'error' as const,
    message: 'Server error. Please try again later.',
    duration: 7000,
  }),
  
  unauthorizedError: () => ({
    type: 'error' as const,
    message: 'You are not authorized to perform this action.',
    duration: 5000,
  }),
  
  validationError: (message: string) => ({
    type: 'error' as const,
    message: `Validation error: ${message}`,
    duration: 5000,
  }),
};

export default notify;
