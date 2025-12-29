import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, Box, Container, Typography, Button, AppBar, Toolbar } from '@mui/material';
import { QueryClient, QueryClientProvider } from 'react-query';
import './App.css';

// Create theme with brand colors
const theme = createTheme({
  palette: {
    primary: {
      main: '#EA5A2B', // Brand orange
      light: '#FF6B35',
      dark: '#D44820',
      contrastText: '#ffffff'
    },
    secondary: {
      main: '#009639', // Brand green
      light: '#00B843',
      dark: '#007A2E',
      contrastText: '#ffffff'
    },
    background: {
      default: '#fefefe',
      paper: '#ffffff'
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
});

// Create a client for React Query
const queryClient = new QueryClient();

// Simple Home component
function Home() {
  return (
    <Container maxWidth="lg" sx={{ mt: 8, mb: 8 }}>
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 700, color: 'primary.main' }}>
          Harekrishna Sonography Centre
        </Typography>
        <Typography variant="h5" color="text.secondary" paragraph>
          Advanced Diagnostic Imaging with Compassionate Care
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph sx={{ maxWidth: 800, mx: 'auto', mb: 4 }}>
          Expert sonography services led by Dr. Arvind A. Aghav (M.B.B.S., D.M.R.E., FFM UK certified).
          State-of-the-art technology for precise diagnostics and patient care.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button variant="contained" size="large" color="primary">
            Book Appointment
          </Button>
          <Button variant="outlined" size="large" color="secondary">
            View Services
          </Button>
        </Box>
      </Box>

      <Box sx={{ mt: 8 }}>
        <Typography variant="h4" gutterBottom align="center" sx={{ mb: 4 }}>
          Our Services
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 3 }}>
          {[
            { title: 'Pregnancy Scans', desc: '3D/4D pregnancy monitoring with advanced imaging' },
            { title: 'Whole Abdomen', desc: 'Complete abdominal examination' },
            { title: 'Doppler Studies', desc: 'Blood flow assessment and vascular screening' },
            { title: 'Guided Procedures', desc: 'FNAC, Biopsy with precision guidance' },
            { title: 'Pelvic Sonography', desc: 'Complete pelvic region examination' },
            { title: 'Emergency Services', desc: '24/7 availability for urgent diagnostics' },
          ].map((service, index) => (
            <Box
              key={index}
              sx={{
                p: 3,
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
                '&:hover': {
                  boxShadow: 3,
                  borderColor: 'primary.main',
                }
              }}
            >
              <Typography variant="h6" gutterBottom color="primary">
                {service.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {service.desc}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      <Box sx={{ mt: 8, p: 4, bgcolor: 'primary.main', color: 'white', borderRadius: 2 }}>
        <Typography variant="h4" gutterBottom align="center">
          Contact Us
        </Typography>
        <Typography variant="body1" align="center" paragraph>
          📍 Eklavya Chowk, In front of SBI Bank, Tembhurni Road, Jafrabad, District Jalna – 431206, Maharashtra
        </Typography>
        <Typography variant="body1" align="center">
          📞 9356115517, 8390584294
        </Typography>
        <Typography variant="body1" align="center">
          ✉️ drarvind.radiology@gmail.com
        </Typography>
      </Box>
    </Container>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <AppBar position="static">
            <Toolbar>
              <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                Harekrishna Sonography Centre
              </Typography>
              <Button color="inherit">Home</Button>
              <Button color="inherit">Services</Button>
              <Button color="inherit">Contact</Button>
            </Toolbar>
          </AppBar>

          <Box component="main" sx={{ flex: 1 }}>
            <Router>
              <Routes>
                <Route path="/" element={<Home />} />
              </Routes>
            </Router>
          </Box>

          <Box component="footer" sx={{ py: 3, px: 2, mt: 'auto', bgcolor: 'background.paper', borderTop: 1, borderColor: 'divider' }}>
            <Typography variant="body2" color="text.secondary" align="center">
              © 2024 Harekrishna Sonography Centre. All rights reserved.
            </Typography>
          </Box>
        </Box>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
