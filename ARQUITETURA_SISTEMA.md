# Arquitetura do Sistema

## Visao Geral

O projeto possui tres camadas principais:

```txt
Usuario
  -> Frontend HTML/CSS/JS
  -> Backend Spring Boot REST
  -> PostgreSQL
```

## Frontend

Local: `financas-frontend/`

Tecnologias:

- HTML multipagina.
- CSS unico em `CSS/style.css`.
- JavaScript puro.
- Componentes compartilhados via `js/layout.js`.
- Scripts especificos em `js/pages/`.

Componentes compartilhados:

- Sidebar e menu mobile.
- Cabecalho de pagina.
- Cards de estatistica.
- Estados vazios.

Paginas principais:

- `index.html` - login.
- `cadastro.html` - cadastro.
- `onboarding.html` - introducao.
- `dashboard.html` - resumo executivo.
- `receitas.html`, `despesas.html`, `transacoes.html`.
- `cartoes.html`, `ativos.html`, `fluxo-caixa.html`.
- `termometro.html`, `emergencia.html`, `simulacao.html`, `sobre.html`.

## Backend

Local: `pessoais/`

Tecnologias:

- Java.
- Spring Boot.
- Spring Security.
- JWT.
- Spring Data JPA.
- PostgreSQL.

Pacotes principais:

- `controller`: endpoints REST.
- `service`: regras de aplicacao.
- `repository`: acesso a dados.
- `entity/model`: modelos persistidos.
- `dto`: contratos de entrada e saida.
- `security`: filtro JWT e usuario autenticado.

## Banco

Banco recomendado: PostgreSQL.

Entidades principais:

- Usuario.
- Perfil financeiro.
- Ativos.
- Transacoes.
- Ocorrencias financeiras.
- Configuracao constitucional.

## Fluxo de autenticacao

1. Usuario faz login pelo frontend.
2. Backend valida credenciais.
3. Backend retorna token JWT.
4. Frontend usa token nas chamadas autenticadas.
5. Dados financeiros sao separados por usuario.

## Decisoes atuais

- Frontend ainda nao usa React/Vite para evitar reescrita grande.
- Componentizacao foi feita em JS puro.
- Dashboard foi simplificado para uma leitura profissional.
- Documentacao foi mantida em Markdown simples para GitHub.
