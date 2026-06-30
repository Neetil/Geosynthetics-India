import { Box, Container, Typography, Grid, Card, CardContent, Button } from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import DescriptionIcon from '@mui/icons-material/Description';
import Header from '../components/Header';
import Footer from '../components/Footer';

const ACCENT = '#1a9e7a';
const LIGHT_BG = '#f4f6f8';
const DARK_TEXT = '#1e293b';
const FONT = "'Segoe UI', system-ui, sans-serif";

function PageBanner({ title }) {
  return (
    <Box
      sx={{
        position: 'relative',
        py: { xs: 6, md: 8 },
        backgroundImage: 'url(https://picsum.photos/seed/download/1920/400)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <Box sx={{ position: 'absolute', inset: 0, bgcolor: 'rgba(12, 31, 61, 0.85)' }} />
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <Typography variant="h3" sx={{ color: '#fff', fontWeight: 700, fontFamily: FONT, fontSize: { xs: '2rem', md: '2.5rem' } }}>
          {title}
        </Typography>
      </Container>
    </Box>
  );
}

const forms = [
  { title: 'Corporate Membership Form', desc: 'Application form for corporate and organizational membership.', size: '245 KB' },
  { title: 'Individual Membership Form', desc: 'Application form for individual professional membership.', size: '198 KB' },
  { title: 'Student Membership Form', desc: 'Application form for student membership with valid ID proof.', size: '175 KB' },
  { title: 'Life Membership Form', desc: 'Application form for life membership enrollment.', size: '210 KB' },
  { title: 'Nomination Form - Executive Board', desc: 'Form for nominating candidates for executive board positions.', size: '156 KB' },
];

function DownloadForm() {
  return (
    <Box sx={{ fontFamily: FONT }}>
      <Header />
      <PageBanner title="Download Form" />

      <Box sx={{ py: { xs: 5, md: 7 }, bgcolor: '#fff' }}>
        <Container maxWidth="md">
          <Typography sx={{ color: '#475569', lineHeight: 1.8, textAlign: 'center', fontSize: '0.95rem' }}>
            Download membership and nomination forms. Complete the form and submit it along with required documents to the IGS India Secretariat.
          </Typography>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 5, md: 7 }, bgcolor: LIGHT_BG }}>
        <Container maxWidth="md">
          <Grid container spacing={2}>
            {forms.map((form) => (
              <Grid item xs={12} key={form.title}>
                <Card elevation={0} sx={{ border: '1px solid #e2e8f0', borderRadius: 2 }}>
                  <CardContent sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                    <DescriptionIcon sx={{ color: ACCENT, fontSize: 40 }} />
                    <Box sx={{ flex: 1, minWidth: 200 }}>
                      <Typography sx={{ fontWeight: 700, color: DARK_TEXT, fontFamily: FONT }}>
                        {form.title}
                      </Typography>
                      <Typography sx={{ color: '#64748b', fontSize: '0.85rem', mt: 0.5 }}>
                        {form.desc} · PDF · {form.size}
                      </Typography>
                    </Box>
                    <Button
                      variant="contained"
                      startIcon={<DownloadIcon />}
                      sx={{ bgcolor: ACCENT, textTransform: 'none', fontFamily: FONT, '&:hover': { bgcolor: '#158f6e' } }}
                    >
                      Download
                    </Button>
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

export default DownloadForm;
