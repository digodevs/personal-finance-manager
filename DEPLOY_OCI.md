# Deploy OCI

Este documento resume as opcoes de deploy na Oracle Cloud Infrastructure.

## Opcao recomendada

VM Ubuntu + Docker Compose.

Motivos:

- Mais simples.
- Menor custo operacional.
- Facil de diagnosticar.
- Suficiente para fase atual do projeto.

## Opcao futura

OKE/Kubernetes pode ser considerado quando houver:

- Maior trafego.
- Necessidade de alta disponibilidade.
- Pipeline CI/CD mais maduro.
- Observabilidade centralizada.

## Checklist minimo

- `.env` criado e seguro.
- Porta 80 liberada.
- Banco PostgreSQL persistindo volume.
- JWT_SECRET forte.
- CORS_ALLOWED_ORIGINS com dominio/IP correto.
