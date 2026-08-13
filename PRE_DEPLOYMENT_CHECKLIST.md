# Checklist Pre-Deploy

## Codigo

- Git status limpo.
- README atualizado.
- Documentos principais revisados.
- Frontend sem scripts inline.
- Scripts JS passando em `node --check`.
- Backend com testes passando.

## Ambiente

- `.env` criado.
- Senhas fortes.
- `JWT_SECRET` com pelo menos 32 caracteres.
- `CORS_ALLOWED_ORIGINS` correto.
- Porta 80 liberada.

## Docker

- `docker compose build` sem erro.
- `docker compose up -d` executando.
- `docker compose ps` com servicos saudaveis.

## Validacao funcional

- Login.
- Cadastro.
- Onboarding.
- Dashboard.
- Receitas.
- Despesas.
- Cartoes.
- Ativos.
- Fluxo de caixa.
- Termometro.
- Emergencia.
