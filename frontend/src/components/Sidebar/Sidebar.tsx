import React from 'react';
import { Link } from 'react-router-dom';
import { useAnimation, useRippleEffect } from '../../hooks/useAnimations';
import styles from './Sidebar.module.css';
import { trackEvent } from '../../services/trackingService';

interface SidebarItemProps {
    imageUrl: string;
    imageAlt: string;
    title: string;
    description: string;
    linkTo: string;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ imageUrl, imageAlt, title, description, linkTo }) => {
    const { ref, createRipple } = useRippleEffect<HTMLAnchorElement>();

    return (
        <Link 
            ref={ref}
            to={linkTo} 
            className={`${styles.sidebarItem} card-lift micro-interaction hover-glow`}
            onClick={(e) => {
                createRipple(e);
                trackEvent('sidebar_click', { itemTitle: title });
            }}
        >
            <img src={imageUrl} alt={imageAlt} className="hover-scale-subtle" />
            <h4 className="hover-lift">{title}</h4>
            <p>{description}</p>
        </Link>
    );
};

const Sidebar: React.FC = () => {
    const { ref: sidebarRef } = useAnimation({ 
        threshold: 0.1, 
        triggerOnce: true,
        delay: 100 
    });

    return (
        <aside 
            ref={sidebarRef}
            className={`${styles.sidebar} fade-in-left container-emotional`}
        >
            <SidebarItem
                imageUrl="https://placehold.co/120x80/222831/FECD1A?text=Tourism"
                imageAlt="Tourism"
                title="Tourism"
                description="Discover Skopje's rich history, from ancient Roman ruins to Ottoman architecture."
                linkTo="/tourism"
            />
            <SidebarItem
                imageUrl="https://placehold.co/120x80/222831/FECD1A?text=Culture"
                imageAlt="Culture"
                title="Culture"
                description="Experience the vibrant cultural scene with museums, galleries, and theaters."
                linkTo="/culture"
            />            <SidebarItem
                imageUrl="https://placehold.co/120x80/222831/FECD1A?text=Food"
                imageAlt="Food"
                title="Food"
                description="Taste authentic Macedonian cuisine in traditional restaurants and modern eateries."
                linkTo="/food"
            />
        </aside>
    );
};

export default Sidebar;