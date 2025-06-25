import React from 'react';
import { useAuth } from '../AuthContext';

interface RoleGuardProps {
    allowedRoles: string[];
    children: React.ReactNode;
    fallback?: React.ReactElement | null;
    showUnauthorized?: boolean;
}

/**
 * Role-based component guard that shows/hides content based on user roles
 */
export const RoleGuard = ({
    allowedRoles, 
    children, 
    fallback = null,
    showUnauthorized = false
}: RoleGuardProps): JSX.Element | null => {
    const { user, hasRole } = useAuth();

    // If user is not logged in
    if (!user) {
        return showUnauthorized ? (
            <div className="text-center p-4 text-gray-500">
                Please log in to access this content.
            </div>
        ) : fallback;
    }

    // If user doesn't have required role
    if (!hasRole(allowedRoles)) {
        return showUnauthorized ? (
            <div className="text-center p-4 text-red-500">
                You don't have permission to access this content.
                <br />
                <small>Required roles: {allowedRoles.join(', ')}</small>
            </div>
        ) : fallback;
    }

    return <>{children}</>;
};

/**
 * HOC for role-based component protection
 */
export const withRoleGuard = (allowedRoles: string[]) => {
    return <P extends object>(Component: React.ComponentType<P>) => {
        const WrappedComponent = (props: P) => {
            return (
                <RoleGuard allowedRoles={allowedRoles}>
                    <Component {...props} />
                </RoleGuard>
            );
        };
        
        WrappedComponent.displayName = `withRoleGuard(${Component.displayName || Component.name})`;
        return WrappedComponent;
    };
};

/**
 * Hook for role-based conditional rendering
 */
export const useRoleAccess = (requiredRoles: string[]) => {
    const { user, hasRole } = useAuth();
    
    return {
        hasAccess: user ? hasRole(requiredRoles) : false,
        isLoggedIn: !!user,
        userRole: user?.role
    };
};
