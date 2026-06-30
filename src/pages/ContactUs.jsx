import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  IconButton,
} from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import YouTubeIcon from '@mui/icons-material/YouTube';
import Header from '../components/Header';
import Footer from '../components/Footer';
import hero1 from '../assets/hero1.jpg';

const TEAL = '#5499a0';
const TEAL_ACCENT = '#50a3a2';
const TEAL_DARK = '#3b8d8d';
const SECTION_BG = '#f4f7f9';
const DARK_TEXT = '#2c3e50';
const FONT = "'Segoe UI', system-ui, sans-serif";

const contactItems = [
  { icon: LocationOnIcon, text: 'New Delhi, India' },
  { icon: PhoneIcon, text: '011-26116567' },
  { icon: EmailIcon, text: 'contact@geosyntheticsindia.org' },
  { icon: AccessTimeIcon, text: 'Monday - Friday: 9:00 AM - 5:00 PM' },
];

const socialLinks = [
  { icon: FacebookIcon, href: 'https://www.facebook.com' },
  { icon: TwitterIcon, href: 'https://www.twitter.com' },
  { icon: LinkedInIcon, href: 'https://www.linkedin.com' },
  { icon: YouTubeIcon, href: 'https://www.youtube.com' },
];

const inputSx = {
  '& .MuiOutlinedInput-root': {
    fontFamily: FONT,
    bgcolor: '#fff',
    borderRadius: 1,
  },
  '& .MuiInputLabel-root': { fontFamily: FONT },
};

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
          Contact Us
        </Typography>
        <Typography
          sx={{
            color: 'rgba(255,255,255,0.9)',
            fontFamily: FONT,
            fontSize: { xs: '0.95rem', md: '1.05rem' },
            lineHeight: 1.8,
            maxWidth: 620,
            mx: 'auto',
          }}
        >
          Get in touch with the Indian Chapter of International Geosynthetics Society
        </Typography>
      </Container>
    </Box>
  );
}

function SectionHeading({ title, subtitle }) {
  return (
    <Box sx={{ textAlign: 'center', mb: 5 }}>
      <Typography
        sx={{
          fontWeight: 700,
          color: DARK_TEXT,
          fontFamily: FONT,
          fontSize: { xs: '1.6rem', md: '2rem' },
          mb: 1,
        }}
      >
        {title}
      </Typography>
      <Box sx={{ width: 50, height: 3, bgcolor: TEAL_ACCENT, mx: 'auto', mb: subtitle ? 2 : 0 }} />
      {subtitle && (
        <Typography sx={{ color: '#777', fontSize: '0.95rem', maxWidth: 560, mx: 'auto' }}>{subtitle}</Typography>
      )}
    </Box>
  );
}

function ContactUs() {
  return (
    <Box sx={{ fontFamily: FONT }}>
      <Header />
      <PageBanner />

      <Box sx={{ py: { xs: 5, md: 7 }, bgcolor: '#fff' }}>
        <Container maxWidth="lg">
          <SectionHeading
            title="Get In Touch"
            subtitle="Have questions about geosynthetics or our activities? We'd love to hear from you."
          />

          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Card
                elevation={0}
                sx={{
                  height: '100%',
                  bgcolor: SECTION_BG,
                  border: '1px solid #e8ecef',
                  borderRadius: 2,
                  boxShadow: '0 4px 16px rgba(0,0,0,0.05)',
                }}
              >
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                    <LocationOnIcon sx={{ color: TEAL_DARK, fontSize: 28 }} />
                    <Typography sx={{ fontWeight: 700, color: DARK_TEXT, fontFamily: FONT, fontSize: '1.2rem' }}>
                      Contact Information
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, mb: 4 }}>
                    {contactItems.map(({ icon: Icon, text }) => (
                      <Box key={text} sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                        <Icon sx={{ color: TEAL_DARK, fontSize: 22, mt: 0.2 }} />
                        <Typography sx={{ color: '#555', fontSize: '0.95rem', lineHeight: 1.6 }}>{text}</Typography>
                      </Box>
                    ))}
                  </Box>

                  <Typography sx={{ fontWeight: 700, color: TEAL_DARK, fontFamily: FONT, mb: 2 }}>
                    Follow Us
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1.5 }}>
                    {socialLinks.map(({ icon: Icon, href }) => (
                      <IconButton
                        key={href}
                        component="a"
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{
                          bgcolor: TEAL_DARK,
                          color: '#fff',
                          width: 40,
                          height: 40,
                          '&:hover': { bgcolor: TEAL },
                        }}
                      >
                        <Icon sx={{ fontSize: 20 }} />
                      </IconButton>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Card
                elevation={0}
                sx={{
                  height: '100%',
                  bgcolor: SECTION_BG,
                  border: '1px solid #e8ecef',
                  borderRadius: 2,
                  boxShadow: '0 4px 16px rgba(0,0,0,0.05)',
                }}
              >
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                    <EmailOutlinedIcon sx={{ color: TEAL_DARK, fontSize: 28 }} />
                    <Typography sx={{ fontWeight: 700, color: DARK_TEXT, fontFamily: FONT, fontSize: '1.2rem' }}>
                      Send Us a Message
                    </Typography>
                  </Box>
                  <Typography sx={{ color: '#777', fontSize: '0.9rem', mb: 3 }}>
                    If you have any questions please feel free to contact with us.
                  </Typography>

                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12 }}>
                      <TextField fullWidth placeholder="Full Name" sx={inputSx} />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <TextField fullWidth placeholder="Email Address" type="email" sx={inputSx} />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <TextField fullWidth placeholder="Phone Number" sx={inputSx} />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <TextField fullWidth placeholder="Subject" sx={inputSx} />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <TextField fullWidth placeholder="Your Message" multiline rows={4} sx={inputSx} />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <Button
                        variant="contained"
                        fullWidth
                        sx={{
                          bgcolor: TEAL_DARK,
                          textTransform: 'none',
                          fontFamily: FONT,
                          fontWeight: 600,
                          py: 1.4,
                          fontSize: '1rem',
                          boxShadow: 'none',
                          '&:hover': { bgcolor: TEAL, boxShadow: 'none' },
                        }}
                      >
                        Send Message
                      </Button>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 5, md: 7 }, bgcolor: SECTION_BG }}>
        <Container maxWidth="lg">
          <SectionHeading title="Our Location" subtitle="Find us on the map" />
          <Box
            sx={{
              borderRadius: 2,
              overflow: 'hidden',
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
              border: '1px solid #e8ecef',
            }}
          >
            <Box
              component="iframe"
              title="Central Board of Irrigation and Power Location"
              src="https://maps.google.com/maps?q=Central+Board+of+Irrigation+and+Power,+Malcha+Marg,+Chanakyapuri,+New+Delhi,+Delhi+110021&t=&z=15&ie=UTF8&iwloc=&output=embed"
              sx={{
                width: '100%',
                height: { xs: 320, md: 450 },
                border: 0,
                display: 'block',
              }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Box>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}

export default ContactUs;
