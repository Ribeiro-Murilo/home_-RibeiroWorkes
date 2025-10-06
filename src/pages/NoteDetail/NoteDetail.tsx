import React from 'react';
import { Link } from 'react-router-dom';
import Breadcrumb from '../../components/Breadcrumb';
import type { BaseComponentProps } from '../../types';
import './NoteDetail.css';

interface NoteDetailProps extends BaseComponentProps {}

const NoteDetail: React.FC<NoteDetailProps> = ({ 
  className = '', 
  ...props 
}) => {
  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Note', isActive: true }
  ];

  const features = [
    {
      title: 'Edição Colaborativa em Tempo Real',
      description: 'Múltiplos usuários editando simultaneamente com sincronização instantânea e cursor em tempo real.',
      icon: '✏️'
    },
    {
      title: 'Markdown Avançado',
      description: 'Suporte completo a Markdown com extensões matemáticas, diagramas Mermaid e tabelas.',
      icon: '📝'
    },
    {
      title: 'Histórico e Versionamento',
      description: 'Controle de versões automático com histórico completo de alterações e possibilidade de reverter.',
      icon: '📚'
    },
    {
      title: 'Exportação Múltipla',
      description: 'Exportação para PDF, HTML, Word, LaTeX e outros formatos mantendo a formatação original.',
      icon: '📄'
    },
    {
      title: 'Autenticação e Permissões',
      description: 'Sistema de usuários com diferentes níveis de acesso e permissões granulares por documento.',
      icon: '🔐'
    }
  ];

  const technicalSpecs = [
    { label: 'Versão', value: 'HedgeDoc 1.9.x' },
    { label: 'Storage', value: '100GB HDD' },
    { label: 'SSL', value: 'Let\'s Encrypt via Cloudflare' },
    { label: 'Database', value: 'PostgreSQL' },
    { label: 'Container', value: 'Docker Compose' }
  ];

  return (
    <div className={`hedgedoc-detail ${className}`.trim()} {...props}>
      <Breadcrumb items={breadcrumbItems} />
      
      <main className="detail-content">
        <div className="container">
          {/* Hero Section */}
          <header className="detail-hero">
            <div className="hero-content">
              <div className="hero-icon">📝</div>
              <h1 className="hero-title">HedgeDoc</h1>
              <p className="hero-subtitle">
                Plataforma de documentação colaborativa em tempo real
              </p>
              <div className="hero-actions">
                <a 
                  href="https://hedgedoc.ribeiroworkes.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Acessar HedgeDoc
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
            <h2 className="section-title">Recursos do HedgeDoc</h2>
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

          {/* Preview Section */}
          <section className="preview-section">
            <h2 className="section-title">Preview do HedgeDoc</h2>
            <div className="preview-content">
              <div className="preview-description">
                <h3>Interface Moderna e Intuitiva</h3>
                <p>
                  O HedgeDoc oferece uma interface limpa e moderna para edição colaborativa de documentos. 
                  Veja como funciona na prática:
                </p>
                <ul className="preview-features">
                  <li>Editor Markdown com preview em tempo real</li>
                  <li>Colaboração simultânea com indicadores de usuários</li>
                  <li>Histórico de versões com diff visual</li>
                  <li>Exportação para múltiplos formatos</li>
                </ul>
              </div>
              <div className="preview-container">
                <div className="preview-frame">
                  <iframe
                    src="https://note.ribeiroworkes.com"
                    title="HedgeDoc Preview"
                    className="preview-iframe"
                    sandbox="allow-scripts allow-same-origin allow-forms"
                    loading="lazy"
                  />
                  <div className="preview-overlay">
                    <div className="preview-info">
                      <span className="preview-badge">🔗 Acesso Direto</span>
                      <a 
                        href="https://note.ribeiroworkes.com" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="preview-link"
                      >
                        Abrir em Nova Aba →
                      </a>
                    </div>
                  </div>
                </div>
              </div>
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
                 <h3>Infraestrutura de Documentação</h3>
                 <p>
                   O HedgeDoc é executado em um ambiente Docker containerizado com PostgreSQL e Redis, 
                   garantindo alta performance para edição colaborativa e sincronização em tempo real.
                 </p>
                 <ul className="architecture-list">
                   <li>Container Docker com volumes persistentes para documentos</li>
                   <li>PostgreSQL para armazenamento de metadados e histórico</li>
                   <li>Redis para cache de sessões e sincronização em tempo real</li>
                 </ul>
               </div>
               <div className="architecture-diagram">
                 <div className="diagram-box">
                   <h4>🌐 Internet</h4>
                   <div className="arrow">↓</div>
                   <h4>☁️ Cloudflare Tunnel</h4>
                   <div className="arrow">↓</div>
                   <h4>📝 HedgeDoc Container</h4>
                   <div className="arrow">↓</div>
                   <h4>🗄️ PostgreSQL + Redis</h4>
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
                     <h4>Autenticação Segura</h4>
                     <p>Sistema de login com suporte a OAuth, LDAP e autenticação local</p>
                   </div>
                 </div>
                 <div className="security-item">
                   <span className="security-icon">🛡️</span>
                   <div>
                     <h4>Permissões Granulares</h4>
                     <p>Controle de acesso por documento com diferentes níveis de permissão</p>
                   </div>
                 </div>
                 <div className="security-item">
                   <span className="security-icon">🔍</span>
                   <div>
                     <h4>Histórico de Alterações</h4>
                     <p>Auditoria completa de todas as modificações com rastreamento de usuários</p>
                   </div>
                 </div>
                 <div className="security-item">
                   <span className="security-icon">🚪</span>
                   <div>
                     <h4>Acesso Seguro</h4>
                     <p>HTTPS obrigatório com certificados SSL automáticos via Cloudflare</p>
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

export default NoteDetail;