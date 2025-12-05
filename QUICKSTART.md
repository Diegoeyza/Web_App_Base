# Quick Start Guide

This guide will help you get the Web App Base up and running quickly using Docker.

## Prerequisites

- Docker and Docker Compose installed
- Google Cloud Console account (for OAuth)

## Step 1: Clone and Configure

```bash
# Navigate to project directory
cd Web_App_Base

# Copy environment configuration
cp .env.example .env
```

## Step 2: Google OAuth Setup

1. Visit [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Navigate to "APIs & Services" > "Credentials"
4. Click "Create Credentials" > "OAuth 2.0 Client ID"
5. Configure OAuth consent screen if prompted
6. For application type, select "Web application"
7. Add authorized redirect URIs:
   - `http://localhost:8000/accounts/google/login/callback/`
   - `http://localhost:3000`
8. Add authorized JavaScript origins:
   - `http://localhost:3000`
   - `http://localhost:8000`
9. Copy the Client ID and Client Secret

## Step 3: Update Environment Variables

Edit `.env` file and add your Google credentials:

```env
GOOGLE_CLIENT_ID=your_actual_client_id_here
GOOGLE_CLIENT_SECRET=your_actual_client_secret_here
```

## Step 4: Build and Run

```bash
# Build all containers
docker-compose build

# Start all services
docker-compose up -d

# Check if services are running
docker-compose ps
```

## Step 5: Initialize Database

```bash
# Run migrations
docker-compose exec backend python manage.py migrate

# Create a superuser (optional)
docker-compose exec backend python manage.py createsuperuser
```

## Step 6: Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000/api
- **Django Admin**: http://localhost:8000/admin

## Quick Commands

```bash
# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Restart services
docker-compose restart

# Access backend shell
docker-compose exec backend python manage.py shell

# Access database
docker-compose exec db psql -U webapp_user -d webapp_db
```

## Testing the Application

1. Open http://localhost:3000
2. Click "Register" and create an account
3. Or click "Sign in with Google" to use OAuth
4. After login, you should see the home page
5. Visit "Profile" to update your information

## Troubleshooting

### Services won't start
```bash
# Check logs for errors
docker-compose logs

# Rebuild containers
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

### Database connection errors
```bash
# Wait for database to be ready
docker-compose up db
# In another terminal, start other services
docker-compose up backend frontend
```

### Google OAuth not working
- Verify credentials in `.env`
- Check authorized URIs in Google Console
- Ensure both `GOOGLE_CLIENT_ID` is set in frontend environment
- Clear browser cache and cookies

### Port already in use
```bash
# Check what's using the port
lsof -i :3000  # or :8000, :5432

# Stop the process or change ports in docker-compose.yml
```

## Next Steps

- Read the full [README.md](./README.md) for detailed information
- Check [backend/README.md](./backend/README.md) for API documentation
- Check [frontend/README.md](./frontend/README.md) for frontend development
- Customize the theme and branding
- Add your own features and models

## Development Workflow

```bash
# Make code changes in ./backend or ./frontend
# Changes will hot-reload automatically

# View real-time logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Run tests
docker-compose exec backend python manage.py test
docker-compose exec frontend npm test
```

## Production Deployment

Before deploying to production:

1. Change `DEBUG=False` in Django settings
2. Generate a new `DJANGO_SECRET_KEY`
3. Update `ALLOWED_HOSTS` with your domain
4. Configure proper PostgreSQL credentials
5. Set up HTTPS/SSL certificates
6. Update `CORS_ALLOWED_ORIGINS` with production URLs
7. Configure environment-specific variables
8. Set up proper logging and monitoring

Enjoy building with Web App Base! 🚀
