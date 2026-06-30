import { Box, Container, Typography, Grid, Card, CardContent, CardMedia, Button, Chip } from '@mui/material';
import Header from '../components/Header';
import Footer from '../components/Footer';
import hero1 from '../assets/hero1.jpg';

const FONT = "'Segoe UI', system-ui, sans-serif";

function PageBanner() {
  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: { xs: 320, md: 380 },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage: `url(${hero1})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        pt: 12,
      }}
    >
      <Box sx={{ position: 'absolute', inset: 0, bgcolor: 'rgba(47, 58, 61, 0.8)' }} />
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, textAlign: 'center', py: 6 }}>
        <Typography
          variant="h3"
          sx={{ color: '#fff', fontWeight: 700, fontFamily: FONT, fontSize: { xs: '2rem', md: '2.5rem' } }}
        >
          Forthcoming Events
        </Typography>
      </Container>
    </Box>
  );
}

function ForthcomingEvents() {
  return (
    <>
      <Header />
      <PageBanner title="Forthcoming Events" />
      
      <Footer />
    </>
  );
}



export default ForthcomingEvents;
