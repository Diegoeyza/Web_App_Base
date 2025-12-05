# Backend Setup Guide

## Prerequisites

- Python 3.11+
- PostgreSQL 15+
- pip and virtualenv

## Installation

### 1. Create Virtual Environment

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

### 3. Environment Configuration

Create a `.env` file in the project root:

```bash
cp ../.env.example ../.env
```

Edit `.env` and configure:
- `DJANGO_SECRET_KEY`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- Database credentials

### 4. Database Setup

Ensure PostgreSQL is running, then:

```bash
python manage.py migrate
python manage.py createsuperuser
```

### 5. Run Development Server

```bash
python manage.py runserver
```

The API will be available at `http://localhost:8000/api/`

## Project Structure

```
backend/
├── core/                 # Django project settings
│   ├── settings.py       # Main settings
│   ├── urls.py          # URL routing
│   └── wsgi.py          # WSGI config
├── apps/
│   ├── accounts/        # User authentication
│   │   ├── models.py    # Custom User model
│   │   ├── serializers.py
│   │   ├── views.py
│   │   └── admin.py
│   └── api/             # API endpoints
│       ├── urls.py
│       └── views.py
├── manage.py
├── requirements.txt
└── Dockerfile
```

## API Endpoints

### Authentication
- `POST /api/auth/login/` - Email/password login
- `POST /api/auth/logout/` - Logout
- `POST /api/auth/registration/` - Register new user
- `POST /api/auth/google/` - Google OAuth login

### Users
- `GET /api/users/me/` - Get current user
- `PATCH /api/users/update_profile/` - Update profile
- `GET /api/users/` - List users (authenticated)

## Management Commands

```bash
# Create migrations
python manage.py makemigrations

# Apply migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Collect static files
python manage.py collectstatic

# Run tests
python manage.py test

# Open Django shell
python manage.py shell
```

## Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs:
   - `http://localhost:8000/accounts/google/login/callback/`
6. Copy Client ID and Secret to `.env`

## Development Tips

- Use Django Debug Toolbar for debugging
- Enable logging in `settings.py` for API debugging
- Use Django shell for testing models: `python manage.py shell`
- Create custom management commands in `apps/<app>/management/commands/`

## Production Checklist

- [ ] Set `DEBUG=False`
- [ ] Update `SECRET_KEY`
- [ ] Configure `ALLOWED_HOSTS`
- [ ] Set up proper PostgreSQL credentials
- [ ] Enable HTTPS
- [ ] Configure CORS properly
- [ ] Set up static file serving (WhiteNoise/CDN)
- [ ] Enable security middleware
- [ ] Set up logging
- [ ] Configure email backend
