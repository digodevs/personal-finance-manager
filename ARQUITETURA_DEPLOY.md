# Arquitetura de Deploy

## Modelo Recomendado

Deploy simples com Docker Compose em VM Ubuntu.

```txt
Internet
  -> Nginx frontend porta 80
  -> Proxy /api para backend
  -> Backend Spring Boot em rede interna
  -> PostgreSQL em rede interna
```

## Servicos

- `frontend`: Nginx servindo arquivos estaticos.
- `backend`: aplicacao Spring Boot.
- `postgres`: banco PostgreSQL.

## Portas

- Publica: 80 para HTTP.
- Internas: backend e PostgreSQL na rede Docker.

## Variaveis

Configuradas em `.env`:

- `POSTGRES_DB`
- `POSTGRES_USER`
- `POSTGRES_PASSWORD`
- `DB_URL`
- `DB_USERNAME`
- `DB_PASSWORD`
- `JWT_SECRET`
- `CORS_ALLOWED_ORIGINS`
- `SECURE_COOKIES`

## Comando principal

```bash
docker compose up -d --build
```

## Observacao

Kubernetes/OKE pode ser usado no futuro, mas nao e o caminho inicial recomendado.
