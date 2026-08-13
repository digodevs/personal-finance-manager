# Seguranca e Dados por Usuario

## Objetivo

Garantir que cada usuario acesse apenas os proprios dados financeiros.

## Frontend

O frontend usa sessao local e chaves por usuario para dados mantidos no navegador.

Arquivos relacionados:

- `js/sessao.js`
- `js/constitucional.js`
- `js/api.js`
- `js/auth.js`

## Backend

O backend usa autenticacao JWT e Spring Security.

Arquivos relacionados:

- `security/JwtService.java`
- `security/JwtAuthFilter.java`
- `config/SecurityConfig.java`
- `auth/AuthService.java`

## Regras

- Nunca comitar `.env` real.
- Nunca expor `JWT_SECRET`.
- Nunca confiar apenas no frontend para seguranca.
- Endpoints sensiveis devem validar usuario autenticado.
- Dados financeiros devem ser filtrados pelo usuario logado.

## Checklist

- Senhas com BCrypt.
- JWT assinado com segredo forte.
- CORS restrito ao dominio/IP correto.
- Cookies seguros em producao.
- Banco sem porta publica exposta.
