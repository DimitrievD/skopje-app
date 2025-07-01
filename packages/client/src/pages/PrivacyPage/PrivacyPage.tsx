import React from 'react';
import styles from './PrivacyPage.module.css';

const PrivacyPage: React.FC = () => {
  return (
    <div className={styles.privacyPage}>
      <h1>Privacy Policy</h1>
      
      <h2>Introduction</h2>
      <p>
        Welcome to YourSkopje! We respect your privacy and are committed to protecting your personal data. 
        This privacy policy explains how we collect, use, and protect your information when you visit our website.
      </p>

      <h2>Information We Collect</h2>
      
      <h3>Personal Information</h3>
      <ul>
        <li>Email address (when you register or contact us)</li>
        <li>Name (when you create an account)</li>
        <li>Profile information (optional)</li>
      </ul>

      <h3>Automatically Collected Information</h3>
      <ul>
        <li>IP address</li>
        <li>Browser type and version</li>
        <li>Device information</li>
        <li>Pages visited and time spent</li>
        <li>Referring website</li>
        <li>Screen resolution</li>
      </ul>

      <h2>How We Use Cookies</h2>
      
      <h3>Necessary Cookies</h3>
      <p>
        These cookies are essential for the website to function properly. They enable basic functionality 
        such as security, authentication, and remembering your cookie preferences.
      </p>

      <h3>Functional Cookies</h3>
      <p>
        These cookies enable enhanced functionality and personalization, such as remembering your language 
        preference and login status.
      </p>

      <h3>Analytics Cookies</h3>
      <p>
        We use analytics cookies to understand how visitors interact with our website. This helps us 
        improve our services and user experience. The data collected is anonymous and aggregated.
      </p>

      <h3>Marketing Cookies</h3>
      <p>
        These cookies are used to track visitors across websites to display relevant advertisements. 
        They may be set by us or by third-party advertising partners.
      </p>

      <h2>How We Use Your Information</h2>
      <ul>
        <li>To provide and maintain our services</li>
        <li>To improve user experience</li>
        <li>To analyze website usage and performance</li>
        <li>To send important notifications about your account</li>
        <li>To prevent fraud and abuse</li>
        <li>To comply with legal obligations</li>
      </ul>

      <h2>Data Sharing and Third Parties</h2>
      <p>
        We do not sell your personal information to third parties. We may share your information only in 
        the following circumstances:
      </p>
      <ul>
        <li>With your explicit consent</li>
        <li>To comply with legal requirements</li>
        <li>To protect our rights and property</li>
        <li>With service providers who help us operate our website (they are bound by confidentiality agreements)</li>
      </ul>

      <h2>Your Privacy Rights</h2>
      <p>Under GDPR and other privacy laws, you have the right to:</p>
      <ul>
        <li><strong>Access:</strong> Request copies of your personal data</li>
        <li><strong>Rectification:</strong> Request correction of inaccurate data</li>
        <li><strong>Erasure:</strong> Request deletion of your personal data</li>
        <li><strong>Portability:</strong> Request transfer of your data to another service</li>
        <li><strong>Object:</strong> Object to processing of your personal data</li>
        <li><strong>Restrict:</strong> Request restriction of processing</li>
        <li><strong>Withdraw consent:</strong> Withdraw consent for data processing</li>
      </ul>

      <h2>Cookie Management</h2>
      <p>
        You can manage your cookie preferences at any time by clicking on the cookie settings link 
        in our website footer or by adjusting your browser settings. Please note that disabling 
        certain cookies may affect website functionality.
      </p>

      <h2>Data Retention</h2>
      <p>
        We retain your personal information for as long as necessary to provide our services and 
        comply with legal obligations. Analytics data is typically retained for 90 days unless 
        you request earlier deletion.
      </p>

      <h2>Data Security</h2>
      <p>
        We implement appropriate technical and organizational measures to protect your personal data 
        against unauthorized access, alteration, disclosure, or destruction. However, no method of 
        internet transmission is 100% secure.
      </p>

      <h2>Children's Privacy</h2>
      <p>
        Our services are not directed to children under 16. We do not knowingly collect personal 
        information from children under 16. If you become aware that a child has provided us with 
        personal information, please contact us.
      </p>

      <h2>International Data Transfers</h2>
      <p>
        Your data may be transferred to and processed in countries other than your own. We ensure 
        appropriate safeguards are in place for such transfers.
      </p>

      <h2>Changes to This Policy</h2>
      <p>
        We may update this privacy policy from time to time. We will notify you of any significant 
        changes by posting the new policy on this page and updating the "last updated" date.
      </p>

      <div className={styles.contactInfo}>
        <h2>Contact Us</h2>
        <p>
          If you have any questions about this privacy policy or our data practices, please contact us at:
        </p>
        <p>
          <strong>Email:</strong> privacy@yourskopje.com<br />
          <strong>Address:</strong> YourSkopje, Skopje, North Macedonia
        </p>
      </div>

      <p className={styles.lastUpdated}>
        Last updated: {new Date().toLocaleDateString()}
      </p>
    </div>
  );
};

export default PrivacyPage;
