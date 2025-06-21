// Environment utilities
export const isDevelopment = (): boolean => {
    return process.env.NODE_ENV === 'development';
};

export const isProduction = (): boolean => {
    return process.env.NODE_ENV === 'production';
};

// Check if event creation should be allowed
export const canCreateEvents = (userRole?: string): boolean => {
    // In development, everyone can create events
    if (isDevelopment()) {
        return true;
    }
    
    // In production, only creators and admins can create events
    return userRole === 'creator' || userRole === 'admin';
};
