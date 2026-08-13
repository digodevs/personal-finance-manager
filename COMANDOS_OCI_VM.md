# Comandos Uteis para VM OCI

```bash
sudo apt update
sudo apt install -y docker.io docker-compose-plugin git
sudo usermod -aG docker $USER
```

Subir projeto:

```bash
git clone https://github.com/digodevs/personal-finance-manager.git
cd personal-finance-manager
cp .env.example .env
nano .env
docker compose up -d --build
```

Diagnostico:

```bash
docker compose ps
docker compose logs -f backend
docker compose logs -f frontend
docker compose logs -f postgres
```

Atualizar:

```bash
git pull
docker compose up -d --build
```
