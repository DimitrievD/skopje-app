import React from 'react';
import styles from './Sidebar.module.css';
import { trackEvent } from '../../services/trackingService'; // Import the service

interface SidebarItemProps {
    //... (keep existing props)
}

const SidebarItem: React.FC<SidebarItemProps> = ({ imageUrl, imageAlt, title, description }) => (
    <div 
      className={styles.sidebarItem} 
      onClick={() => trackEvent('sidebar_click', { itemTitle: title })} // Add click tracking
    >
        <img src={imageUrl} alt={imageAlt} />
        <h4>{title}</h4>
        <p>{description}</p>
    </div>
);

// ... (rest of the file remains the same)
export default Sidebar;