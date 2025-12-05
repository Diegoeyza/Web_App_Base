import React, { useState, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeContext } from './contexts/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';

const GOOGLE_CLIENT_ID = process.env.REACT_APP_GOOGLE_CLIENT_ID || '';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : true;
  });

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? 'dark' : 'light',
          primary: {
            main: darkMode ? '#0A84FF' : '#007AFF',
            light: darkMode ? '#409CFF' : '#5AC8FA',
            dark: darkMode ? '#0066CC' : '#0051D5',
          },
          secondary: {
            main: darkMode ? '#FF453A' : '#FF3B30',
          },
          background: {
            default: darkMode ? '#000000' : '#F5F5F7',
            paper: darkMode ? '#1C1C1E' : '#FFFFFF',
          },
          text: {
            primary: darkMode ? '#FFFFFF' : '#1D1D1F',
            secondary: darkMode ? '#98989D' : '#6E6E73',
          },
        },
        typography: {
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Helvetica", "Arial", sans-serif',
          h1: {
            fontSize: '3.5rem',
            fontWeight: 700,
            letterSpacing: '-0.02em',
          },
          h2: {
            fontSize: '2.75rem',
            fontWeight: 700,
            letterSpacing: '-0.01em',
          },
          h3: {
            fontSize: '2.25rem',
            fontWeight: 600,
            letterSpacing: '-0.01em',
          },
          h4: {
            fontSize: '1.75rem',
            fontWeight: 600,
          },
          h5: {
            fontSize: '1.5rem',
            fontWeight: 600,
          },
          h6: {
            fontSize: '1.25rem',
            fontWeight: 600,
          },
          body1: {
            fontSize: '1.0625rem',
            lineHeight: 1.6,
          },
          button: {
            textTransform: 'none',
            fontWeight: 500,
          },
        },
        shape: {
          borderRadius: 12,
        },
        components: {
          MuiButton: {
            styleOverrides: {
              root: {
                borderRadius: 980,
                padding: '12px 24px',
                fontSize: '1.0625rem',
                fontWeight: 500,
                boxShadow: 'none',
                '&:hover': {
                  boxShadow: 'none',
                },
              },
              contained: {
                background: darkMode 
                  ? 'linear-gradient(135deg, #0A84FF 0%, #0066CC 100%)'
                  : 'linear-gradient(135deg, #007AFF 0%, #0051D5 100%)',
                '&:hover': {
                  background: darkMode
                    ? 'linear-gradient(135deg, #409CFF 0%, #0A84FF 100%)'
                    : 'linear-gradient(135deg, #5AC8FA 0%, #007AFF 100%)',
                },
              },
              outlined: {
                borderWidth: 2,
                '&:hover': {
                  borderWidth: 2,
                },
              },
            },
          },
          MuiPaper: {
            styleOverrides: {
              root: {
                backgroundImage: 'none',
                backdropFilter: 'blur(20px)',
              },
              elevation1: {
                boxShadow: darkMode
                  ? '0 4px 30px rgba(0, 0, 0, 0.5)'
                  : '0 4px 30px rgba(0, 0, 0, 0.1)',
              },
              elevation3: {
                boxShadow: darkMode
                  ? '0 8px 40px rgba(0, 0, 0, 0.6)'
                  : '0 8px 40px rgba(0, 0, 0, 0.12)',
              },
            },
          },
          MuiAppBar: {
            styleOverrides: {
              root: {
                backgroundColor: darkMode ? 'rgba(28, 28, 30, 0.8)' : 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(20px) saturate(180%)',
                boxShadow: darkMode
                  ? '0 1px 0 0 rgba(255, 255, 255, 0.1)'
                  : '0 1px 0 0 rgba(0, 0, 0, 0.1)',
              },
            },
          },
          MuiTextField: {
            styleOverrides: {
              root: {
                '& .MuiOutlinedInput-root': {
                  backgroundColor: darkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.02)',
                  '&:hover': {
                    backgroundColor: darkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.04)',
                  },
                },
              },
            },
          },
        },
      }),
    [darkMode]
  );

  const toggleDarkMode = () => {
    setDarkMode((prev: boolean) => {
      const newMode = !prev;
      localStorage.setItem('darkMode', JSON.stringify(newMode));
      return newMode;
    });
  };

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <ThemeContext.Provider value={{ darkMode, toggleDarkMode }}>
          <AuthProvider>
            <Router>
              <Navbar />
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route
                  path="/"
                  element={
                    <ProtectedRoute>
                      <Home />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </Router>
          </AuthProvider>
        </ThemeContext.Provider>
      </ThemeProvider>
    </GoogleOAuthProvider>
  );
}

export default App;
