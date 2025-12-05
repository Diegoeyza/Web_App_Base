# Makefile for Web App Base

.PHONY: help build up down restart logs clean migrate superuser shell test

help:
	@echo "Web App Base - Available commands:"
	@echo "  make build        - Build all Docker containers"
	@echo "  make up           - Start all services"
	@echo "  make down         - Stop all services"
	@echo "  make restart      - Restart all services"
	@echo "  make logs         - View logs from all services"
	@echo "  make clean        - Remove all containers, volumes, and images"
	@echo "  make migrate      - Run Django migrations"
	@echo "  make superuser    - Create Django superuser"
	@echo "  make shell        - Open Django shell"
	@echo "  make test         - Run backend tests"

build:
	docker-compose build

up:
	docker-compose up -d
	@echo "Services are starting..."
	@echo "Frontend: http://localhost:3000"
	@echo "Backend: http://localhost:8000"
	@echo "Admin: http://localhost:8000/admin"

down:
	docker-compose down

restart:
	docker-compose restart

logs:
	docker-compose logs -f

clean:
	docker-compose down -v --rmi all
	@echo "All containers, volumes, and images removed"

migrate:
	docker-compose exec backend python manage.py migrate

superuser:
	docker-compose exec backend python manage.py createsuperuser

shell:
	docker-compose exec backend python manage.py shell

test:
	docker-compose exec backend python manage.py test

# Development helpers
install-frontend:
	cd frontend && npm install

install-backend:
	cd backend && pip install -r requirements.txt

dev-frontend:
	cd frontend && npm start

dev-backend:
	cd backend && python manage.py runserver
