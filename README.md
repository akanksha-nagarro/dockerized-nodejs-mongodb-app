# Dockerized Node.js Multi-Container Application

## Project Overview

This project demonstrates a production-style Dockerized Node.js application using:

- Node.js
- Express.js
- MongoDB
- Nginx Reverse Proxy
- Docker
- Docker Compose
- GitHub Actions CI/CD
- Amazon ECR
- WSL2 Ubuntu

The application is fully containerized and follows a multi-container architecture using Docker Compose.

---

# Architecture

```text
Client Browser
      ↓
Nginx Reverse Proxy
      ↓
Node.js Express Application
      ↓
MongoDB Database
```

---

# Features

- Dockerized Node.js application
- Multi-container setup using Docker Compose
- MongoDB integration using Mongoose
- Persistent MongoDB storage using Docker volumes
- Nginx reverse proxy configuration
- Request logging system
- Stores request IP and timestamp in MongoDB
- Displays recent request logs dynamically
- Custom 404 route handling
- CI pipeline for Docker build validation
- CD pipeline for automatic Amazon ECR image push
- Branch protection and PR-based workflow

---

# Tech Stack

| Technology     | Purpose                       |
| -------------- | ----------------------------- |
| Node.js        | Backend Runtime               |
| Express.js     | Web Framework                 |
| MongoDB        | Database                      |
| Mongoose       | MongoDB ODM                   |
| Docker         | Containerization              |
| Docker Compose | Multi-container orchestration |
| Nginx          | Reverse Proxy                 |
| GitHub Actions | CI/CD Pipeline                |
| Amazon ECR     | Container Registry            |
| WSL2 Ubuntu    | Linux Development Environment |

---

# Project Structure

```text
docker-node-assignment/
│
├── app/
│   ├── models/
│   │   └── RequestLog.js
│   │
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .dockerignore
│
├── nginx/
│   └── default.conf
│
├── .github/
│   └── workflows/
│       ├── docker-ci.yml
│       └── docker-cd.yml
│
├── Dockerfile
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

# Application Endpoints

| Route   | Description                                         |
| ------- | --------------------------------------------------- |
| `/`     | Stores request logs and returns latest logs as JSON |
| `/home` | Displays HTML dashboard with recent requests        |
| `*`     | Custom 404 response                                 |

---

# Dockerfile

```dockerfile
FROM node:22-slim

WORKDIR /app

COPY app/package*.json ./

RUN npm ci --omit=dev

COPY app .

EXPOSE 3000

CMD ["npm", "start"]
```

---

# Docker Compose Setup

The application uses three containers:

1. Node.js Application
2. MongoDB Database
3. Nginx Reverse Proxy

## docker-compose.yml

```yaml
services:
  app:
    build: .
    container_name: node-app

    expose:
      - "3000"

    environment:
      PORT: 3000
      MONGO_URI: mongodb://root:password@mongo:27017/mydb?authSource=admin

    depends_on:
      - mongo

  mongo:
    image: mongo:7
    container_name: mongo

    ports:
      - "27017:27017"

    volumes:
      - mongo-data:/data/db

  nginx:
    image: nginx:latest
    container_name: nginx-proxy

    ports:
      - "80:80"

    volumes:
      - ./nginx/default.conf:/etc/nginx/conf.d/default.conf

    depends_on:
      - app

volumes:
  mongo-data:
```

---

# Nginx Reverse Proxy Configuration

## nginx/default.conf

```nginx
server {
    listen 80;

    location / {
        proxy_pass http://app:3000;

        proxy_http_version 1.1;

        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';

        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

# MongoDB Integration

The application uses Mongoose to connect to MongoDB.

MongoDB authentication is enabled using root credentials through environment variables. The Node.js application connects securely using an authenticated MongoDB URI.

Every request:

- Stores IP address
- Stores request timestamp
- Saves request data in MongoDB
- Returns latest request logs

This demonstrates:

- Database persistence
- Container networking
- Backend API integration

---

# Branching Strategy

The project follows a PR-based Git workflow.

## Branches

### `pre-main`

- Development branch
- CI validation runs on this branch
- Used for testing Docker builds before production merge

### `main`

- Protected production branch
- Pull requests required before merge
- CD pipeline runs after merge to main
- Automatically pushes Docker images to Amazon ECR

---

# CI/CD Workflow

```text
Developer Push
      ↓
pre-main
      ↓
CI Pipeline Runs
      ↓
Pull Request
      ↓
Merge to main
      ↓
CD Pipeline Runs
      ↓
Docker Image Pushed to Amazon ECR
```

---

# GitHub Actions CI/CD Pipeline

The project includes two separate GitHub Actions workflows.

## CI Pipeline

Workflow File:

```text
.github/workflows/docker-ci.yml
```

Responsibilities:

- Runs on pushes to `pre-main`
- Validates Docker image build
- Prevents broken code from merging into production branch

---

## CD Pipeline

Workflow File:

```text
.github/workflows/docker-cd.yml
```

Responsibilities:

- Runs on pushes/merges to `main`
- Builds production Docker image
- Authenticates with AWS
- Pushes Docker image automatically to Amazon ECR

---

# Running the Application

## 1. Clone Repository

```bash
git clone https://github.com/akanksha-nagarro/dockerized-nodejs-mongodb-app.git
cd dockerized-nodejs-mongodb-app.git
```

---

## 2. Start Docker Containers

```bash
docker compose up --build
```

Run in detached mode:

```bash
docker compose up -d --build
```

---

## 3. Verify Running Containers

```bash
docker compose ps
```

---

## 4. View Logs

```bash
docker compose logs
```

Specific service logs:

```bash
docker compose logs app
```

---

# Docker Commands Used

## Build Docker Image

```bash
docker build -t docker-node-assignment .
```

---

## Run Container

```bash
docker run -p 3000:3000 docker-node-assignment
```

---

## List Containers

```bash
docker ps
```

---

## Stop Containers

```bash
docker stop <container-id>
```

---

## Remove Containers

```bash
docker rm <container-id>
```

---

## Inspect Containers

```bash
docker inspect <container-id>
```

---

# Amazon ECR Integration

Docker images are automatically pushed to Amazon ECR using GitHub Actions.

Example ECR Image URI:

```text
<aws-account-id>.dkr.ecr.<region>.amazonaws.com/docker-node-assignment
```

---

# Environment Variables

| Variable  | Description               |
| --------- | ------------------------- |
| PORT      | Application port          |
| MONGO_URI | MongoDB connection string |

---

# Learning Outcomes

This project helped in understanding:

- Docker image creation
- Container lifecycle management
- Docker networking
- Docker Compose orchestration
- Persistent Docker volumes
- Reverse proxy architecture
- MongoDB container integration
- CI/CD pipelines using GitHub Actions
- Container registry workflows using Amazon ECR
- Branch protection and PR workflows
- Production-style containerized backend architecture

---

# Future Improvements

- Add Docker health checks
- Add HTTPS support
- Deploy on AWS EC2 or ECS
- Add automated testing
- Add Kubernetes deployment
- Add centralized logging and monitoring

---

# Author

Akanksha Dixit