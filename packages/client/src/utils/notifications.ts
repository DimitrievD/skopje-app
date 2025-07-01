import React from 'react';
import { toast, ToastContainer, ToastOptions } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Default toast configuration
const defaultOptions: ToastOptions = {
  position: "top-right",
  autoClose: 5000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  progress: undefined,
};

// Notification utility functions
export const notify = {
  success: (message: string, options?: ToastOptions) => {
    toast.success(message, { ...defaultOptions, ...options });
  },
  
  error: (message: string, options?: ToastOptions) => {
    toast.error(message, { ...defaultOptions, ...options });
  },
  
  warning: (message: string, options?: ToastOptions) => {
    toast.warning(message, { ...defaultOptions, ...options });
  },
  
  info: (message: string, options?: ToastOptions) => {
    toast.info(message, { ...defaultOptions, ...options });
  },
  
  // Custom notifications for common actions
  loginSuccess: (username?: string) => {
    toast.success(`Welcome back${username ? `, ${username}` : ''}!`, {
      ...defaultOptions,
      autoClose: 3000,
    });
  },
  
  logoutSuccess: () => {
    toast.success('You have been logged out successfully', {
      ...defaultOptions,
      autoClose: 3000,
    });
  },
  
  eventSaved: () => {
    toast.success('Event saved to your favorites!', {
      ...defaultOptions,
      autoClose: 3000,
    });
  },
  
  eventRemoved: () => {
    toast.info('Event removed from favorites', {
      ...defaultOptions,
      autoClose: 3000,
    });
  },
  
  profileUpdated: () => {
    toast.success('Profile updated successfully!', {
      ...defaultOptions,
      autoClose: 3000,
    });
  },
  
  articleCreated: () => {
    toast.success('Article created successfully!', {
      ...defaultOptions,
      autoClose: 3000,
    });
  },
  
  eventCreated: () => {
    toast.success('Event created successfully!', {
      ...defaultOptions,
      autoClose: 3000,
    });
  },
  
  venueUpdated: () => {
    toast.success('Venue information updated!', {
      ...defaultOptions,
      autoClose: 3000,
    });
  },
  
  userCreated: () => {
    toast.success('User account created successfully!', {
      ...defaultOptions,
      autoClose: 3000,
    });
  },
  
  networkError: () => {
    toast.error('Network error. Please check your connection and try again.', {
      ...defaultOptions,
      autoClose: 7000,
    });
  },
  
  serverError: () => {
    toast.error('Server error. Please try again later.', {
      ...defaultOptions,
      autoClose: 7000,
    });
  },
  
  unauthorizedError: () => {
    toast.error('You are not authorized to perform this action.', {
      ...defaultOptions,
      autoClose: 5000,
    });
  },
  
  validationError: (message: string) => {
    toast.error(`Validation error: ${message}`, {
      ...defaultOptions,
      autoClose: 5000,
    });
  },
};

// Toast Container component for the App
export const NotificationContainer: React.FC = () => (
  React.createElement(ToastContainer, {
    position: "top-right",
    autoClose: 5000,
    hideProgressBar: false,
    newestOnTop: false,
    closeOnClick: true,
    rtl: false,
    pauseOnFocusLoss: true,
    draggable: true,
    pauseOnHover: true,
    theme: "light"
  })
);

export default notify;
