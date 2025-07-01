import React from 'react';
import { useRippleEffect } from '../../hooks/useAnimations';

interface AnimatedButtonProps {
    children: React.ReactNode;
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    variant?: 'primary' | 'secondary' | 'ghost' | 'success' | 'error';
    size?: 'small' | 'medium' | 'large';
    animation?: 'bounce' | 'pulse' | 'wiggle' | 'heartbeat' | 'glow';
    disabled?: boolean;
    loading?: boolean;
    className?: string;
    type?: 'button' | 'submit' | 'reset';
}

const AnimatedButton: React.FC<AnimatedButtonProps> = ({
    children,
    onClick,
    variant = 'primary',
    size = 'medium',
    animation = 'bounce',
    disabled = false,
    loading = false,
    className = '',
    type = 'button'
}) => {
    const { ref, createRipple } = useRippleEffect<HTMLButtonElement>();

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (disabled || loading) return;
        
        createRipple(e);
        onClick?.(e);
    };

    const getVariantClass = () => {
        switch (variant) {
            case 'secondary': return 'btn-secondary';
            case 'ghost': return 'btn-ghost';
            case 'success': return 'success-state';
            case 'error': return 'error-state';
            default: return 'btn-emotional';
        }
    };

    const getSizeClass = () => {
        switch (size) {
            case 'small': return 'btn-small';
            case 'large': return 'btn-large';
            default: return '';
        }
    };

    const getAnimationClass = () => {
        if (disabled || loading) return '';
        return `hover-${animation}`;
    };

    const classes = [
        'micro-interaction',
        getVariantClass(),
        getSizeClass(),
        getAnimationClass(),
        loading ? 'loading-state' : '',
        disabled ? 'disabled-state' : '',
        className
    ].filter(Boolean).join(' ');

    return (
        <button
            ref={ref}
            type={type}
            className={classes}
            onClick={handleClick}
            disabled={disabled || loading}
            style={{
                position: 'relative',
                overflow: 'hidden',
                padding: size === 'small' ? '8px 16px' : size === 'large' ? '16px 32px' : '12px 24px',
                fontSize: size === 'small' ? '0.875rem' : size === 'large' ? '1.125rem' : '1rem',
                opacity: disabled ? 0.6 : 1,
                cursor: disabled || loading ? 'not-allowed' : 'pointer'
            }}
        >
            {loading && (
                <span className="loading-dots" style={{ marginRight: '8px' }}>
                    Loading
                </span>
            )}
            {children}
        </button>
    );
};

export default AnimatedButton;
