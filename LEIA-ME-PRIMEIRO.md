# Leia-me Primeiro

O Gerenciador Financeiro Pessoal e um sistema para controle financeiro individual com foco em disciplina, liquidez e crescimento patrimonial.

## O que esta pronto

- Frontend multipagina organizado.
- Componentes compartilhados para layout, headers, cards e estados vazios.
- Dashboard simplificado.
- Scripts especificos movidos para `financas-frontend/js/pages`.
- Backend Spring Boot com autenticacao JWT e estrutura de dominios financeiros.
- Documentacao revisada para GitHub.

## O que ainda merece validacao manual

- Login e cadastro em ambiente com backend ativo.
- Persistencia real com PostgreSQL.
- Deploy em VM.
- Fluxo completo: cadastro -> onboarding -> dashboard -> receitas -> despesas -> TFP.

## Regra de ouro

Alteracoes visuais devem ficar no frontend. Alteracoes de regra financeira devem ser feitas com cuidado em `constitucional.js` e, quando aplicavel, nos services Java do backend.
