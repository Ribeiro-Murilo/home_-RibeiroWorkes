import React from 'react';
import type { FooterProps } from '../../types';
import { INFRASTRUCTURE_INFO, TECHNOLOGIES, SITE_CONFIG } from '../../constants/projects';
import './Footer.css';

const Footer: React.FC<FooterProps> = ({ className = '' }) => {
  const currentYear = SITE_CONFIG.year;
  const author = SITE_CONFIG.author;

  return (
    <footer className={`footer ${className}`.trim()}>
      <div className="container">
        <div className="footer-content">
          <section className="footer-section">
            <h4>Infraestrutura</h4>
            <p>{INFRASTRUCTURE_INFO.server}</p>
            <p>{INFRASTRUCTURE_INFO.dns}</p>
            <p>{INFRASTRUCTURE_INFO.access}</p>
          </section>
          
          <section className="footer-section">
            <h4>Tecnologias</h4>
            {TECHNOLOGIES.map((tech, index) => (
              <p key={`tech-${index}`}>{tech.name}</p>
            ))}
          </section>
          
          <section className="footer-section">
            <h4>Serviços</h4>
            {INFRASTRUCTURE_INFO.domains.map((domain, index) => (
              <p key={`domain-${index}`}>
                <a 
                  href={domain.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                  aria-label={`Acessar ${domain.service}`}
                >
                  {domain.name}
                </a>
              </p>
            ))}
          </section>
          
          <section className="footer-section">
            <h4>Contato</h4>
            <p>Este é um projeto pessoal</p>
            <p>Hospedado com 💚 em casa</p>
          </section>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} {author} - Projetos Pessoais</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;