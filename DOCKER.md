# Docker Setup - Ribeiro Works Home

Este documento explica como executar o projeto usando Docker.

## Pré-requisitos

- Docker
- Docker Compose

## Como executar

### Opção 1: Usando Docker Compose (Recomendado)

```bash
# Navegar até o diretório do projeto
cd homeRibeiroWorkes

# Executar o projeto
docker-compose up -d

# Ver logs
docker-compose logs -f

# Parar o projeto
docker-compose down
```

### Opção 2: Usando Docker diretamente

```bash
# Navegar até o diretório do projeto
cd homeRibeiroWorkes

# Build da imagem
docker build -t homeribeiro-works .

# Executar o container
docker run -d -p 3000:80 --name homeribeiro-works homeribeiro-works

# Ver logs
docker logs -f homeribeiro-works

# Parar o container
docker stop homeribeiro-works
docker rm homeribeiro-works
```

## Acesso

Após executar, a aplicação estará disponível em:
- **URL:** http://localhost:3000

## Estrutura do Docker

- **Dockerfile:** Configuração multi-stage para build otimizado
- **nginx.conf:** Configuração do nginx para servir a SPA
- **docker-compose.yml:** Orquestração do container
- **.dockerignore:** Arquivos ignorados no build

## Comandos úteis

```bash
# Rebuild forçado
docker-compose up --build

# Ver containers rodando
docker ps

# Entrar no container
docker exec -it homeribeiro-works sh

# Ver uso de recursos
docker stats homeribeiro-works
```

## Produção

Para deploy em produção:

1. Altere a porta no `docker-compose.yml` se necessário
2. Configure um proxy reverso (nginx/Apache) na frente
3. Use HTTPS
4. Configure backups se necessário

## Troubleshooting

- **Porta já em uso:** Altere a porta no docker-compose.yml (ex: "8080:80")
- **Build falha:** Verifique se todas as dependências estão no package.json
- **404 em rotas:** O nginx.conf já está configurado para SPAs, mas verifique se está sendo copiado corretamente