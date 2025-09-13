import React from 'react';
import { Link } from 'react-router-dom';
import type { BreadcrumbItem, BaseComponentProps } from '../../types';
import './Breadcrumb.css';

interface BreadcrumbProps extends BaseComponentProps {
  readonly items: readonly BreadcrumbItem[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ 
  items, 
  className = '',
  ...props 
}) => {
  if (items.length === 0) return null;

  return (
    <nav 
      className={`breadcrumb ${className}`.trim()} 
      aria-label="Breadcrumb navigation"
      {...props}
    >
      <ol className="breadcrumb-list">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          
          return (
            <li 
              key={`breadcrumb-${index}`}
              className={`breadcrumb-item ${item.isActive ? 'active' : ''}`.trim()}
            >
              {!isLast && item.path ? (
                <Link 
                  to={item.path}
                  className="breadcrumb-link"
                  aria-label={`Navegar para ${item.label}`}
                >
                  {item.label}
                </Link>
              ) : (
                <span 
                  className="breadcrumb-current"
                  aria-current={isLast ? 'page' : undefined}
                >
                  {item.label}
                </span>
              )}
              
              {!isLast && (
                <span className="breadcrumb-separator" aria-hidden="true">
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb;