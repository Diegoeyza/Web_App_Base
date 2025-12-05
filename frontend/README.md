# Frontend Setup Guide

## Prerequisites

- Node.js 18+
- npm or yarn

## Installation

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Environment Configuration

Create a `.env` file in the frontend directory:

```
REACT_APP_API_URL=http://localhost:8000
REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id_here
```

### 3. Run Development Server

```bash
npm start
```

The app will open at `http://localhost:3000`

## Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App (irreversible)

## Project Structure

```
frontend/
├── public/              # Static files
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/      # Reusable components
│   │   ├── Navbar.tsx
│   │   └── ProtectedRoute.tsx
│   ├── contexts/        # React contexts
│   │   └── AuthContext.tsx
│   ├── pages/          # Page components
│   │   ├── Home.tsx
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   └── Profile.tsx
│   ├── services/       # API services
│   │   ├── api.ts
│   │   └── authService.ts
│   ├── types/          # TypeScript types
│   │   ├── auth.ts
│   │   └── api.ts
│   ├── App.tsx         # Main app component
│   ├── index.tsx       # Entry point
│   └── index.css       # Global styles
├── package.json
├── tsconfig.json
└── Dockerfile
```

## Key Technologies

- **React 18** - UI library
- **TypeScript** - Type safety
- **Material-UI** - Component library
- **React Router** - Navigation
- **Axios** - HTTP client
- **@react-oauth/google** - Google authentication

## Features

### Authentication
- Email/password login and registration
- Google OAuth integration
- Protected routes
- Automatic token management
- Session persistence

### Routing
- `/` - Home page (protected)
- `/login` - Login page
- `/register` - Registration page
- `/profile` - User profile (protected)

### State Management
- AuthContext for global auth state
- Local component state with useState
- API response caching

## Component Guidelines

### Creating New Components

```typescript
import React from 'react';
import { Box, Typography } from '@mui/material';

interface MyComponentProps {
  title: string;
}

const MyComponent: React.FC<MyComponentProps> = ({ title }) => {
  return (
    <Box>
      <Typography variant="h4">{title}</Typography>
    </Box>
  );
};

export default MyComponent;
```

### Adding New Pages

1. Create component in `src/pages/`
2. Add route in `App.tsx`
3. Wrap with `ProtectedRoute` if authentication required

### API Integration

```typescript
import api from '../services/api';

const fetchData = async () => {
  try {
    const response = await api.get('/api/endpoint/');
    return response.data;
  } catch (error) {
    console.error('Error fetching data:', error);
    throw error;
  }
};
```

## Styling

Using Material-UI theming:

```typescript
import { styled } from '@mui/material/styles';
import { Box } from '@mui/material';

const StyledBox = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  backgroundColor: theme.palette.primary.main,
}));
```

## Environment Variables

All environment variables must be prefixed with `REACT_APP_`:

- `REACT_APP_API_URL` - Backend API URL
- `REACT_APP_GOOGLE_CLIENT_ID` - Google OAuth Client ID

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` directory.

## Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm test -- --coverage
```

## Common Issues

### CORS Errors
- Ensure backend CORS settings include frontend URL
- Check `CORS_ALLOWED_ORIGINS` in Django settings

### Google OAuth Not Working
- Verify `REACT_APP_GOOGLE_CLIENT_ID` is set
- Check authorized origins in Google Console
- Ensure redirect URIs are configured

### API Connection Issues
- Verify `REACT_APP_API_URL` points to backend
- Check backend is running
- Inspect network tab in browser DevTools
