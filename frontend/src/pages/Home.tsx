import React from 'react';
import { Container, Typography, Box, Grid, Card, CardContent, alpha } from '@mui/material';
import { 
  Code as CodeIcon, 
  Storage as StorageIcon, 
  Lock as LockIcon, 
  CloudQueue as DockerIcon, 
  Speed as SpeedIcon, 
  AccountTree as ArchitectureIcon 
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';

const features = [
  {
    icon: CodeIcon,
    title: 'React TypeScript',
    description: 'Modern React 18 with TypeScript, Material-UI, and React Router',
    color: '#61DAFB',
  },
  {
    icon: StorageIcon,
    title: 'Django Backend',
    description: 'Django 4.2 with REST Framework and custom user authentication',
    color: '#092E20',
  },
  {
    icon: StorageIcon,
    title: 'PostgreSQL',
    description: 'Robust relational database for data persistence',
    color: '#4169E1',
  },
  {
    icon: LockIcon,
    title: 'Google OAuth',
    description: 'Secure authentication with Google Sign-In',
    color: '#EA4335',
  },
  {
    icon: DockerIcon,
    title: 'Docker',
    description: 'Fully containerized and ready for deployment',
    color: '#2496ED',
  },
  {
    icon: ArchitectureIcon,
    title: 'Modular',
    description: 'Clean, organized, and easily extendable codebase',
    color: '#9C27B0',
  },
];

const Home: React.FC = () => {
  const { user } = useAuth();

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            pt: { xs: 8, md: 12 },
            pb: { xs: 6, md: 10 },
            textAlign: 'center',
          }}
        >
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem' },
              mb: 2,
              background: 'linear-gradient(135deg, #0A84FF 0%, #00D4FF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Web App Base
          </Typography>
          
          {user && (
            <Typography
              variant="h4"
              sx={{
                mb: 4,
                color: 'text.secondary',
                fontWeight: 400,
                fontSize: { xs: '1.25rem', sm: '1.75rem', md: '2rem' },
              }}
            >
              Welcome back, {user.first_name || user.email}
            </Typography>
          )}

          <Typography
            variant="body1"
            sx={{
              mb: 6,
              color: 'text.secondary',
              fontSize: { xs: '1rem', md: '1.25rem' },
              maxWidth: '800px',
              mx: 'auto',
              lineHeight: 1.6,
            }}
          >
            A modern, production-ready web application starter with React, Django, 
            PostgreSQL, and Google OAuth. Built with best practices and ready to scale.
          </Typography>
        </Box>

        <Grid container spacing={3} sx={{ pb: 10 }}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  height: '100%',
                  background: (theme) =>
                    theme.palette.mode === 'dark'
                      ? 'rgba(255, 255, 255, 0.05)'
                      : 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(20px)',
                  border: (theme) =>
                    `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: (theme) =>
                      theme.palette.mode === 'dark'
                        ? '0 20px 60px rgba(0, 0, 0, 0.6)'
                        : '0 20px 60px rgba(0, 0, 0, 0.15)',
                    border: (theme) =>
                      `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
                  },
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  <Box
                    sx={{
                      width: 56,
                      height: 56,
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 3,
                      background: `linear-gradient(135deg, ${alpha(
                        feature.color,
                        0.2
                      )} 0%, ${alpha(feature.color, 0.05)} 100%)`,
                    }}
                  >
                    <feature.icon sx={{ fontSize: 32, color: feature.color }} />
                  </Box>
                  <Typography
                    variant="h6"
                    sx={{
                      mb: 1.5,
                      fontWeight: 600,
                      color: 'text.primary',
                    }}
                  >
                    {feature.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'text.secondary',
                      lineHeight: 1.7,
                    }}
                  >
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Home;
