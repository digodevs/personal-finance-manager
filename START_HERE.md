# Comece Aqui

Este arquivo orienta a leitura inicial do projeto Gerenciador Financeiro Pessoal.

## Ordem recomendada

1. `README.md` - visao geral, funcionalidades e como abrir o projeto.
2. `ARQUITETURA_SISTEMA.md` - como frontend, backend e banco se conectam.
3. `SEGURANCA_DADOS_POR_USUARIO.md` - separacao de dados e autenticacao.
4. `DEPLOY_OCI_VM_SIMPLES.md` - deploy recomendado em VM.
5. `PRE_DEPLOYMENT_CHECKLIST.md` - checklist antes de publicar.

## Caminho rapido para visualizar

Abra:

```txt
financas-frontend/index.html
```

## Caminho rapido para backend

```bash
cd pessoais
./mvnw test
./mvnw spring-boot:run
```

No Windows:

```powershell
cd pessoais
.\mvnw.cmd test
.\mvnw.cmd spring-boot:run
```

## Caminho rapido para Docker

```bash
cp .env.example .env
docker compose up -d --build
```
