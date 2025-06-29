import React from 'react';
import { OAuthHandler } from '../../components/auth/GoogleAuth';

/**
 * OAuth Error Page
 * Handles OAuth authentication errors
 */
const OAuthErrorPage: React.FC = () => {
    return <OAuthHandler />;
};

export default OAuthErrorPage;
