import React from 'react';
import { Link } from 'react-router-dom';
import Breadcrumb from '../../components/Breadcrumb';
import type { BaseComponentProps } from '../../types';
import './ProxmoxDetail.css';

interface ProxmoxDetailProps extends BaseComponentProps {}

const ProxmoxDetail: React.FC<ProxmoxDetailProps> = ({ 
  className = '', 
  ...props 
}) => {
  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Proxmox', isActive: true }
  ];

  const features = [
    {
      title: 'Virtualização KVM',
      description: 'Máquinas virtuais completas com hardware virtualizado para sistemas operacionais completos.',
      icon: '🖥️'
    },
    {
      title: 'Containers LXC',
      description: 'Containers Linux leves e eficientes para aplicações e serviços isolados.',
      icon: '📦'
    },
    {
      title: 'Backup Automático',
      description: 'Sistema de backup integrado com agendamento automático e armazenamento externo.',
      icon: '💾'
    },
    {
      title: 'High Availability',
      description: 'Clustering e migração ao vivo para máxima disponibilidade dos serviços.',
      icon: '⚡'
    },
    {
      title: 'Interface Web',
      description: 'Gerenciamento completo via interface web responsiva e intuitiva.',
      icon: '🌐'
    },
    {
      title: 'Monitoramento',
      description: 'Métricas detalhadas de CPU, RAM, storage e rede em tempo real.',
      icon: '📊'
    }
  ];

  const runningServices = [
    { name: 'Home Assistant', type: 'VM', cpu: '1 vCPU', ram: '512 MB', storage: '1GB' },
    { name: 'NextCloud', type: 'Container LXC', cpu: '2 vCPU', ram: '4GB', storage: '200GB' },
    { name: 'Cloudflare Tunnel', type: 'Container LXC', cpu: '1 vCPU', ram: '512MB', storage: '2GB' },

    // { name: 'Grafana', type: 'Container LXC', cpu: '1 vCPU', ram: '2GB', storage: '10GB' },
  ];

  const hardwareSpecs = [
    { component: 'CPU', details: 'AMD Ryzen 3 3200U (2C/4T)' },
    { component: 'RAM', details: '16GB DDR4-3200' },
    { component: 'Storage SSD', details: '256 GB NVMe M.2 (Sistema + VMs)' },
    { component: 'Storage HDD', details: '1TB WD' },
    { component: 'Network', details: 'Gigabit Ethernet' },
    { component: 'UPS', details: 'APC Smart-UPS 1500VA' }
  ];

  return (
    <div className={`proxmox-detail ${className}`.trim()} {...props}>
      <Breadcrumb items={breadcrumbItems} />
      
      <main className="detail-content">
        <div className="container">
          {/* Hero Section */}
          <header className="detail-hero">
            <div className="hero-content">
              <div className="hero-icon">🖥️</div>
              <h1 className="hero-title">Proxmox VE</h1>
              <p className="hero-subtitle">
                Plataforma de virtualização enterprise para seu laboratório doméstico
              </p>
              <div className="hero-actions">
                <a 
                  href="https://proxmox.ribeiroworkes.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Acessar Proxmox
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
            <h2 className="section-title">Recursos da Plataforma</h2>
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

          {/* Running Services */}
          <section className="services-section">
            <h2 className="section-title">Serviços em Execução</h2>
            <div className="services-grid">
              {runningServices.map((service, index) => (
                <div key={`service-${index}`} className="service-card">
                  <div className="service-header">
                    <h3 className="service-name">{service.name}</h3>
                    <span className={`service-type ${service.type === 'VM' ? 'vm' : 'container'}`}>
                      {service.type}
                    </span>
                  </div>
                  <div className="service-specs">
                    <div className="spec">
                      <span className="spec-label">CPU:</span>
                      <span className="spec-value">{service.cpu}</span>
                    </div>
                    <div className="spec">
                      <span className="spec-label">RAM:</span>
                      <span className="spec-value">{service.ram}</span>
                    </div>
                    <div className="spec">
                      <span className="spec-label">Storage:</span>
                      <span className="spec-value">{service.storage}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Hardware Specifications */}
          <section className="hardware-section">
            <h2 className="section-title">Especificações de Hardware</h2>
            <div className="hardware-content">
              <div className="hardware-grid">
                {hardwareSpecs.map((spec, index) => (
                  <div key={`hardware-${index}`} className="hardware-item">
                    <dt className="hardware-component">{spec.component}</dt>
                    <dd className="hardware-details">{spec.details}</dd>
                  </div>
                ))}
              </div>
              <div className="hardware-summary">
                <h3>Configuração Otimizada</h3>
                <p>
                  Hardware selecionado para balancear performance, eficiência energética e custo-benefício. 
                  A configuração suporta múltiplas VMs e containers simultaneamente com recursos dedicados.
                </p>
                <ul className="hardware-benefits">
                  <li>CPU com gráficos integrados para reduzir consumo</li>
                  <li>Storage híbrido SSD + HDD para performance e capacidade</li>
                  <li>UPS para proteção contra falhas de energia</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Network Architecture */}
          <section className="network-section">
            <h2 className="section-title">Arquitetura de Rede</h2>
            <div className="network-content">
              <div className="network-diagram">
                <div className="network-layer">
                  <h4>🌐 Internet</h4>
                  <div className="network-arrow">↓</div>
                </div>
                <div className="network-layer">
                  <h4>🔒 Cloudflare Tunnel</h4>
                  <div className="network-arrow">↓</div>
                </div>
                <div className="network-layer">
                  <h4>🏠 Router Doméstico</h4>
                  <div className="network-arrow">↓</div>
                </div>
                <div className="network-layer">
                  <h4>🖥️ Proxmox Host</h4>
                  <div className="network-branches">
                    <div className="branch">
                      <div className="network-arrow">↙</div>
                      <span>VM Bridge</span>
                    </div>
                    <div className="branch">
                      <div className="network-arrow">↘</div>
                      <span>Container Network</span>
                    </div>
                  </div>
                </div>
                <div className="network-services">
                  <div className="service-group">
                    <h5>VMs</h5>
                    <span>Home Assistant</span>
                  </div>
                  <div className="service-group">
                    <h5>Containers</h5>
                    <span>NextCloud, Cloudflare Tunnel</span>
                  </div>
                </div>
              </div>
              <div className="network-features">
                <h3>Recursos de Rede</h3>
                <div className="network-feature-list">
                  <div className="network-feature">
                    <span className="feature-icon">🛡️</span>
                    <div>
                      <h4>Isolamento de Rede</h4>
                      <p>VLANs separadas para serviços críticos e desenvolvimento</p>
                    </div>
                  </div>
                  <div className="network-feature">
                    <span className="feature-icon">🔥</span>
                    <div>
                      <h4>Firewall Integrado</h4>
                      <p>Regras granulares de firewall por VM/Container</p>
                    </div>
                  </div>
                  <div className="network-feature">
                    <span className="feature-icon">⚡</span>
                    <div>
                      <h4>Performance</h4>
                      <p>Bridge networking para máxima performance</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Management Features */}
          <section className="management-section">
            <h2 className="section-title">Gerenciamento</h2>
            <div className="management-content">
              <div className="management-cards">
                <div className="management-card">
                  <div className="card-icon">📱</div>
                  <h3>Interface Mobile</h3>
                  <p>Acesso completo via navegador mobile com interface responsiva</p>
                </div>
                <div className="management-card">
                  <div className="card-icon">📈</div>
                  <h3>Métricas em Tempo Real</h3>
                  <p>Monitoramento de CPU, RAM, storage e rede de todos os nós</p>
                </div>
                <div className="management-card">
                  <div className="card-icon">🔧</div>
                  <h3>Automação</h3>
                  <p>Scripts personalizados e APIs para automação de tarefas</p>
                </div>
              </div>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
};

export default ProxmoxDetail;