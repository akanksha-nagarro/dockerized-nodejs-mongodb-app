# Docker-Node

A production-style Dockerized Node.js application demonstrating:

- Docker fundamentals
- Image creation
- Container lifecycle management
- Docker Compose
- Multi-container architecture
- MongoDB integration
- Docker Hub image publishing
- GitHub Actions CI/CD

---

# Tech Stack

- Node.js
- Express.js
- Docker
- Docker Compose
- MongoDB
- GitHub Actions
- WSL2 Ubuntu

---

# Project Structure

```text
docker-node-assignment/
│
├── app/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .dockerignore
│
├── Dockerfile
├── docker-compose.yml
├── README.md
├── .gitignore
│
├── nginx/
│   └── default.conf
│
└── .github/
    └── workflows/
        └── docker-ci.yml
````

---

# Features

* Dockerized Node.js application
* REST API endpoints
* MongoDB integration
* Multi-container setup using Docker Compose
* Container networking
* Docker Hub image publishing
* CI/CD pipeline using GitHub Actions

---

# API Endpoints

| Method | Endpoint | Description           |
| ------ | -------- | --------------------- |
| GET    | /        | Welcome route         |
| GET    | /health  | Health check endpoint |
| GET    | /users   | Sample users endpoint |

---

# Prerequisites

* Docker 20.10+
* Docker Compose 1.29+
* Git
* GitHub account
* WSL2 Ubuntu (Recommended)

---

# Phase 1 — Setup

## Clone Repository

```bash
git clone <repository-url>
cd docker-node-assignment
```

## Install Dependencies

```bash
cd app
npm install
```

---

# Phase 2 — Docker Basics

## Build Docker Image

```bash
docker build -t docker-node-app .
```

## Run Docker Container

```bash
docker run -p 3000:3000 docker-node-app
```

## Run in Detached Mode

```bash
docker run -d -p 3000:3000 --name docker-node-container docker-node-app
```

---

# Docker Commands

## List Running Containers

```bash
docker ps
```

## List All Containers

```bash
docker ps -a
```

## Stop Container

```bash
docker stop <container_id>
```

## Start Container

```bash
docker start <container_id>
```

## Remove Container

```bash
docker rm <container_id>
```

## View Logs

```bash
docker logs <container_id>
```

## Inspect Container

```bash
docker inspect <container_id>
```

---

# Phase 3 — Docker Compose

## Start Multi-Container Application

```bash
docker compose up
```

## Run in Detached Mode

```bash
docker compose up -d
```

## Stop Compose Services

```bash
docker compose down
```

---

# Services

## App Service

* Node.js Express application
* Runs on port 3000

## MongoDB Service

* MongoDB database container
* Internal Docker network communication

## Nginx Service (Optional)

* Reverse proxy
* Load balancing
* Request forwarding

---

# Docker Hub

## Login to Docker Hub

```bash
docker login
```

## Tag Docker Image

```bash
docker tag docker-node-app <dockerhub-username>/docker-node-app:latest
```

## Push Docker Image

```bash
docker push <dockerhub-username>/docker-node-app:latest
```

## Pull Docker Image

```bash
docker pull <dockerhub-username>/docker-node-app:latest
```

---

# GitHub Actions CI/CD

CI/CD pipeline automatically:

* Installs dependencies
* Builds Docker image
* Runs checks
* Validates Docker build

Workflow file:

```text
.github/workflows/docker-ci.yml
```

---

# Environment Variables

Example:

```env
PORT=3000
MONGO_URI=mongodb://mongo:27017/dockerdb
```

---

# Docker Concepts Covered

* Docker Images
* Docker Containers
* Dockerfile
* Docker Compose
* Container Networking
* Volumes
* Port Mapping
* Layer Caching
* Multi-container Architecture
* Docker Hub Registry
* CI/CD Pipelines

---

# Learning Outcomes

After completing this project:

* Understand Docker architecture
* Build production-style Docker images
* Run and manage containers
* Create multi-container applications
* Push images to Docker Hub
* Build CI/CD workflows using GitHub Actions

---

# Bonus Features

* MongoDB integration
* Reverse proxy with Nginx
* CI/CD automation
* Multi-container networking

---

# Future Improvements

* Add authentication
* Add persistent Docker volumes
* Add Kubernetes deployment
* Add monitoring/logging
* Add production environment configuration

---

# Author

Akanksha Dixit

```
```
