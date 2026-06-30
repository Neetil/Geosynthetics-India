import { Box, Container, Typography, Card, CardContent } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import Header from '../components/Header';
import Footer from '../components/Footer';
import hero1 from '../assets/hero1.jpg';


const TEAL_ACCENT = '#50a3a2';
const DARK_TEXT = '#2c3e50';
const BODY_TEXT = '#444444';
const FONT = "'Segoe UI', system-ui, sans-serif";

const objectives = [
  'To collect and disseminate knowledge on all matters relevant to geotextiles, geomembranes and related products, e.g by promoting seminars, conferences etc.',
  'To promote advancement of the state-of-the-art of geotextiles, geomembranes and related products and of their applications, e.g. by encouraging, through its members, the harmonization of test methods, equipment and criteria.',
  'To improve communication and understanding regarding such products, e.g. between designers, manufacturers and users and especially between the textile and civil engineering communities.',
];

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
          Vision & Mission
        </Typography>
      </Container>
    </Box>
  );
}

function VisionMission() {
  return (
    <Box sx={{ fontFamily: FONT }}>
      <Header />
      <PageBanner />

      <Box sx={{ py: { xs: 5, md: 7 }, bgcolor: '#fff' }}>
        <Container maxWidth="lg">
          <Card
            elevation={0}
            sx={{
              bgcolor: '#fafbfc',
              border: '1px solid #e8ecef',
              borderTop: `4px solid ${TEAL_ACCENT}`,
              borderRadius: 2,
              boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
            }}
          >
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Typography
                sx={{
                  fontWeight: 700,
                  color: DARK_TEXT,
                  fontFamily: FONT,
                  fontSize: { xs: '1.4rem', md: '1.6rem' },
                  mb: 1,
                }}
              >
                Objectives
              </Typography>
              <Box sx={{ width: 45, height: 3, bgcolor: TEAL_ACCENT, mb: 3 }} />

              {objectives.map((item) => (
                <Box
                  key={item}
                  sx={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 2,
                    mb: 2.5,
                  }}
                >
                  <Box
                    sx={{
                      width: 30,
                      height: 30,
                      borderRadius: '50%',
                      bgcolor: TEAL_ACCENT,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      mt: 0.2,
                    }}
                  >
                    <CheckIcon sx={{ fontSize: 18, color: '#fff' }} />
                  </Box>
                  <Typography sx={{ color: BODY_TEXT, lineHeight: 1.85, fontSize: '1.1rem', textAlign: 'left' }}>
                    {item}
                  </Typography>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}

export default VisionMission;
