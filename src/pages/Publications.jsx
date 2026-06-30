import {
  Box,
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
} from '@mui/material';
import Header from '../components/Header';
import Footer from '../components/Footer';
import hero1 from '../assets/hero1.jpg';

const TEAL = '#5499a0';
const TEAL_ACCENT = '#50a3a2';
const TEAL_DARK = '#3b8d8d';
const SECTION_BG = '#f4f7f9';
const DARK_TEXT = '#2c3e50';
const FONT = "'Segoe UI', system-ui, sans-serif";

const additionalPublications = [
  'Workshop on Geomembranes and Geofabrics (1985)',
'International Workshop on Geotextile (1989)',
'Use of Geosynthetics – Indian Experiences and Potential – A State of Art Report (1989)',
'Use of Geotextile in Water Resources Projects - Case Studies (1992)',
'Role of Geosynthetics in Water Resources Projects (1993)',
'Monograph on Particulate Approach to Analysis of Stone Columns with & without Geosynthetics Encasing (1993)',
'2nd International Workshop on Geotextiles (1994)',
'Directory of Geotextiles in India (1994)',
'An Introduction to Geotextiles and Related Products in Civil Engineering Applications (1994)',
'Proceedings of Workshops on Engineering with Geosynthetics (1995)',
'Ground Improvement with Geosynthetics (1995)',
'Geosynthetics in Dam Engineering (1995)',
'Erosion Control with Geosynthetics (1995)',
'Proceedings of International Seminar & Techno Meet on "Environmental Geotechnology and Geosynthetics" (1996)',
'Proceedings of First Asian Regional Conference "Geosynthetics Asia\'1997"',
'Directory of Geosynthetics in India (1997)',
'Bibliography – The Indian Contribution to Geosynthetics (1997)',
'Waste Containment with Geosynthetics (1998)',
'Geosynthetic Applications in Civil Engineering- A Short Course (1999)',
'Case Histories of Geosynthetics in Infrastructure Projects (2003)',
'Geosynthetics – Recent Developments (Commemorative Volume) (2006)',
'Geosynthetics in India – Present and Future (2006)',
'Applications of Geosynthetics – Present and Future (2007)',
'Directory of Geosynthetics in India (2008)',
'Geosynthetics India\'08',
'Geosynthetics India\' 2011',
'Geosynthetic Reinforced Soil Structures - Design & Construction (2012)',
'Applications of Geosynthetics in Infrastructure Projects (2013)',
'Applications of Geosynthetics in Railway Track Structures (2013)',
'Silver Jubilee Celebration (2013)',
'Directory of Geosynthetics in India (2013)',
'Applications of Geosynthetics in Infrastructure Projects (2014)',
'Geosynthetics India 2014',
'Three Decades of Geosynthetics in India – A Commemorative Volume (2015)',
'History of Geosynthetics in India - Case Studies (2016)',
'Proceedings of 6th Asian Regional Conference on Geosynthetics (2016)',
'Coir Geotextiles (Coir Bhoovastra) for Sustainable Infrastructure (2016)',
'Proceedings of the Seminar on Geosynthetics Applications for Erosion Control and Coastal Protection (2018)',
'Geosynthetics Testing-A Laboratory Manual (2019)',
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
          Publications
        </Typography>
        <Typography
          sx={{
            color: 'rgba(255,255,255,0.9)',
            fontFamily: FONT,
            fontSize: { xs: '0.95rem', md: '1.05rem' },
            lineHeight: 1.8,
            maxWidth: 680,
            mx: 'auto',
            mt: 1.5,
          }}
        >
          Explore our extensive collection of research publications, proceedings, and technical resources in geosynthetics engineering
        </Typography>
      </Container>
    </Box>
  );
}

function SectionHeading({ title, subtitle, align = 'center' }) {
  return (
    <Box sx={{ textAlign: align, mb: 4 }}>
      <Typography
        sx={{
          fontWeight: 700,
          color: DARK_TEXT,
          fontFamily: FONT,
          fontSize: { xs: '1.4rem', md: '1.75rem' },
          mb: 1,
        }}
      >
        {title}
      </Typography>
      <Box
        sx={{
          width: 50,
          height: 3,
          bgcolor: TEAL_ACCENT,
          mx: align === 'center' ? 'auto' : 0,
          mb: subtitle ? 2 : 0,
        }}
      />
      {subtitle && (
        <Typography sx={{ color: '#777', fontSize: '0.95rem', maxWidth: align === 'center' ? 620 : 'none', mx: align === 'center' ? 'auto' : 0 }}>
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}

function Publications() {
  return (
    <Box sx={{ fontFamily: FONT }}>
      <Header />
      <PageBanner />

      <Box sx={{ py: { xs: 5, md: 7 }, bgcolor: '#fff' }}>
        <Container maxWidth="lg">
          <SectionHeading
            title="Our Publications"
            subtitle="Access our comprehensive collection of research publications and proceedings"
          />

          <Typography
            sx={{
              fontWeight: 700,
              color: DARK_TEXT,
              fontFamily: FONT,
              fontSize: '1.1rem',
              mb: 1,
            }}
          >
            Publications/Proceedings on Geosynthetics [Flip Books]
          </Typography>
          <Box sx={{ width: 45, height: 3, bgcolor: TEAL_ACCENT, mb: 3 }} />

          <TableContainer
            sx={{
              borderRadius: 2,
              overflow: 'hidden',
              boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
              border: '1px solid #e8ecef',
              mb: 5,
            }}
          >
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: TEAL_DARK }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700, fontFamily: FONT, width: 80 }}>S.No</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700, fontFamily: FONT }}>Publication</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700, fontFamily: FONT, width: 160 }} align="left">
                    Link
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow sx={{ bgcolor: '#fff' }}>
                  <TableCell sx={{ fontFamily: FONT, color: DARK_TEXT }}>01</TableCell>
                  <TableCell sx={{ fontFamily: FONT, color: DARK_TEXT, fontWeight: 600 }}>
                    Geosynthetics in India: Case Histories : IGS India Pub. No: 354
                  </TableCell>
                  <TableCell align="center">
                    <Button
                      component="a"
                      href="https://heyzine.com/flip-book/46e0fb1670.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="contained"
                      size="small"
                      sx={{
                        bgcolor: TEAL_DARK,
                        textTransform: 'none',
                        fontFamily: FONT,
                        fontWeight: 600,
                        borderRadius: 2,
                        px: 2,
                        boxShadow: 'none',
                        '&:hover': { bgcolor: TEAL, boxShadow: 'none' },
                      }}
                    >
                      View Flip Book
                    </Button>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <Box
            sx={{
              bgcolor: SECTION_BG,
              border: '1px solid #e8ecef',
              borderRadius: 2,
              p: { xs: 3, md: 4 },
              boxShadow: '0 4px 16px rgba(0,0,0,0.05)',
            }}
          >
            <Typography
              sx={{
                fontWeight: 700,
                color: DARK_TEXT,
                fontFamily: FONT,
                fontSize: '1.05rem',
                mb: 1,
                lineHeight: 1.6,
              }}
            >
              In addition to the proceedings of the events on Geosynthetics, following publications have been brought out
              since 1985:
            </Typography>
            <Box sx={{ width: 45, height: 3, bgcolor: TEAL_ACCENT, mb: 3 }} />

            {additionalPublications.map((item) => (
              <Box key={item} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, mb: 1.5 }}>
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    bgcolor: TEAL_ACCENT,
                    flexShrink: 0,
                    mt: 0.8,
                  }}
                />
                <Typography sx={{ color: '#555', lineHeight: 1.75, fontSize: '0.95rem' }}>{item}</Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}

export default Publications;
