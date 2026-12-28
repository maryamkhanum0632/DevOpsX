# DevOpsX - End-to-End DevOps Automation Platform

DevOpsX is a practical DevOps project demonstrating CI/CD, containerization, infrastructure automation, monitoring, logging and security scanning.

## Technology Stack

- React and Vite
- Git and GitHub
- GitHub Actions and Jenkins
- Docker and Docker Compose
- Kubernetes
- Terraform
- Ansible
- Prometheus and Grafana
- Node Exporter and cAdvisor
- Loki and Grafana Alloy
- npm Security Audit
- Nginx

## Key Features

- Automated CI pipeline using GitHub Actions.
- Jenkins pipeline for application build and Docker image creation.
- Docker containerization and Compose deployment.
- Terraform-managed Docker infrastructure.
- Ansible server automation.
- Kubernetes deployment and service manifests.
- Prometheus metrics collection.
- Grafana CPU and memory monitoring.
- Loki centralized logging.
- Docker container log collection using Alloy.
- npm dependency vulnerability scanning.

## Run Locally

Clone the repository:

    git clone https://github.com/maryamkhanum0632/DevOpsX.git

Build the application:

    cd DevOpsX/app
    npm ci
    npm run build

Build and run Docker:

    cd ..
    docker build -f docker/Dockerfile -t devopsx:latest .
    docker run -d --name devopsx-container -p 8090:80 devopsx:latest

Open: http://localhost:8090

## Kubernetes

Deployment and Service manifests are available in the kubernetes directory. Live cluster deployment has not yet been verified.

## Author

Maryam Khanum  
Junior DevOps Engineer  
Karachi, Pakistan

GitHub: https://github.com/maryamkhanum0632
