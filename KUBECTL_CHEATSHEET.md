# Kubectl Cheatsheet

Kubernetes/OKE nao e o deploy recomendado para a fase atual do Gerenciador Financeiro Pessoal.

Use primeiro:

```bash
docker compose up -d --build
```

## Quando usar Kubernetes

Considere Kubernetes apenas quando houver:

- necessidade de alta disponibilidade;
- trafego maior;
- CI/CD maduro;
- monitoramento centralizado;
- equipe preparada para operar cluster.

## Comandos basicos

```bash
kubectl get nodes
kubectl get pods
kubectl get svc
kubectl describe pod NOME_DO_POD
kubectl logs -f NOME_DO_POD
kubectl apply -f kubernetes.yaml
kubectl delete -f kubernetes.yaml
```

## Observacao

Antes de usar OKE/Kubernetes, revise:

- `ARQUITETURA_DEPLOY.md`
- `DEPLOY_OCI.md`
- `PRE_DEPLOYMENT_CHECKLIST.md`
