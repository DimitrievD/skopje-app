import React from 'react';
import { OAuthHandler } from '../../components/auth/GoogleAuth';

/**
 * OAuth Success Page
 * Handles successful OAuth authentication callback
 */
const OAuthSuccessPage: React.FC = () => {
    return <OAuthHandler />;
};

export default OAuthSuccessPage;
