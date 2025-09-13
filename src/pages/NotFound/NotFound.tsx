import React from 'react';
import { Link } from 'react-router-dom';
import type { BaseComponentProps } from '../../types';
import './NotFound.css';

interface NotFoundProps extends BaseComponentProps {}

const NotFound: React.FC<NotFoundProps> = ({ 
  className = '', 
  ...props 
}) => {
  return (
    <div className={`not-found ${className}`.trim()} {...props}>
      <div className="container">
        <div className="not-found-content">
          <div className="error-icon">🚧</div>
          <h1 className="error-title">404</h1>
          <h2 className="error-subtitle">Página não encontrada</h2>
          <p className="error-description">
            A página que você está procurando não existe ou foi movida.
          </p>
          
          <div className="error-actions">
            <Link to="/" className="btn-primary">
              ← Voltar ao Início
            </Link>
            
            <div className="suggestions">
              <p>Você pode acessar:</p>
              <ul className="suggestion-links">
                <li>
                  <Link to="/nextcloud">☁️ NextCloud</Link>
                </li>
                <li>
                  <Link to="/proxmox">🖥️ Proxmox</Link>
                </li>
                <li>
                  <a 
                    href="https://cloud.ribeiroworkes.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    🌐 Cloud Direto
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;