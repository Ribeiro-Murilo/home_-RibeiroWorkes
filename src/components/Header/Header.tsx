import React from 'react';
import type { HeaderProps } from '../../types';
import './Header.css';

const Header: React.FC<HeaderProps> = ({
  title,
  subtitle, 
  description,
  className = ''
}) => {
  return (
    <header className={`hero ${className}`.trim()}>
      <div className="container">
        <h1 className="hero-title">{title}</h1>
        <p className="hero-subtitle">{subtitle}</p>
        <div className="hero-description">
          <p>{description}</p>
        </div>
      </div>
    </header>
  );
};

export default Header;