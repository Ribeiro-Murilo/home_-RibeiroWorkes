import type { Project, InfrastructureInfo, TechnologyInfo } from '../types';

export const PROJECTS: readonly Project[] = [
  {
    id: 1,
    title: "NextCloud",
    description: "Plataforma de armazenamento em nuvem pessoal hospedada em casa. Sincronize arquivos, calendários, contatos e muito mais com total controle e privacidade.",
    link: "https://cloud.ribeiroworkes.com",
    features: [
      "Armazenamento seguro",
      "Sincronização multi-dispositivo", 
      "Colaboração em documentos",
      "Calendário e contatos"
    ] as const,
    icon: "☁️",
    category: "cloud",
    status: "active"
  },
  {
    id: 2,
    title: "Proxmox",
    description: "Interface de gerenciamento do servidor doméstico. Virtualização completa com containers LXC e VMs para diversos serviços e experimentos.",
    link: "https://proxmox.ribeiroworkes.com",
    features: [
      "Virtualização",
      "Containers LXC", 
      "Backup automático",
      "Monitoramento"
    ] as const,
    icon: "🖥️",
    category: "infrastructure", 
    status: "active"
  }
] as const;

export const INFRASTRUCTURE_INFO: InfrastructureInfo = {
  server: "Servidor doméstico com Proxmox",
  dns: "DNS via Cloudflare Tunnels", 
  access: "SSL certificado automático",
  domains: [
    {
      name: "cloud.ribeiroworkes.com",
      url: "https://cloud.ribeiroworkes.com",
      service: "NextCloud"
    },
    {
      name: "proxmox.ribeiroworkes.com", 
      url: "https://proxmox.ribeiroworkes.com",
      service: "Proxmox"
    }
  ] as const
} as const;

export const TECHNOLOGIES: readonly TechnologyInfo[] = [
  {
    name: "Docker & Docker Compose",
    description: "Containerização e orquestração",
    category: "devops"
  },
  {
    name: "Terraform para IaC", 
    description: "Infrastructure as Code",
    category: "infrastructure"
  },
  {
    name: "NextCloud & Collabora",
    description: "Plataforma de nuvem pessoal",
    category: "backend"
  },
  {
    name: "React com TypeScript",
    description: "Interface moderna e tipada",
    category: "frontend"
  }
] as const;

export const SITE_CONFIG = {
  title: "Ribeiro Workes",
  subtitle: "Projetos e serviços hospedados em infraestrutura doméstica",
  description: "Bem-vindo ao hub dos meus projetos pessoais! Aqui você encontra serviços hospedados em um servidor caseiro, com DNS gerenciado pela Cloudflare e acesso seguro através de túneis.",
  year: new Date().getFullYear(),
  author: "Ribeiro Workes"
} as const;