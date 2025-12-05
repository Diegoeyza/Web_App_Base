import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, IconButton } from '@mui/material';
import { Brightness4, Brightness7 } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <AppBar position="sticky" elevation={0} color="transparent">
      <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
        <Typography 
          variant="h6" 
          component="div" 
          sx={{ 
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '1.25rem',
            color: 'text.primary',
          }} 
          onClick={() => navigate('/')}
        >
          Web App Base
        </Typography>
        <Box display="flex" alignItems="center" gap={2}>
          <IconButton onClick={toggleDarkMode} sx={{ mr: 1, color: 'text.primary' }}>
            {darkMode ? <Brightness7 /> : <Brightness4 />}
          </IconButton>
          {user ? (
            <>
              <Typography variant="body2" sx={{ display: { xs: 'none', sm: 'block' }, color: 'text.primary' }}>
                {user.full_name || user.email}
              </Typography>
              <Button sx={{ color: 'text.primary' }} onClick={() => navigate('/profile')}>
                Profile
              </Button>
              <Button 
                variant="outlined" 
                onClick={handleLogout}
                sx={{ 
                  color: 'text.primary',
                  borderColor: 'text.primary',
                  '&:hover': {
                    borderColor: 'text.primary',
                    backgroundColor: (theme) => 
                      theme.palette.mode === 'dark' 
                        ? 'rgba(255, 255, 255, 0.1)' 
                        : 'rgba(0, 0, 0, 0.05)',
                  }
                }}
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button sx={{ color: 'text.primary' }} onClick={() => navigate('/login')}>
                Login
              </Button>
              <Button 
                variant="contained" 
                onClick={() => navigate('/register')}
                disableElevation
              >
                Sign Up
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
