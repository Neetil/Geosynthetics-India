import { Link } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  Button,
  IconButton,
} from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TwitterIcon from '@mui/icons-material/Twitter';
import YouTubeIcon from '@mui/icons-material/YouTube';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

const FOOTER_BG = '#1e2b30';
const FOOTER_BOTTOM = '#171f23';
const ACCENT = '#4eb1ba';
const SOCIAL_BG = '#2a3c42';
const FONT = "'Segoe UI', system-ui, sans-serif";

const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about-us' },
  { label: 'Aims & Objectives', path: '/our-aim' },
  { label: 'Events', path: '/forthcoming-events' },
  { label: 'Publications', path: '/publications' },
];

function FooterHeading({ children }) {
  return (
    <Box sx={{ mb: 2.5 }}>
      <Typography
        sx={{
          fontWeight: 700,
          fontSize: '1.15rem',
          color: '#fff',
          fontFamily: FONT,
          mb: 1.4,
          letterSpacing: '0.01em',
        }}
      >
        {children}
      </Typography>
      <Box sx={{ width: 40, height: 3, bgcolor: ACCENT, borderRadius: '2px' }} />
    </Box>
  );
}

function Footer() {
  return (
    <Box component="footer" sx={{ fontFamily: FONT }}>
      {/* Main footer */}
      <Box
        sx={{
          bgcolor: FOOTER_BG,
          color: '#fff',
          pt: { xs: 5, md: 7 },
          pb: { xs: 4, md: 6 },
          borderTop: `3px solid ${ACCENT}`,
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 4, md: 4 }} alignItems="flex-start">

            {/* About Us */}
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <FooterHeading>About Us</FooterHeading>
              <Typography
                sx={{
                  color: 'rgba(255,255,255,0.6)',
                  fontSize: '0.875rem',
                  lineHeight: 1.9,
                  mb: 3,
                  pr: { md: 1 },
                }}
              >
                Indian Chapter of IGS was registered under Societies Registration Act 1860
                of India in June 1992 as the Committee for IGS (India).
              </Typography>
              <Box sx={{ display: 'flex', gap: 1.2 }}>
                {[FacebookIcon, TwitterIcon, LinkedInIcon, YouTubeIcon].map((Icon, i) => (
                  <IconButton
                    key={i}
                    size="small"
                    sx={{
                      bgcolor: SOCIAL_BG,
                      color: 'rgba(255,255,255,0.85)',
                      width: 38,
                      height: 38,
                      transition: 'background 0.2s',
                      '&:hover': { bgcolor: ACCENT },
                    }}
                  >
                    <Icon sx={{ fontSize: 18 }} />
                  </IconButton>
                ))}
              </Box>
            </Grid>

            {/* Quick Links */}
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <FooterHeading>Quick Links</FooterHeading>
              <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
                {quickLinks.map((link) => (
                  <Box
                    component="li"
                    key={link.path}
                    sx={{ mb: 1.5, display: 'flex', alignItems: 'center', gap: 0.8 }}
                  >
                    <ChevronRightIcon sx={{ fontSize: 15, color: ACCENT, flexShrink: 0 }} />
                    <Typography
                      component={Link}
                      to={link.path}
                      sx={{
                        color: 'rgba(255,255,255,0.6)',
                        textDecoration: 'none',
                        fontSize: '0.875rem',
                        lineHeight: 1.4,
                        transition: 'color 0.2s',
                        '&:hover': { color: ACCENT },
                      }}
                    >
                      {link.label}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Grid>

            {/* Contact Info */}
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <FooterHeading>Contact Info</FooterHeading>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {[
                  { Icon: PhoneIcon, text: '+91-8826434222' },
                  { Icon: EmailIcon, text: 'contact@geosyntheticsindia.org' },
                  { Icon: LocationOnIcon, text: 'New Delhi, India', alignStart: true },
                ].map(({ Icon, text, alignStart }, i) => (
                  <Box
                    key={i}
                    sx={{ display: 'flex', alignItems: alignStart ? 'flex-start' : 'center', gap: 1.5 }}
                  >
                    <Icon sx={{ fontSize: 18, color: ACCENT, flexShrink: 0, mt: alignStart ? 0.1 : 0 }} />
                    <Typography
                      sx={{
                        color: 'rgba(255,255,255,0.6)',
                        fontSize: '0.875rem',
                        lineHeight: 1.6,
                        wordBreak: 'break-word',
                      }}
                    >
                      {text}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Grid>

            {/* Newsletter */}
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <FooterHeading>Newsletter</FooterHeading>
              <Typography
                sx={{
                  color: 'rgba(255,255,255,0.6)',
                  fontSize: '0.875rem',
                  mb: 2.5,
                  lineHeight: 1.8,
                }}
              >
                Subscribe to our newsletter to get updates on our latest activities and events.
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'stretch',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '4px',
                  overflow: 'hidden',
                  bgcolor: 'rgba(0,0,0,0.18)',
                }}
              >
                <TextField
                  placeholder="Your email address"
                  size="small"
                  fullWidth
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: 'rgba(255,255,255,0.75)',
                      fontFamily: FONT,
                      fontSize: '0.82rem',
                      bgcolor: 'transparent',
                      borderRadius: 0,
                      '& fieldset': { border: 'none' },
                    },
                    '& .MuiInputBase-input': {
                      py: 1.2,
                      px: 1.5,
                    },
                    '& .MuiInputBase-input::placeholder': {
                      color: 'rgba(255,255,255,0.35)',
                      opacity: 1,
                    },
                  }}
                />
                <Button
                  variant="contained"
                  disableElevation
                  sx={{
                    bgcolor: ACCENT,
                    color: '#fff',
                    fontFamily: FONT,
                    textTransform: 'none',
                    fontWeight: 600,
                    fontSize: '0.82rem',
                    px: 2,
                    minWidth: 85,
                    borderRadius: 0,
                    flexShrink: 0,
                    '&:hover': { bgcolor: '#3da0a9' },
                  }}
                >
                  Sign Up
                </Button>
              </Box>
            </Grid>

          </Grid>
        </Container>
      </Box>

      {/* Copyright bar */}
      <Box sx={{ bgcolor: FOOTER_BOTTOM, py: 2.2, position: 'relative' }}>
        <Container maxWidth="lg">
          <Typography
            sx={{
              color: 'rgba(255,255,255,0.4)',
              fontSize: '0.82rem',
              textAlign: 'center',
            }}
          >
            © 2024 IGS India. All Rights Reserved. | Designed for IGS India
          </Typography>
        </Container>

        <IconButton
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          sx={{
            position: 'absolute',
            right: { xs: 16, md: 40 },
            top: '50%',
            transform: 'translateY(-50%)',
            bgcolor: ACCENT,
            color: '#fff',
            width: 42,
            height: 42,
            borderRadius: '50%',
            boxShadow: '0 2px 12px rgba(78,177,186,0.5)',
            '&:hover': { bgcolor: '#3da0a9' },
          }}
        >
          <KeyboardArrowUpIcon />
        </IconButton>
      </Box>
    </Box>
  );
}

export default Footer;