import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
} from '@mui/material';
import GroupsIcon from '@mui/icons-material/Groups';
import PersonIcon from '@mui/icons-material/Person';
import SupervisorAccountIcon from '@mui/icons-material/SupervisorAccount';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Header from '../components/Header';
import Footer from '../components/Footer';
import hero1 from '../assets/hero1.jpg';

const TEAL = '#5499a0';
const TEAL_ACCENT = '#50a3a2';
const SECTION_BG = '#f4f7f9';
const DARK_TEXT = '#2c3e50';
const FONT = "'Segoe UI', system-ui, sans-serif";

function SectionHeading({ title, subtitle }) {
  return (
    <Box sx={{ textAlign: 'center', mb: 5 }}>
      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,
          color: DARK_TEXT,
          fontFamily: FONT,
          fontSize: { xs: '1.75rem', md: '2.1rem' },
          mb: 1.5,
        }}
      >
        {title}
      </Typography>
      <Box sx={{ width: 50, height: 2, bgcolor: TEAL_ACCENT, mx: 'auto', mb: subtitle ? 2 : 0 }} />
      {subtitle && (
        <Typography
          sx={{
            color: '#888',
            fontFamily: FONT,
            fontSize: { xs: '0.9rem', md: '0.95rem' },
            maxWidth: 560,
            mx: 'auto',
            lineHeight: 1.7,
          }}
        >
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}

function SubHeading({ children }) {
  return (
    <Typography
      sx={{
        fontWeight: 500,
        color: TEAL,
        fontFamily: FONT,
        fontSize: { xs: '1.5rem', md: '1.7rem' },
        mb: 1.5,
        mt: { xs: 3, md: 4 },
      }}
    >
      {children}
    </Typography>
  );
}

const awardWinners = [
  'Dr. J.P. Sampath Kumar, National Institute of Fashion Technology, Hyderabad',
  'Dr. K. Ramu, JNTU College of Engineering, Kakinada',
  'Mrs. S. Jayalekshmi, National Institute of Technology, Tiruchirappalli',
  'Dr. Mahuya Ghosh, IIT Delhi',
  'Dr. S. Rajesh, Department of Civil Engineering, IIT Kanpur',
  'Mr. Suresh Kumar S., Department of Textile Technology, Dr. B.R. Ambedkar National Institute of Technology Jalandhar',
];

const leadership = [
  {
    icon: <PersonIcon sx={{ fontSize: 40, color: TEAL }} />,
    title: 'President',
    text: "Elected by the General Body, the President provides strategic direction and leadership for IGS India's initiatives and activities.",
  },
  {
    icon: <SupervisorAccountIcon sx={{ fontSize: 40, color: TEAL }} />,
    title: 'Vice Presidents',
    text: 'Two Vice Presidents support the President in strategic planning and oversee various committees and initiatives.',
  },
  {
    icon: <GroupsIcon sx={{ fontSize: 40, color: TEAL }} />,
    title: 'Executive Members',
    text: "16 dedicated members contribute their expertise to advance the society's mission and represent various geosynthetics sectors.",
  },
];

function AboutUs() {
  return (
    <Box sx={{ fontFamily: FONT }}>
      <Header />

      {/* Page Hero */}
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
        <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1, textAlign: 'center', py: 6 }}>
          <Typography
            variant="h3"
            sx={{
              color: '#fff',
              fontWeight: 700,
              fontFamily: FONT,
              fontSize: { xs: '2rem', md: '2.75rem' },
              mb: 2,
            }}
          >
            About IGS India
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
            Learn about our history, mission, and the dedicated team driving geosynthetics advancement in India
          </Typography>
        </Container>
      </Box>

      {/* Our Story */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: '#fff' }}>
        <Container maxWidth="xl">
          <SectionHeading
            title="Our Story"
            subtitle="Discover the journey of IGS India and our commitment to advancing geosynthetics engineering"
          />

          <Box sx={{ maxWidth: 1200, mx: 'auto', }}>
            <Typography sx={{ color: '#555', lineHeight: 1.9, mb: 2.5, fontSize: '1.1rem', textAlign: 'left' }}>
              In the year 1985, Central Board of Irrigation and Power (CBIP) identified geosynthetics as an important area relevant to India&apos;s infrastructure development needs. After approval from the IGS Council in October 1988, the Indian Chapter was registered under the Societies Registration Act 1860 in June 1992 as the Committee for International Geotextile Society (India), with its Secretariat at CBIP.
            </Typography>
            <Typography sx={{ color: '#555', lineHeight: 1.9, mb: 2.5, fontSize: '1.1rem', textAlign: 'left' }}>
              The Chapter has since been renamed as International Geosynthetics Society (India), following the parent body&apos;s name change from International Geotextiles Society to International Geosynthetics Society.
            </Typography>

            <SubHeading>Executive Board of Indian Chapter of IGS</SubHeading>
            <Typography sx={{ color: '#555', lineHeight: 1.9, fontSize: '1.1rem', textAlign: 'left' }}>
              The Executive Board of the IGS (India) consists of President, elected by the General Body, two Vice-Presidents and 16 members. The Secretary and Director (WR) of the CBIP are the Ex-Officio Member Secretary and Treasurer, respectively, of the Society.
            </Typography>

            <SubHeading>IGS Student Award Winners from India</SubHeading>
            <Typography sx={{ color: '#555', lineHeight: 1.9, mb: 2, fontSize: '1.1rem', textAlign: 'left' }}>
              The following from India have been honoured with IGS Student Paper Award:
            </Typography>

            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
              {awardWinners.map((winner) => (
                <Box
                  component="li"
                  key={winner}
                  sx={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 1,
                    mb: 1.5,
                    
                  }}
                >
                  <Box
                    sx={{
                      width: 7,
                      height: 7,
                      borderRadius: '50%',
                      bgcolor: '#aaa',
                      mt: 0.85,
                      flexShrink: 0,
                    }}
                  />
                  <ChevronRightIcon sx={{ fontSize: 16, color: TEAL_ACCENT, mt: 0.35, flexShrink: 0 }} />
                  <Typography sx={{ color: '#555', fontSize: '1.1rem', lineHeight: 1.75, textAlign: 'left' }}>
                    {winner}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Our Leadership */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: SECTION_BG }}>
        <Container maxWidth="lg">
          <SectionHeading
            title="Our Leadership"
            subtitle="Meet the dedicated professionals guiding IGS India"
          />

          <Grid container spacing={3}>
            {leadership.map((item) => (
              <Grid size={{ xs: 12, md: 4 }} key={item.title}>
                <Card
                  elevation={0}
                  sx={{
                    height: '100%',
                    bgcolor: '#fff',
                    borderRadius: 3,
                    boxShadow: '0 2px 20px rgba(0,0,0,0.06)',
                    textAlign: 'center',
                    transition: 'all 0.3s',
                    '&:hover': {
                      boxShadow: '0 8px 30px rgba(0,0,0,0.1)',
                      transform: 'translateY(-4px)',
                    },
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Box
                      sx={{
                        width: 80,
                        height: 80,
                        borderRadius: '50%',
                        bgcolor: 'rgba(84,153,160,0.15)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mx: 'auto',
                        mb: 2.5,
                      }}
                    >
                      {item.icon}
                    </Box>
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: 700, color: DARK_TEXT, mb: 1.5, fontFamily: FONT }}
                    >
                      {item.title}
                    </Typography>
                    <Typography sx={{ color: '#777', lineHeight: 1.8, fontSize: '0.92rem' }}>
                      {item.text}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}

export default AboutUs;
