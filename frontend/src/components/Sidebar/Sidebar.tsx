import React from 'react';
import styles from './Sidebar.module.css';
import { trackEvent } from '../../services/trackingService';

interface SidebarItemProps {
    imageUrl: string;
    imageAlt: string;
    title: string;
    description: string;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ imageUrl, imageAlt, title, description }) => (
    <div 
      className={styles.sidebarItem} 
      onClick={() => trackEvent('sidebar_click', { itemTitle: title })}
    >
        <img src={imageUrl} alt={imageAlt} />
        <h4>{title}</h4>
        <p>{description}</p>
    </div>
);

const Sidebar: React.FC = () => {
    return (
        <aside className={styles.sidebar}>
            <SidebarItem
                imageUrl="https://placehold.co/120x80/222831/FECD1A?text=Tourism"
                imageAlt="Tourism"
                title="Tourism"
                description="Discover Skopje's rich history, from ancient Roman ruins to Ottoman architecture."
            />
            <SidebarItem
                imageUrl="https://placehold.co/120x80/222831/FECD1A?text=Culture"
                imageAlt="Culture"
                title="Culture"
                description="Experience the vibrant cultural scene with museums, galleries, and theaters."
            />
            <SidebarItem
                imageUrl="https://placehold.co/120x80/222831/FECD1A?text=Food"
                imageAlt="Food"
                title="Food"
                description="Taste authentic Macedonian cuisine in traditional restaurants and modern eateries."
            />
        </aside>
    );
};

export default Sidebar;