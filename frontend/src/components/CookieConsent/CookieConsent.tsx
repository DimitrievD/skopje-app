import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { setTrackingPreferences, getTrackingPreferences } from '../../services/trackingService';
import styles from './CookieConsent.module.css';

interface TrackingPreferences {
  analytics_enabled: boolean;
  marketing_enabled: boolean;
  functional_enabled: boolean;
  updated_at?: string;
}

const CookieConsent: React.FC = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState<TrackingPreferences>({
    analytics_enabled: true,
    marketing_enabled: false,
    functional_enabled: true
  });
  // Debug mode - set to true to always show banner for testing
  const DEBUG_MODE = false;  useEffect(() => {
    const checkConsentStatus = async () => {
      try {
        // Debug mode - always show banner for testing
        if (DEBUG_MODE) {
          console.log('Debug mode: forcing banner to show');
          setShowBanner(true);
          return;
        }

        // Check if user has already given consent
        const cookieValue = getCookie('tracking_preferences');
        console.log('Cookie consent status:', { cookieValue });
        
        if (!cookieValue) {
          // Show banner if no preferences are set
          console.log('No cookie preferences found, showing banner');
          setShowBanner(true);
        } else {
          // Load existing preferences
          console.log('Loading existing preferences');
          try {
            const existingPrefs = await getTrackingPreferences();
            setPreferences(existingPrefs);
            setShowBanner(false); // Explicitly hide banner if preferences exist
          } catch (error) {
            console.log('Error loading preferences, showing banner');
            setShowBanner(true);
          }
        }
      } catch (error) {
        console.error('Error checking consent status:', error);
        setShowBanner(true);
      }
    };

    checkConsentStatus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Add/remove body class when banner visibility changes
  useEffect(() => {
    if (showBanner) {
      document.body.classList.add('cookie-consent-visible');
    } else {
      document.body.classList.remove('cookie-consent-visible');
    }

    // Cleanup on unmount
    return () => {
      document.body.classList.remove('cookie-consent-visible');
    };
  }, [showBanner]);

  const getCookie = (name: string): string | null => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) {
      return parts.pop()?.split(';').shift() || null;
    }
    return null;
  };

  const handleAcceptNecessary = async () => {
    const newPreferences = {
      analytics_enabled: false,
      marketing_enabled: false,
      functional_enabled: true // Keep only necessary/functional cookies
    };
    
    await setTrackingPreferences(newPreferences);
    setPreferences(newPreferences);
    setShowBanner(false);
  };

  const handleAcceptAll = async () => {
    const newPreferences = {
      analytics_enabled: true,
      marketing_enabled: true,
      functional_enabled: true
    };
    
    await setTrackingPreferences(newPreferences);
    setPreferences(newPreferences);
    setShowBanner(false);
  };
  const handleShowSettings = () => {
    setShowSettings(true);
  };

  const handleSaveSettings = async () => {
    await setTrackingPreferences(preferences);
    setShowSettings(false);
    setShowBanner(false);
  };

  const handleCancelSettings = () => {
    setShowSettings(false);
  };

  const handlePreferenceChange = (key: keyof TrackingPreferences, value: boolean) => {
    setPreferences(prev => ({
      ...prev,
      [key]: value
    }));
  };  const cookieConsentContent = (
    <>
      {showBanner && (
        <div className={styles.cookieConsent}>
          <div className={styles.consentContent}>          <div className={styles.consentText}>
              <h4>🍪 We value your privacy</h4>
              <p>
                We use cookies to improve your experience and analyze site usage. 
                You can choose which types of cookies to accept. {' '}
                <a href="/privacy" target="_blank" rel="noopener noreferrer">
                  Learn more
                </a>
              </p>
            </div>          <div className={styles.consentActions}>
              <button 
                className={styles.necessaryBtn}
                onClick={handleAcceptNecessary}
              >
                Only Necessary
              </button>
              <button 
                className={styles.settingsBtn}
                onClick={handleShowSettings}
              >
                Manage
              </button>
              <button 
                className={styles.acceptBtn}
                onClick={handleAcceptAll}
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}

      {showSettings && (
        <div className={styles.settingsModal}>
          <div className={styles.settingsContent}>
            <div className={styles.settingsHeader}>
              <h3>Cookie Settings</h3>
              <p>Choose which cookies you want to allow. You can change these settings at any time.</p>
            </div>

            <div className={styles.settingsGroup}>
              <div className={styles.settingItem}>
                <div className={styles.settingInfo}>
                  <h4>Necessary Cookies</h4>
                  <p>These cookies are essential for the website to function properly. They cannot be disabled.</p>
                </div>
                <label className={styles.switch}>
                  <input 
                    type="checkbox" 
                    checked={true}
                    disabled={true}
                  />
                  <span className={styles.slider}></span>
                </label>
              </div>
            </div>

            <div className={styles.settingsGroup}>
              <div className={styles.settingItem}>
                <div className={styles.settingInfo}>
                  <h4>Functional Cookies</h4>
                  <p>These cookies enable enhanced functionality and personalization, such as remembering your preferences.</p>
                </div>
                <label className={styles.switch}>
                  <input 
                    type="checkbox" 
                    checked={preferences.functional_enabled}
                    onChange={(e) => handlePreferenceChange('functional_enabled', e.target.checked)}
                  />
                  <span className={styles.slider}></span>
                </label>
              </div>
            </div>

            <div className={styles.settingsGroup}>
              <div className={styles.settingItem}>
                <div className={styles.settingInfo}>
                  <h4>Analytics Cookies</h4>
                  <p>These cookies help us understand how visitors interact with our website by collecting anonymous information.</p>
                </div>
                <label className={styles.switch}>
                  <input 
                    type="checkbox" 
                    checked={preferences.analytics_enabled}
                    onChange={(e) => handlePreferenceChange('analytics_enabled', e.target.checked)}
                  />
                  <span className={styles.slider}></span>
                </label>
              </div>
            </div>

            <div className={styles.settingsGroup}>
              <div className={styles.settingItem}>
                <div className={styles.settingInfo}>
                  <h4>Marketing Cookies</h4>
                  <p>These cookies are used to track visitors across websites to display relevant advertisements.</p>
                </div>
                <label className={styles.switch}>
                  <input 
                    type="checkbox" 
                    checked={preferences.marketing_enabled}
                    onChange={(e) => handlePreferenceChange('marketing_enabled', e.target.checked)}
                  />
                  <span className={styles.slider}></span>
                </label>
              </div>
            </div>

            <div className={styles.settingsActions}>
              <button 
                className={styles.cancelBtn}
                onClick={handleCancelSettings}
              >
                Cancel
              </button>
              <button 
                className={styles.saveBtn}
                onClick={handleSaveSettings}
              >
                Save Settings
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
  // Render using React Portal to ensure it's at the document body level
  if (typeof document === 'undefined') {
    return null; // Server-side rendering protection
  }
  
  return createPortal(cookieConsentContent, document.body);
};

export default CookieConsent;
