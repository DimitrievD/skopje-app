import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { canCreateEvents } from '../utils/environment';

interface ConditionalEventRouteProps {
    children: React.ReactElement;
}

const ConditionalEventRoute: React.FC<ConditionalEventRouteProps> = ({ children }) => {
    const { user } = useAuth();
    
    // Check if user can create events (dev mode allows everyone, prod requires creator/admin)
    const hasAccess = canCreateEvents(user?.role);
    
    if (!hasAccess && user !== null) {
        // User is logged in but doesn't have permission in production mode
        return <Navigate to="/" replace />;
    }
    
    return children;
};

export default ConditionalEventRoute;
