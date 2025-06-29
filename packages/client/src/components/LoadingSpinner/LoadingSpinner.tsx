import React from 'react';
import styles from './LoadingSpinner.module.css';

interface LoadingSpinnerProps {
    size?: 'small' | 'medium' | 'large';
    message?: string;
    variant?: 'default' | 'dots' | 'pulse' | 'skeleton';
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
    size = 'medium', 
    message = 'Loading...',
    variant = 'default'
}) => {
    if (variant === 'skeleton') {
        return (
            <div className={`${styles.container} fade-in-up`}>
                <div className="skeleton" style={{ 
                    height: size === 'small' ? '40px' : size === 'medium' ? '60px' : '80px',
                    borderRadius: 'var(--border-radius)',
                    marginBottom: '1rem'
                }}></div>
                {message && <p className={`${styles.message} loading-dots`}>{message}</p>}
            </div>
        );
    }

    if (variant === 'dots') {
        return (
            <div className={`${styles.container} fade-in-up`}>
                <div className={`${styles.dotsSpinner} ${styles[size]} animate-float`}>
                    <div className="animate-bounce stagger-1"></div>
                    <div className="animate-bounce stagger-2"></div>
                    <div className="animate-bounce stagger-3"></div>
                </div>
                {message && <p className={`${styles.message} animate-text-reveal`}>{message}</p>}
            </div>
        );
    }

    if (variant === 'pulse') {
        return (
            <div className={`${styles.container} fade-in-up`}>
                <div className={`${styles.pulseSpinner} ${styles[size]} animate-breathe animate-glow-pulse`}></div>
                {message && <p className={`${styles.message} animate-text-reveal`}>{message}</p>}
            </div>
        );
    }

    return (
        <div className={`${styles.container} fade-in-up`}>
            <div className={`${styles.spinner} ${styles[size]} animate-gradient-shift`}></div>
            {message && <p className={`${styles.message} loading-dots animate-text-reveal`}>{message}</p>}
        </div>
    );
};

export default LoadingSpinner;
