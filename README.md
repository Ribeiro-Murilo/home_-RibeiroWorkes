# Ribeiro Workes - Plataforma Web

Uma aplicação web moderna e responsiva criada em React + TypeScript para apresentar os projetos pessoais hospedados em infraestrutura doméstica, com páginas detalhadas para cada serviço.

## 🚀 Sobre o Projeto

Esta aplicação web serve como hub central para os serviços do Ribeiro Workes, fornecendo navegação e informações detalhadas sobre:

- **NextCloud** - Plataforma de armazenamento em nuvem pessoal com página detalhada
- **Proxmox VE** - Interface de gerenciamento do servidor doméstico com especificações completas

## ✨ Funcionalidades

### 🏠 **Página Inicial**
- Grid responsivo com cards dos projetos
- Design moderno com gradientes e animações
- Navegação via cards clicáveis

### 📄 **Páginas Detalhadas**
- **NextCloud**: Recursos, especificações técnicas, arquitetura e segurança
- **Proxmox**: Serviços rodando, hardware, rede e gerenciamento
- Breadcrumb navigation para fácil navegação
- Links diretos para os serviços reais

### 🔍 **Navegação**
- React Router para SPAs (Single Page Application)
- Rotas: `/`, `/nextcloud`, `/proxmox`
- Página 404 personalizada para rotas não encontradas
- Breadcrumbs em todas as páginas internas

## 🌐 Infraestrutura

- **Servidor**: Máquina caseira com Proxmox
- **DNS**: Gerenciado pela Cloudflare
- **Acesso**: Túneis seguros Cloudflare
- **Domínios**:
  - [cloud.ribeiroworkes.com](https://cloud.ribeiroworkes.com) - NextCloud
  - [proxmox.ribeiroworkes.com](https://proxmox.ribeiroworkes.com) - Proxmox

## 🛠️ Tecnologias Utilizadas

### **Frontend**
- **React 18** - Biblioteca JavaScript para UI
- **TypeScript** - Tipagem estática para maior robustez
- **React Router DOM** - Roteamento para SPA
- **CSS3** - Estilização com variáveis CSS e design responsivo
- **HTML5** - Semântica moderna

### **Desenvolvimento**
- **Jest + Testing Library** - Testes automatizados
- **ESLint + TypeScript** - Linting e análise de código
- **Create React App** - Toolchain e build otimizado

### **Infraestrutura**
- **Cloudflare** - DNS e túneis seguros
- **Docker** - Containerização para deploy
- **Proxmox VE** - Virtualização e hosting

## 📱 Recursos

- ✅ Design responsivo para todos os dispositivos
- ✅ Interface moderna com gradientes e animações
- ✅ Cards informativos para cada projeto
- ✅ Links diretos para os serviços
- ✅ Footer com informações da infraestrutura
- ✅ SEO otimizado com meta tags

## 🚀 Como Executar

### Pré-requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn

### Instalação

1. Clone o repositório ou navegue até a pasta do projeto:

```bash
cd homeRibeiroWorkes
```

2. Instale as dependências:

```bash
npm install
```

3. Execute o projeto em modo de desenvolvimento:

```bash
npm start
```

4. Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 📋 Scripts Disponíveis

### `npm start`
Executa a aplicação em modo de desenvolvimento.

### `npm run build`
Gera a versão otimizada para produção na pasta `build`.

### `npm test`
Executa os testes em modo interativo.

### `npm run eject`
**Atenção**: Operação irreversível! Remove as abstrações do Create React App.

## 🗂️ Estrutura do Projeto

```
homeRibeiroWorkes/
├── public/
│   ├── index.html                    # HTML principal com meta tags personalizadas
│   └── favicon.ico                   # Favicon da aplicação
├── src/
│   ├── components/                   # Componentes reutilizáveis
│   │   ├── Header/                   # Cabeçalho com hero section
│   │   ├── ProjectCard/              # Cards dos projetos
│   │   ├── ProjectGrid/              # Grid de projetos
│   │   ├── Footer/                   # Rodapé com informações
│   │   └── Breadcrumb/               # Navegação breadcrumb
│   ├── pages/                        # Páginas da aplicação
│   │   ├── Home/                     # Página inicial
│   │   ├── NextCloudDetail/          # Página detalhada NextCloud
│   │   ├── ProxmoxDetail/            # Página detalhada Proxmox
│   │   └── NotFound/                 # Página 404
│   ├── types/                        # Tipos e interfaces TypeScript
│   │   ├── index.ts                  # Tipos principais
│   │   └── routes.ts                 # Tipos de roteamento
│   ├── constants/                    # Constantes e dados
│   │   └── projects.ts               # Dados dos projetos
│   ├── styles/                       # Estilos globais
│   │   └── globals.css               # CSS global
│   ├── App.tsx                       # Componente principal com roteamento
│   └── index.tsx                     # Ponto de entrada da aplicação
├── tsconfig.json                     # Configuração TypeScript
└── README.md                         # Este arquivo
```

## 🛤️ Rotas Disponíveis

| Rota | Componente | Descrição |
|------|------------|-----------|
| `/` | Home | Página inicial com grid de projetos |
| `/nextcloud` | NextCloudDetail | Página detalhada do NextCloud |
| `/proxmox` | ProxmoxDetail | Página detalhada do Proxmox |
| `/*` | NotFound | Página 404 para rotas inexistentes |

## 🔧 Personalização

### **Adicionar Novos Projetos**

1. **Edite o arquivo** `src/constants/projects.ts`:

```typescript
export const PROJECTS: readonly Project[] = [
  // ... projetos existentes
  {
    id: 3,
    title: "Novo Projeto",
    description: "Descrição detalhada do projeto...",
    link: "https://novo-projeto.ribeiroworkes.com",
    features: ["Recurso 1", "Recurso 2", "Recurso 3"] as const,
    icon: "🆕",
    category: "development",
    status: "active"
  }
] as const;
```

2. **Adicione nova rota** em `src/App.tsx`:

```typescript
<Route path="/novo-projeto" element={<NovoProjetoDetail />} />
```

3. **Crie página detalhada** seguindo o padrão das existentes em `src/pages/`

### **Atualizar Rotas**

Edite `src/types/routes.ts` para adicionar novas rotas:

```typescript
export const PROJECT_ROUTES = {
  novoProjet: '/novo-projeto',
  // ... outras rotas
} as const;
```

## 📦 Deploy

Para fazer o deploy da aplicação:

1. Gere a versão de produção:
```bash
npm run build
```

2. A pasta `build` conterá todos os arquivos otimizados para produção.

3. Faça upload dos arquivos para seu servidor web ou utilize serviços como:
   - Vercel
   - Netlify  
   - GitHub Pages
   - Cloudflare Pages

## 🏠 Infraestrutura Doméstica

Este projeto faz parte de uma infraestrutura doméstica que inclui:

- **Servidor Proxmox** - Virtualização e containerização
- **Docker Compose** - Orquestração de containers
- **Terraform** - Infrastructure as Code
- **Cloudflare Tunnels** - Acesso seguro sem exposição de portas

## 📄 Licença

Projeto pessoal - Ribeiro Workes © 2024
