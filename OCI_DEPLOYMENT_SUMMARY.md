# Resumo de Deploy OCI

Deploy recomendado:

- VM Ubuntu.
- Docker Compose.
- Nginx para frontend.
- Backend Spring Boot em rede interna.
- PostgreSQL com volume persistente.

Comando final:

```bash
docker compose up -d --build
```

Validacao:

```bash
docker compose ps
curl http://localhost/api/health
```
