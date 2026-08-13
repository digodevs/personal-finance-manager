# Deploy Simples em VM OCI

## Objetivo

Publicar o Gerenciador Financeiro Pessoal em uma VM Ubuntu usando Docker Compose.

## Passos

1. Criar VM Ubuntu na OCI.
2. Liberar porta 80 no Security List/NSG.
3. Instalar Docker e Docker Compose.
4. Clonar o repositorio.
5. Criar `.env` com base em `.env.example`.
6. Subir os servicos.

## Comandos

```bash
git clone https://github.com/digodevs/personal-finance-manager.git
cd personal-finance-manager
cp .env.example .env
nano .env
docker compose up -d --build
```

## Validacao

```bash
docker compose ps
docker compose logs -f backend
docker compose logs -f frontend
```

Acesse:

```txt
http://IP_PUBLICO_DA_VM
```
