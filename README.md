# Java + React + MySQL Three-Tier Application

## Architecture
Browser -> React (Nginx, port 80) -> Spring Boot REST API (port 8080) -> MySQL (port 3306).
Only the frontend is published to the internet. The backend and database are reachable on the
private Docker Compose network. MySQL data is persisted in a named volume.

## Local run
1. Install Docker Engine and the Docker Compose plugin.
2. Copy `.env.example` to `.env` and change the passwords.
3. Run: `docker compose up -d --build`
4. Open `http://localhost`. The React page calls `/api/students` through Nginx.

## EC2 one-time setup
Use Ubuntu 24.04/22.04. In the EC2 security group allow inbound TCP 22 from your IP and TCP 80
from the internet. Do not open 3306 or 8080 publicly.
Install Docker and the Compose plugin:
```bash
sudo apt-get update
sudo apt-get install -y docker.io docker-compose-v2
sudo systemctl enable --now docker
sudo usermod -aG docker ubuntu
```
Log out and back in (or use `sudo docker ...`). The GitHub workflow uses `sudo docker compose`,
so group membership is not required for deployments.

## GitHub setup
Create these repository Actions secrets:
- `EC2_HOST`: EC2 public IPv4 address or DNS name
- `EC2_USER`: usually `ubuntu`
- `EC2_SSH_KEY`: complete PEM private key contents
- `DB_ROOT_PASSWORD`: strong MySQL root password
- `DB_NAME`: `studentdb` (or another simple database name)
- `DB_USER`: `studentuser`
- `DB_PASSWORD`: strong application database password

Push this project to the GitHub repository's `main` branch. The workflow at
`.github/workflows/deploy.yml` copies the project to EC2 over SSH and runs Docker Compose.
Every later push to `main` redeploys automatically.

## Important
- Keep `.env` out of Git. The workflow creates it on EC2 from GitHub secrets.
- This is a learning/demo app. Add authentication, validation, HTTPS, backups and production
  hardening before exposing real student data.
- If a previous MySQL volume contains an old password, changing `DB_PASSWORD` does not change
  the existing MySQL account password. For a disposable lab only, `sudo docker compose down -v`
  removes the database volume and all stored data; do not run it if you need the data.
