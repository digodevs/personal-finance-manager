# Troubleshooting OCI

## Site nao abre

- Verifique se a porta 80 esta liberada.
- Rode `docker compose ps`.
- Confira logs do frontend.

## API nao responde

- Confira logs do backend.
- Verifique `DB_URL`, usuario e senha.
- Confirme se PostgreSQL esta saudavel.

## Login falha

- Verifique JWT_SECRET.
- Confira CORS_ALLOWED_ORIGINS.
- Confirme se backend esta acessivel via /api/health.

## Banco nao inicia

- Verifique volume Docker.
- Confirme POSTGRES_USER, POSTGRES_PASSWORD e POSTGRES_DB.
