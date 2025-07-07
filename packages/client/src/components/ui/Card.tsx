import React from 'react';
import '../NewHomepage.css';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hover?: boolean;
}

const Card: React.FC<CardProps> = ({
  children,
  className = '',
  onClick,
  hover = false,
}) => {
  const baseClasses = 'card-base';
  const hoverClasses = hover ? 'card-hover' : '';
  const classes = `${baseClasses} ${hoverClasses} ${className}`.trim();

  if (onClick) {
    return (
      <div className={classes} onClick={onClick} role="button" tabIndex={0}>
        {children}
      </div>
    );
  }

  return <div className={classes}>{children}</div>;
};

export default Card;
