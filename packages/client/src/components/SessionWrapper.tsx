import { ReactNode } from 'react';
import { useSessionManager, useSessionTimeout } from '../hooks/useSessionManager';

interface SessionWrapperProps {
    children: ReactNode;
}

/**
 * Wrapper component that handles session management
 */
export const SessionWrapper = ({ children }: SessionWrapperProps) => {
    // Initialize session management
    useSessionManager();
    
    // Set up session timeout (60 minutes)
    useSessionTimeout(60);

    return <>{children}</>;
};
