# Gerenciador Financeiro Pessoal

![Tela do Gerenciador Financeiro Pessoal](docs/images/gerenciador-financeiro-pessoal.png)

Sistema web para organizacao financeira pessoal, controle de receitas e despesas, acompanhamento de ativos, cartoes, fluxo de caixa, reserva flex, simulacoes e avaliacao do Termometro Financeiro Pessoal (TFP).

## Status

Projeto em fase funcional e organizado para evolucao. O frontend foi componentizado progressivamente sem migrar para framework: sidebar, cabecalho de paginas, cards de estatistica e estados vazios agora sao compartilhados.

## Funcionalidades

- Cadastro, login e onboarding inicial.
- Dashboard simples com saldo, receitas, despesas, TFP, estado atual e atalhos.
- Receitas com divisao automatica entre investimento, Reserva Flex e vida.
- Despesas com atualizacao de gatilhos financeiros.
- Transacoes consolidadas com filtros.
- Cartoes de credito, compras, parcelas e faturas previstas.
- Ativos: FIIs, ETFs, acoes, renda fixa e outros.
- Fluxo de caixa mensal.
- Termometro Financeiro Pessoal.
- Estado de emergencia financeira.
- Simulacao de renda conforme gatilhos.
- Pagina Sobre com explicacao do metodo.

## Como visualizar localmente

Abra o frontend direto no navegador:

```txt
financas-frontend/index.html
```

Ou use:

```txt
file:///C:/Users/Admin/Desktop/personal-finance-manager/financas-frontend/index.html
```

## Estrutura

```txt
financas-frontend/
  CSS/style.css
  index.html
  dashboard.html
  receitas.html
  despesas.html
  cartoes.html
  ativos.html
  ...
  js/
    layout.js
    constitucional.js
    sessao.js
    api.js
    auth.js
    pages/
      dashboard.js
      receitas.js
      despesas.js
      cartoes.js
      ativos.js
      ...

pessoais/
  src/main/java/com/financas/pessoais/
  pom.xml

docker-compose.yml
nginx.conf
```

## Arquitetura Frontend

O frontend ainda e multipagina com HTML/CSS/JS puro, mas com componentes compartilhados:

- `layout.js`: sidebar, botao mobile, cabecalho de pagina, cards de estatistica e estados vazios.
- `js/pages/*.js`: comportamento especifico de cada pagina.
- `constitucional.js`: regras financeiras locais compartilhadas.
- `sessao.js`: protecao de sessao e dados do usuario logado.

## Backend

O backend fica em `pessoais/` e usa Spring Boot, Spring Security, JWT, JPA e PostgreSQL. Ele expoe APIs para autenticacao, perfil, ativos, transacoes, ocorrencias, configuracao constitucional, cambio e analises financeiras.

## Deploy

O deploy recomendado para inicio e Docker Compose em VM Ubuntu:

1. Criar `.env` a partir de `.env.example`.
2. Ajustar senhas, JWT e origens CORS.
3. Executar:

```bash
docker compose up -d --build
```

O frontend e servido por Nginx e o backend roda internamente com PostgreSQL.

## Validacoes usadas

- `node --check` em todos os scripts JS.
- Checagem de referencias `<script src>`.
- Checagem de ausencia de scripts inline no frontend.
- Git status limpo antes do push.

## Proximos passos

- Teste E2E manual de login e fluxo financeiro completo.
- Criar suite automatizada de testes frontend.
- Avaliar migracao futura para Vite/React quando o produto crescer.
- Revisar deploy real em ambiente de producao.
