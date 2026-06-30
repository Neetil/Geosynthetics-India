import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
} from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import BusinessIcon from '@mui/icons-material/Business';
import PersonIcon from '@mui/icons-material/Person';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import hero1 from '../assets/hero1.jpg';

const TEAL = '#5499a0';
const TEAL_ACCENT = '#50a3a2';
const TEAL_DARK = '#3b8d8d';
const SECTION_BG = '#f4f7f9';
const DARK_TEXT = '#2c3e50';
const BODY_TEXT = '#555';
const FONT = "'Segoe UI', system-ui, sans-serif";

const institutionalBenefits = [
  '4 representatives to be made individual members of Indian Chapter and IGS, free from payment of individual membership fee.',
  'One copy each of the publications brought by the Indian Chapter during the period of membership.',
  'Discount in registration fee to each of the representatives in events organised by the Indian Chapter.',
  'Right of using the Indian Chapter logo at exhibitions and in promotional literature.',
  'Priority (by seniority) at all exhibits organised by Indian Chapter.',
  'Possibility of joining specific international committees.',
  'Promotion of activities through Indian Journal of Geosynthetics and Ground Improvement.',
];

const individualBenefits = [
  'IGS NEWS, published three times a year, and Indian Journal of Geosynthetics and Ground Improvement.',
  'Information on current test methods and standards.',
  'Preferential treatment at conferences organised by IGS (India) and IGS.',
  'Possibility of being granted an IGS award.',
  'Discount rates for documents published by IGS and IGS (India).',
  'Discount rates at all international, regional or national conferences.',
  'Discount rates for subscription of journals "Geotextiles and Geomembranes" and "Geosynthetics International".',
];

const subscriptions = [
  { type: 'Individual Members', duration: '01 Calendar year', fee: 'Rs. 3,000.00' },
  { type: 'Individual Members', duration: '05 Calendar years', fee: 'Rs. 14,000.00' },
  { type: 'Individual Members', duration: '10 Calendar years', fee: 'Rs. 26,000.00' },
  { type: 'Institutional Membership', duration: '01 Calendar year', fee: 'Rs. 25,000.00' },
  { type: 'Institutional Membership', duration: '02 Calendar years', fee: 'Rs. 45,000.00' },
  { type: 'Institutional Membership', duration: '03 Calendar years', fee: 'Rs. 60,000.00' },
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
          Membership Benefits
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
          Join our community and access exclusive benefits, resources, and networking opportunities
        </Typography>
      </Container>
    </Box>
  );
}

function BenefitItem({ text }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, mb: 2 }}>
      <Box
        sx={{
          width: 22,
          height: 22,
          borderRadius: '50%',
          bgcolor: TEAL_ACCENT,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          mt: 0.3,
        }}
      >
        <CheckIcon sx={{ fontSize: 14, color: '#fff' }} />
      </Box>
      <Typography sx={{ color: BODY_TEXT, lineHeight: 1.75, fontSize: '0.95rem' }}>{text}</Typography>
    </Box>
  );
}

function BenefitsCard({ icon, title, items }) {
  return (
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
        <Box
          sx={{
            width: 56,
            height: 56,
            borderRadius: '50%',
            bgcolor: TEAL_DARK,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mb: 2,
          }}
        >
          {icon}
        </Box>
        <Typography
          sx={{
            fontWeight: 700,
            color: TEAL_DARK,
            fontFamily: FONT,
            fontSize: '1.25rem',
            mb: 2.5,
          }}
        >
          {title}
        </Typography>
        {items.map((item) => (
          <BenefitItem key={item} text={item} />
        ))}
      </CardContent>
    </Card>
  );
}

function BenefitsFee() {
  return (
    <Box sx={{ fontFamily: FONT }}>
      <Header />
      <PageBanner title="Membership Benefits" />
      

      <Box sx={{ py: { xs: 5, md: 7 }, bgcolor: '#fff', pt: { xs: 14, md: 16 } }}>
        <Container maxWidth="lg">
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
              Membership Benefits
            </Typography>
            <Box sx={{ width: 50, height: 3, bgcolor: TEAL_ACCENT, mx: 'auto', mb: 2 }} />
            <Typography sx={{ color: '#777', fontSize: '0.95rem', maxWidth: 560, mx: 'auto' }}>
              Explore the exclusive benefits available to our institutional and individual members
            </Typography>
          </Box>

          <Grid container spacing={3} sx={{ mb: 6 }}>
            <Grid size={{ xs: 12, md: 6 }}>
              <BenefitsCard
                icon={<BusinessIcon sx={{ fontSize: 28, color: '#fff' }} />}
                title="Institutional Members"
                items={institutionalBenefits}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <BenefitsCard
                icon={<PersonIcon sx={{ fontSize: 28, color: '#fff' }} />}
                title="Individual Members"
                items={individualBenefits}
              />
            </Grid>
          </Grid>

          <Box
            sx={{
              bgcolor: SECTION_BG,
              border: '1px solid #e8ecef',
              borderRadius: 2,
              p: { xs: 3, md: 4 },
              boxShadow: '0 4px 16px rgba(0,0,0,0.05)',
            }}
          >
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Typography
                sx={{
                  fontWeight: 700,
                  color: DARK_TEXT,
                  fontFamily: FONT,
                  fontSize: { xs: '1.3rem', md: '1.5rem' },
                  mb: 1,
                }}
              >
                Membership Categories and Subscriptions
              </Typography>
              <Box sx={{ width: 50, height: 3, bgcolor: TEAL_ACCENT, mx: 'auto' }} />
            </Box>

            <TableContainer sx={{ borderRadius: 1, overflow: 'hidden', mb: 4 }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: TEAL_DARK }}>
                    <TableCell sx={{ color: '#fff', fontWeight: 700, fontFamily: FONT, py: 1.5 }}>
                      Membership Type
                    </TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700, fontFamily: FONT, py: 1.5 }}>
                      Duration
                    </TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700, fontFamily: FONT, py: 1.5 }}>
                      Fee
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {subscriptions.map((row) => (
                    <TableRow
                      key={`${row.type}-${row.duration}`}
                      sx={{ bgcolor: '#fff', '&:not(:last-child) td': { borderBottom: '1px solid #e8ecef' } }}
                    >
                      <TableCell sx={{ fontFamily: FONT, color: DARK_TEXT, py: 1.75 }}>{row.type}</TableCell>
                      <TableCell sx={{ fontFamily: FONT, color: BODY_TEXT, py: 1.75 }}>{row.duration}</TableCell>
                      <TableCell sx={{ fontFamily: FONT, color: DARK_TEXT, fontWeight: 600, py: 1.75 }}>
                        {row.fee}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            <Box sx={{ textAlign: 'center' }}>
              <Button
                component={Link}
                to="https://membership.geosyntheticsindia.org/"
                target="_blank"
                variant="contained"
                sx={{
                  bgcolor: TEAL,
                  textTransform: 'none',
                  fontFamily: FONT,
                  fontWeight: 600,
                  fontSize: '1rem',
                  px: 4,
                  py: 1.2,
                  borderRadius: 1,
                  boxShadow: 'none',
                  '&:hover': { bgcolor: TEAL_DARK, boxShadow: 'none' },
                }}
              >
                Join Us Now
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}

export default BenefitsFee;
