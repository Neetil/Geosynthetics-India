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
import journalhero from '../assets/journals/Journal.png'
import journal2023 from '../assets/journals/journal2023.jpg'
import journal2024 from '../assets/journals/journal2024.jpg'

const TEAL = '#5499a0';
const TEAL_ACCENT = '#50a3a2';
const TEAL_DARK = '#3b8d8d';
const DARK_TEXT = '#2c3e50';
const FONT = "'Segoe UI', system-ui, sans-serif";

const journals = [
  { id: 1, name: 'IGS January 2024',image: journal2024, link: 'https://geosyntheticsindia.org/Event/IGS%20January%202024.pdf' },
  { id: 2, name: 'IGS July 2023',image: journal2023, link: 'https://geosyntheticsindia.org/Event/IGS%20July%202023%20New.pdf' },
  { id: 3, name: 'IGS Jan. 2023',image: journal2023, link: 'https://geosyntheticsindia.org/Event/Journals/IGS%20January%202023.pdf' },
  { id: 4, name: 'IGS July 2022',image: journal2023, link: 'https://geosyntheticsindia.org/Event/Journals/IGS%20July%202022.pdf' },
  { id: 5, name: 'IGS Jan. 2022',image: journal2023, link: 'https://geosyntheticsindia.org/Event/Journals/IGS%20Jan%202022.pdf' },
  { id: 6, name: 'IGS July 2021',image: journal2023, link: 'https://geosyntheticsindia.org/Event/Journals/IGS%20July%202021.pdf' },
  { id: 7, name: 'IGS Jan. 2021',image: journal2023, link: 'https://geosyntheticsindia.org/Event/Journals/IJGGI%20January%202021.pdf' },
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
        backgroundImage: `url(${journalhero})`,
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
          Journals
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
          Access our comprehensive collection of research journals and publications in geosynthetics engineering
        </Typography>
      </Container>
    </Box>
  );
}

function Journals() {
  return (
    <Box sx={{ fontFamily: FONT }}>
      <Header />
      <PageBanner />

      <Box sx={{ py: { xs: 5, md: 7 }, bgcolor: '#fff' }}>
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
              Our Journals
            </Typography>
            <Box sx={{ width: 50, height: 3, bgcolor: TEAL_ACCENT, mx: 'auto', mb: 2 }} />
            <Typography sx={{ color: '#777', fontSize: '0.95rem' }}>
              Browse and download our latest research publications
            </Typography>
          </Box>

          <TableContainer
            sx={{
              '& th, & td': {
                border: '1px solid #b0bec5',
              },
              borderRadius: 2,
              overflow: 'hidden',
              boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
              border: '2px solid #b0bec5',
            }}
          >
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: TEAL_DARK }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700, fontFamily: FONT, width: 70 }}>S.No</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700, fontFamily: FONT, width: 400 }}>Journal Image</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700, fontFamily: FONT }}>Journal Name</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700, fontFamily: FONT, width: 180 }} align="center">
                    Action
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {journals.map((journal) => (
                  <TableRow
                    key={journal.id}
                    sx={{
                      bgcolor: '#fff',
                      '&:not(:last-child) td': { borderBottom: '1px solid #cfd8dc' },
                    }}
                  >
                    <TableCell sx={{ fontFamily: FONT, color: DARK_TEXT, verticalAlign: 'middle' }}>
                      {journal.id}
                    </TableCell>
                    <TableCell sx={{ verticalAlign: 'middle' }}>
                      <Box
                        component="img"
                        src={journal.image}
                        alt={journal.name}
                        sx={{
                          width: 180,
                          height: 240,
                          objectFit: 'cover',
                          borderRadius: 1,
                          border: '2px solid #5499a0',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ verticalAlign: 'middle' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box sx={{ width: 4, height: 28, bgcolor: TEAL_ACCENT, borderRadius: 1, flexShrink: 0 }} />
                        <Typography sx={{ fontFamily: FONT, color: DARK_TEXT, fontWeight: 600, fontSize: '0.95rem' }}>
                          {journal.name}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell align="center" sx={{ verticalAlign: 'middle' }}>
                      <Button
                        component="a"
                        href={journal.link}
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
                          whiteSpace: 'nowrap',
                          boxShadow: 'none',
                          '&:hover': { bgcolor: TEAL, boxShadow: 'none' },
                        }}
                      >
                        Click here to view
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}

export default Journals;
