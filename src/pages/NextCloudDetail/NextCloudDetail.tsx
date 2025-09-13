import React from 'react';
import { Link } from 'react-router-dom';
import Breadcrumb from '../../components/Breadcrumb';
import type { BaseComponentProps } from '../../types';
import './NextCloudDetail.css';

interface NextCloudDetailProps extends BaseComponentProps {}

const NextCloudDetail: React.FC<NextCloudDetailProps> = ({ 
  className = '', 
  ...props 
}) => {
  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'NextCloud', isActive: true }
  ];

  const features = [
    {
      title: 'Armazenamento Seguro',
      description: 'Arquivos criptografados e hospedados em casa, garantindo total controle sobre seus dados.',
      icon: '🔒'
    },
    {
      title: 'Sincronização Multi-dispositivo',
      description: 'Acesse seus arquivos de qualquer lugar com sincronização automática entre dispositivos.',
      icon: '🔄'
    },
    {
      title: 'Colabora Office',
      description: 'Edição colaborativa de documentos Office integrada com OnlyOffice.',
      icon: '📝'
    },
    {
      title: 'Calendário e Contatos',
      description: 'Gerencie calendários, eventos e contatos com integração CalDAV e CardDAV.',
      icon: '📅'
    },
    {
      title: 'Compartilhamento Seguro',
      description: 'Compartilhe arquivos e pastas com controle granular de permissões.',
      icon: '🤝'
    },
    {
      title: 'Backup Automático',
      description: 'Backup automático de fotos do celular e sincronização de arquivos importantes.',
      icon: '💾'
    }
  ];

  const technicalSpecs = [
    { label: 'Versão', value: 'NextCloud 28.0.x' },
    { label: 'Storage', value: '200GB HDD' },
    { label: 'SSL', value: 'Let\'s Encrypt via Cloudflare' },
    { label: 'Database', value: 'MySQL 8.0' },
    { label: 'PHP', value: 'PHP 8.2 + OPcache' },
    { label: 'Proxy', value: 'Nginx Reverse Proxy' },
    { label: 'Container', value: 'Docker' }
  ];

  return (
    <div className={`nextcloud-detail ${className}`.trim()} {...props}>
      <Breadcrumb items={breadcrumbItems} />
      
      <main className="detail-content">
        <div className="container">
          {/* Hero Section */}
          <header className="detail-hero">
            <div className="hero-content">
              <div className="hero-icon">☁️</div>
              <h1 className="hero-title">NextCloud</h1>
              <p className="hero-subtitle">
                Sua nuvem pessoal com total controle e privacidade
              </p>
              <div className="hero-actions">
                <a 
                  href="https://cloud.ribeiroworkes.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Acessar NextCloud
                  <span aria-hidden="true">→</span>
                </a>
                <Link to="/" className="btn-secondary">
                  ← Voltar ao Início
                </Link>
              </div>
            </div>
          </header>

          {/* Features Grid */}
          <section className="features-section">
            <h2 className="section-title">Recursos Principais</h2>
            <div className="features-grid">
              {features.map((feature, index) => (
                <div key={`feature-${index}`} className="feature-card">
                  <div className="feature-icon">{feature.icon}</div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Specifications */}
          <section className="specs-section">
            <h2 className="section-title">Especificações Técnicas</h2>
            <div className="specs-grid">
              {technicalSpecs.map((spec, index) => (
                <div key={`spec-${index}`} className="spec-item">
                  <dt className="spec-label">{spec.label}</dt>
                  <dd className="spec-value">{spec.value}</dd>
                </div>
              ))}
            </div>
          </section>

          {/* Architecture */}
          <section className="architecture-section">
            <h2 className="section-title">Arquitetura</h2>
            <div className="architecture-content">
              <div className="architecture-text">
                <h3>Infraestrutura Resiliente</h3>
                <p>
                  O NextCloud é executado em um ambiente Docker containerizado no servidor Proxmox, 
                  garantindo isolamento, facilidade de backup e atualizações sem interrupção.
                </p>
                <ul className="architecture-list">
                  <li>Container Docker com volumes persistentes</li>
                  <li>Proxy reverso Nginx para performance</li>
                  <li>SSL/TLS via Cloudflare com certificados automáticos</li>
                </ul>
              </div>
              <div className="architecture-diagram">
                <div className="diagram-box">
                  <h4>🌐 Internet</h4>
                  <div className="arrow">↓</div>
                  <h4>☁️ Cloudflare Tunnel</h4>
                  <div className="arrow">↓</div>
                  <h4>🔒 Nginx Proxy</h4>
                  <div className="arrow">↓</div>
                  <h4>🐳 NextCloud Container</h4>
                  <div className="arrow">↓</div>
                  <h4>🗄️ MySQL Database</h4>
                </div>
              </div>
            </div>
          </section>

          {/* Security */}
          <section className="security-section">
            <h2 className="section-title">Segurança</h2>
            <div className="security-content">
              <div className="security-features">
                <div className="security-item">
                  <span className="security-icon">🔐</span>
                  <div>
                    <h4>Criptografia End-to-End</h4>
                    <p>Arquivos criptografados no servidor e em trânsito</p>
                  </div>
                </div>
                <div className="security-item">
                  <span className="security-icon">🛡️</span>
                  <div>
                    <h4>Autenticação 2FA</h4>
                    <p>Login seguro com TOTP ou aplicativo autenticador</p>
                  </div>
                </div>
                <div className="security-item">
                  <span className="security-icon">🔍</span>
                  <div>
                    <h4>Logs de Auditoria</h4>
                    <p>Monitoramento completo de acessos e modificações</p>
                  </div>
                </div>
                <div className="security-item">
                  <span className="security-icon">🚪</span>
                  <div>
                    <h4>VPN/Tunnel Acesso</h4>
                    <p>Acesso seguro via Cloudflare Tunnel sem exposição de portas</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
};

export default NextCloudDetail;