'use client';

import React from 'react';
import { Container, Typography, Box, Button, Grid, Card, CardContent } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useAuth } from '../contexts/AuthContext';
import CodeIcon from '@mui/icons-material/Code';
import StorageIcon from '@mui/icons-material/Storage';
import LockIcon from '@mui/icons-material/Lock';

export default function Home() {
  const { user } = useAuth();
  const router = useRouter();

  const features = [
    {
      icon: <CodeIcon sx={{ fontSize: 48, color: 'primary.main' }} />,
      title: 'React + Next.js',
      description: 'Modern frontend with TypeScript, Next.js 14, and Material-UI for scalable applications.',
    },
    {
      icon: <StorageIcon sx={{ fontSize: 48, color: 'primary.main' }} />,
      title: 'Django + PostgreSQL',
      description: 'Robust backend with Django REST framework and PostgreSQL database.',
    },
    {
      icon: <LockIcon sx={{ fontSize: 48, color: 'primary.main' }} />,
      title: 'Google OAuth',
      description: 'Secure authentication with Google Sign-In integration.',
    },
  ];

  return (
    <Container maxWidth="lg">
      <Box
        sx={{
          minHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          py: 8,
        }}
      >
        <Typography
          variant="h1"
          sx={{
            mb: 2,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Welcome to Web App Base
        </Typography>

        <Typography
          variant="h5"
          color="text.secondary"
          sx={{ mb: 4, maxWidth: '800px' }}
        >
          A modern, scalable full-stack web application template with React, Django,
          PostgreSQL, and Google OAuth authentication.
        </Typography>

        {user ? (
          <Box>
            <Typography variant="h6" sx={{ mb: 3 }}>
              Hello, {user.first_name || user.email}!
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={() => router.push('/profile')}
            >
              Go to Profile
            </Button>
          </Box>
        ) : (
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="contained"
              size="large"
              onClick={() => router.push('/register')}
            >
              Get Started
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => router.push('/login')}
            >
              Login
            </Button>
          </Box>
        )}

        <Grid container spacing={4} sx={{ mt: 8 }}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  p: 3,
                  transition: 'transform 0.3s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                  },
                }}
              >
                <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                <CardContent sx={{ textAlign: 'center' }}>
                  <Typography variant="h5" component="h2" gutterBottom>
                    {feature.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
}
