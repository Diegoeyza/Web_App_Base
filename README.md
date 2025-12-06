# Web App Base

A modern, scalable web application base with Next.js 14 frontend, Django backend, PostgreSQL database, and Google OAuth authentication, all containerized with Docker.

## 🏗️ Architecture

```
Web_App_Base/
├── frontend/          # Next.js 14 TypeScript application
├── backend/           # Django REST API
├── docker-compose.yml # Docker orchestration
└── .env              # Environment variables
```

## 🚀 Features

- **Frontend**: Next.js 14 with App Router, React 18, TypeScript, Material-UI
- **Backend**: Django 4.2 with Django REST Framework
- **Database**: PostgreSQL 15
- **Authentication**: Google OAuth 2.0 with JWT tokens
- **Containerization**: Docker & Docker Compose
- **UI/UX**: Apple-inspired dark mode with theme toggle
- **Development**: Hot-reload enabled for both frontend and backend

## 📋 Prerequisites

- Docker and Docker Compose installed
- Google Cloud Console project for OAuth credentials
- Node.js 18+ (for local development)
- Python 3.11+ (for local development)

## 🔧 Setup Instructions

### 1. Clone and Configure

```bash
# Copy environment variables
cp .env.example .env

# Edit .env with your Google OAuth credentials
```

### 2. Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Create OAuth 2.0 credentials (Web application)
5. Add authorized JavaScript origins:
   - `http://localhost:3000`
   - `http://localhost:8000`
6. Add authorized redirect URIs:
   - `http://localhost:8000/api/auth/google/`
7. Copy Client ID to `.env` file as `GOOGLE_CLIENT_ID`

### 3. Run with Docker

```bash
# Build and start all services
docker-compose up --build

# Or run in detached mode
docker-compose up -d
```

### 4. Initialize Database

```bash
# Run migrations
docker-compose exec backend python manage.py migrate

# Create superuser (optional)
docker-compose exec backend python manage.py createsuperuser
```

### 5. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000/api
- **Django Admin**: http://localhost:8000/admin
- **PostgreSQL**: localhost:5432

## 🛠️ Development

### Running Services Individually

**Backend:**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

**Database:**
```bash
docker-compose up db
```

### Useful Commands

```bash
# View logs
docker-compose logs -f

# Stop all services
docker-compose down

# Remove volumes (careful: deletes database data)
docker-compose down -v

# Rebuild specific service
docker-compose build backend

# Execute commands in containers
docker-compose exec backend python manage.py shell
docker-compose exec frontend npm install <package>

# Access database
docker-compose exec db psql -U webapp_user -d webapp_db
```

## 📁 Project Structure

### Backend (`/backend`)
```
backend/
├── core/              # Django project settings
├── apps/
│   ├── accounts/      # User authentication and management
│   └── api/           # REST API endpoints
├── manage.py
├── requirements.txt
└── Dockerfile
```

### Frontend (`/frontend`)
```
frontend/
├── src/
│   ├── components/    # React components
│   ├── pages/         # Page components
│   ├── services/      # API services
│   ├── contexts/      # React contexts (Auth, etc.)
│   ├── types/         # TypeScript types
│   └── utils/         # Utility functions
├── public/
├── package.json
└── Dockerfile
```

## 🔐 Environment Variables

See `.env.example` for all required environment variables.

## 🧪 Testing

**Backend:**
```bash
docker-compose exec backend python manage.py test
```

**Frontend:**
```bash
docker-compose exec frontend npm test
```

## 📝 API Documentation

API endpoints are available at:
- `/api/auth/` - Authentication endpoints
- `/api/users/` - User management
- `/api/` - Additional API endpoints

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📄 License

MIT License

## 🆘 Troubleshooting

**Port already in use:**
```bash
# Change ports in docker-compose.yml
```

**Database connection issues:**
```bash
# Restart database service
docker-compose restart db
```

**Frontend can't connect to backend:**
- Check CORS settings in backend
- Verify REACT_APP_API_URL in .env
- Ensure backend is running

**Google OAuth not working:**
- Verify credentials in .env
- Check authorized redirect URIs in Google Console
- Ensure URLs match exactly (including http/https)
