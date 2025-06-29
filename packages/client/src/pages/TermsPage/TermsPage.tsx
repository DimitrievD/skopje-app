import React from 'react';
import styles from '../PrivacyPage/PrivacyPage.module.css';

const TermsPage: React.FC = () => {
  return (
    <div className={styles.privacyPage}>
      <h1>Terms of Service</h1>
      
      <h2>Introduction</h2>
      <p>
        Welcome to YourSkopje! These terms of service govern your use of our website and services. 
        By using our platform, you agree to these terms.
      </p>

      <h2>Use of Service</h2>
      
      <h3>Acceptable Use</h3>
      <ul>
        <li>Use the service for lawful purposes only</li>
        <li>Respect other users and their content</li>
        <li>Do not spam or post inappropriate content</li>
        <li>Follow community guidelines</li>
      </ul>

      <h3>User Accounts</h3>
      <ul>
        <li>You are responsible for your account security</li>
        <li>Provide accurate information</li>
        <li>Notify us of any unauthorized access</li>
        <li>One account per person</li>
      </ul>

      <h2>Event Creation</h2>
      <p>
        When creating events on our platform, you agree that:
      </p>
      <ul>
        <li>All event information is accurate and truthful</li>
        <li>You have the right to promote the event</li>
        <li>You comply with local laws and regulations</li>
        <li>You will not create spam or duplicate events</li>
      </ul>

      <h2>Content</h2>
      
      <h3>Your Content</h3>
      <p>
        You retain ownership of content you create, but grant us a license to display and distribute it on our platform.
      </p>

      <h3>Our Content</h3>
      <p>
        All content on YourSkopje, including text, images, and code, is protected by intellectual property laws.
      </p>

      <h2>Prohibited Activities</h2>
      <ul>
        <li>Illegal activities or content</li>
        <li>Harassment or abuse of other users</li>
        <li>Spam or unsolicited communications</li>
        <li>Attempting to hack or disrupt the service</li>
        <li>Impersonating others</li>
      </ul>

      <h2>Termination</h2>
      <p>
        We reserve the right to terminate accounts that violate these terms. You may also delete your account at any time.
      </p>

      <h2>Liability</h2>
      <p>
        YourSkopje provides the platform "as is" and is not liable for any damages arising from your use of the service.
      </p>

      <h2>Changes to Terms</h2>
      <p>
        We may update these terms from time to time. Continued use of the service constitutes acceptance of new terms.
      </p>

      <div className={styles.contactInfo}>
        <h2>Contact</h2>
        <p>
          If you have questions about these terms, please contact us at:
        </p>
        <p>
          <strong>Email:</strong> legal@yourskopje.com<br />
          <strong>Address:</strong> YourSkopje, Skopje, North Macedonia
        </p>
      </div>

      <p className={styles.lastUpdated}>
        Last updated: {new Date().toLocaleDateString()}
      </p>
    </div>
  );
};

export default TermsPage;
