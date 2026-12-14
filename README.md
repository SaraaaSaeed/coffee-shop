# Coffee Shop Web Application

A simple Coffee Shop website built using HTML, CSS, and JavaScript.

## Technologies
- HTML
- CSS
- JavaScript
- Docker
- Nginx Alpine
- Kubernetes

## Docker Build
docker build -t coffe .

## Run Container
docker run -d -p 8080:80 --name coffe-container coffe

## Kubernetes Deployment
kubectl apply -f deployment.yaml

## Check Pods
kubectl get pods

## Check Deployment
kubectl get deployments