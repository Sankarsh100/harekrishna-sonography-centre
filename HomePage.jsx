import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  LocalHospital,
  Schedule,
  Verified,
  Phone,
  WhatsApp,
  Star,
  TrendingUp,
  Security,
  Support,
} from '@mui/icons-material';

// Components
import HeroSection from '../components/Home/HeroSection';
import ServicesSection from '../components/Home/ServicesSection';
import StatsSection from '../components/Home/StatsSection';
import TestimonialsSection from '../components/Home/TestimonialsSection';
import CTASection from '../components/Home/CTASection';

const HomePage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // Key features data
  const features = [
    {
      icon: <LocalHospital sx={{ fontSize: 40, color: theme.palette.primary.main }} />,
      title: 'Advanced Technology',
      description: 'State-of-the-art ultrasound equipment with 3D/4D capabilities for precise diagnostics.',
      color: 'primary',
    },
    {
      icon: <Verified sx={{ fontSize: 40, color: theme.palette.secondary.main }} />,
      title: 'Expert Care',
      description: 'Dr. Arvind Aghav - experienced radiologist with specialized training and proven expertise.',
      color: 'secondary',
    },
    {
      icon: <Schedule sx={{ fontSize: 40, color: theme.palette.primary.main }} />,
      title: '24/7 Emergency',
      description: 'Round-the-clock availability for urgent diagnostic requirements and emergency care.',
      color: 'primary',
    },
    {
      icon: <Security sx={{ fontSize: 40, color: theme.palette.secondary.main }} />,
      title: 'Patient Safety',
      description: 'Hygienic, safe environment with strict infection control protocols and patient privacy.',
      color: 'secondary',
    },
  ];

  // Quick stats
  const stats = [
    { number: '10000+', label: 'Patients Served', icon: '👥' },
    { number: '15+', label: 'Years Experience', icon: '⭐' },
    { number: '25+', label: 'Services Offered', icon: '🏥' },
    { number: '99%', label: 'Accuracy Rate', icon: '🎯' },
  ];

  // Popular services
  const popularServices = [
    {
      name: 'Pregnancy Scans',
      description: '3D/4D pregnancy monitoring with advanced imaging',
      price: 'From ₹1,200',
      icon: '👶',
      popular: true,
    },
    {
      name: 'Whole Abdomen',
      description: 'Complete abdominal examination',
      price: 'From ₹800',
      icon: '🔍',
    },
    {
      name: 'Doppler Studies',
      description: 'Blood flow assessment and vascular screening',
      price: 'From ₹1,600',
      icon: '💓',
    },
    {
      name: 'Guided Procedures',
      description: 'FNAC, Biopsy with precision guidance',
      price: 'From ₹2,500',
      icon: '🎯',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Harekrishna Sonography Centre - Advanced Diagnostic Imaging | Jafrabad, Maharashtra</title>
        <meta 
          name="description" 
          content="Expert diagnostic imaging services in Jafrabad. 3D/4D pregnancy scans, ultrasound, doppler studies & guided procedures. Book appointment with Dr. Arvind Aghav." 
        />
        <meta 
          name="keywords" 
          content="sonography, ultrasound, 3D 4D scan, pregnancy scan, doppler, diagnostic imaging, Jafrabad, Maharashtra, Dr Arvind Aghav" 
        />
      </Helmet>

      {/* Hero Section */}
      <HeroSection />

      {/* Key Features */}
      <Box sx={{ py: 8, backgroundColor: 'grey.50' }}>
        <Container maxWidth="lg">
          <Box textAlign="center" mb={6}>
            <Chip 
              label="Why Choose Us"
              sx={{ 
                backgroundColor: theme.palette.primary.main,
                color: 'white',
                fontWeight: 600,
                mb: 2,
              }}
            />
            <Typography 
              variant="h2" 
              className="serif-heading"
              sx={{ 
                fontSize: { xs: '2rem', md: '2.5rem' },
                color: 'text.primary',
                mb: 2,
              }}
            >
              Excellence in Every Aspect
            </Typography>
            <Typography 
              variant="h6" 
              color="text.secondary"
              sx={{ maxWidth: 600, mx: 'auto' }}
            >
              We combine advanced technology with compassionate care to deliver 
              the best diagnostic imaging experience
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    textAlign: 'center',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 12px 30px rgba(0,0,0,0.15)',
                    },
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Box mb={2}>
                      {feature.icon}
                    </Box>
                    <Typography 
                      variant="h6" 
                      gutterBottom 
                      fontWeight={600}
                      color="text.primary"
                    >
                      {feature.title}
                    </Typography>
                    <Typography 
                      variant="body2" 
                      color="text.secondary"
                      lineHeight={1.6}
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

      {/* Quick Stats */}
      <Box sx={{ py: 8, background: 'linear-gradient(135deg, #EA5A2B, #009639)' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {stats.map((stat, index) => (
              <Grid item xs={6} md={3} key={index}>
                <Box textAlign="center" color="white">
                  <Typography 
                    variant="h2" 
                    fontWeight={700}
                    sx={{ 
                      fontSize: { xs: '1.5rem', md: '2.5rem' },
                      mb: 1,
                    }}
                  >
                    {stat.icon} {stat.number}
                  </Typography>
                  <Typography 
                    variant="h6"
                    sx={{ 
                      fontSize: { xs: '0.9rem', md: '1.1rem' },
                      opacity: 0.9,
                    }}
                  >
                    {stat.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Popular Services */}
      <Box sx={{ py: 8 }}>
        <Container maxWidth="lg">
          <Box textAlign="center" mb={6}>
            <Chip 
              label="Our Services"
              sx={{ 
                backgroundColor: theme.palette.secondary.main,
                color: 'white',
                fontWeight: 600,
                mb: 2,
              }}
            />
            <Typography 
              variant="h2" 
              className="serif-heading"
              sx={{ 
                fontSize: { xs: '2rem', md: '2.5rem' },
                color: 'text.primary',
                mb: 2,
              }}
            >
              Popular Diagnostic Services
            </Typography>
            <Typography 
              variant="h6" 
              color="text.secondary"
              sx={{ maxWidth: 600, mx: 'auto', mb: 4 }}
            >
              Comprehensive diagnostic imaging with latest technology and expert interpretation
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {popularServices.map((service, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    position: 'relative',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-5px)',
                      boxShadow: '0 8px 25px rgba(0,0,0,0.12)',
                    },
                  }}
                >
                  {service.popular && (
                    <Chip
                      label="Popular"
                      color="primary"
                      size="small"
                      sx={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        zIndex: 1,
                      }}
                    />
                  )}
                  
                  <CardContent sx={{ p: 3 }}>
                    <Typography 
                      variant="h3" 
                      sx={{ fontSize: '2rem', mb: 2 }}
                      textAlign="center"
                    >
                      {service.icon}
                    </Typography>
                    
                    <Typography 
                      variant="h6" 
                      gutterBottom 
                      fontWeight={600}
                      color="text.primary"
                    >
                      {service.name}
                    </Typography>
                    
                    <Typography 
                      variant="body2" 
                      color="text.secondary"
                      sx={{ mb: 2, lineHeight: 1.6 }}
                    >
                      {service.description}
                    </Typography>
                    
                    <Typography 
                      variant="h6" 
                      color="primary.main"
                      fontWeight={600}
                    >
                      {service.price}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          <Box textAlign="center" mt={4}>
            <Button
              component={Link}
              to="/services"
              variant="contained"
              size="large"
              sx={{
                background: 'linear-gradient(135deg, #EA5A2B, #009639)',
                px: 4,
                py: 1.5,
                borderRadius: 25,
              }}
            >
              View All Services
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Call to Action */}
      <Box sx={{ py: 8, backgroundColor: 'grey.50' }}>
        <Container maxWidth="md">
          <Box textAlign="center">
            <Typography 
              variant="h2" 
              className="serif-heading"
              sx={{ 
                fontSize: { xs: '2rem', md: '2.5rem' },
                color: 'text.primary',
                mb: 3,
              }}
            >
              Ready to Book Your Appointment?
            </Typography>
            
            <Typography 
              variant="h6" 
              color="text.secondary"
              sx={{ mb: 4 }}
            >
              Get expert diagnostic imaging with compassionate care. 
              Available 6 days a week with emergency services.
            </Typography>

            <Box 
              display="flex" 
              gap={2} 
              justifyContent="center"
              flexDirection={{ xs: 'column', sm: 'row' }}
              alignItems="center"
            >
              <Button
                component={Link}
                to="/appointment"
                variant="contained"
                size="large"
                startIcon={<Schedule />}
                sx={{
                  background: 'linear-gradient(135deg, #EA5A2B, #009639)',
                  px: 4,
                  py: 1.5,
                  borderRadius: 25,
                  minWidth: { xs: '100%', sm: 'auto' },
                }}
              >
                Book Appointment
              </Button>

              <Button
                href="tel:9356115517"
                variant="outlined"
                size="large"
                startIcon={<Phone />}
                sx={{
                  px: 4,
                  py: 1.5,
                  borderRadius: 25,
                  borderColor: 'primary.main',
                  color: 'primary.main',
                  minWidth: { xs: '100%', sm: 'auto' },
                }}
              >
                Call Now
              </Button>

              <Button
                href="https://wa.me/919356115517"
                target="_blank"
                rel="noopener noreferrer"
                variant="outlined"
                size="large"
                startIcon={<WhatsApp />}
                sx={{
                  px: 4,
                  py: 1.5,
                  borderRadius: 25,
                  borderColor: 'secondary.main',
                  color: 'secondary.main',
                  minWidth: { xs: '100%', sm: 'auto' },
                }}
              >
                WhatsApp
              </Button>
            </Box>

            <Box mt={4}>
              <Typography variant="body2" color="text.secondary">
                📍 Eklavya Chowk, In front of SBI Bank, Tembhurni Road, Jafrabad
              </Typography>
              <Typography variant="body2" color="text.secondary">
                🕒 Monday - Saturday: 9:00 AM to 7:00 PM
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>
    </>
  );
};

export default HomePage;
