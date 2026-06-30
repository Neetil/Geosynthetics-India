import { Box, Container, Typography, Grid, Card, CardContent, Avatar } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import Header from '../components/Header';
import Footer from '../components/Footer';
import hero1 from '../assets/hero1.jpg';

const TEAL = '#5499a0';
const TEAL_ACCENT = '#50a3a2';
const TEAL_DARK = '#3b8d8d';
const DARK_TEXT = '#2c3e50';
const FONT = "'Segoe UI', system-ui, sans-serif";
const PINK = '#e91e8c';

const members = [
  {
    name: 'Dr Deepak Saigal',
    role: 'Secretary',
    organization: 'Central Board of Irrigation & Power',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Sandeep Kumar',
    role: 'Director (WR)',
    organization: 'Central Board of Irrigation & Power',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Ms. Minimol Korulla',
    role: 'Vice President (T.M.)',
    organization: 'Maccaferri Environmental Solutions Pvt. Ltd.',
    iconColor: '#e91e8c',
  },

  {
    name: 'Dr. Satyendra Mittal',
    role: 'Professor',
    organization: 'Indian Institute of Technology Roorkee',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Donal Nixon Dsouza',
    role: 'Graduate Geotechnical Engineer',
    organization: 'Ramboll Middle East-Abu Dhabi',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Dr. A. Murali Krishna',
    role: 'Associate Professor',
    organization: 'Indian Institute of Technology Tirupati',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Dr. I.S.N Raju',
    role: 'Former Chief Engineer',
    organization: 'Irrigation and CAD Department',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Ms. Dola Roychowdhury',
    role: 'Founder Director',
    organization: 'Gcube Consulting Engineers LLP',
    iconColor: PINK,
  },
  {
    name: 'Dr. G.L. Sivakumar Babu',
    role: 'Professor',
    organization: 'Indian Institute of Science',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Dr. Anil K R',
    role: 'Director',
    organization: 'National Coir Research & Management Institute',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Dr. Deendayal Rathod',
    role: 'Assistant Professor',
    organization: 'National Institute of Technology (NIT)',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Col. Mahesh Narayan',
    role: 'General Manager (Airports)',
    organization: 'RITES Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Dr. Amarnath Hegde',
    role: 'Assistant Professor',
    organization: 'Indian Institute of Technology',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Premanand Shetti',
    role: 'Vice President Projects',
    organization: 'Bangalore International Airport Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Chemprol Raja Raja Varma',
    role: 'Director',
    organization: 'Aspinwall & Co Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Dr. K. Rajagopal',
    role: 'Professor & P.K. Aravindan Institute Chair',
    organization: 'Indian Institute of Technology Madras',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Dr. Anil Dixit',
    role: 'Managing Director',
    organization: 'Landmark Material Testing and Research Laboratory Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Dr. Vijay Kumar',
    role: 'Assistant Professor',
    organization: 'Motilal Nehru National Institute of Technology Allahabad',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Dr. Ram Prakash Tiwari',
    role: 'Professor',
    organization: 'Motilal Nehru National Institute of Technology Allahabad',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Gaurav Jain',
    role: 'Director',
    organization: 'Megaplast India Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Tatwadarsi Tripathy',
    role: '',
    organization: 'Megaplast India Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. C.V. Rajesh',
    role: 'Marketing Manager',
    organization: 'Megaplast India Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Sanjay Sharma',
    role: 'Director-Operations',
    organization: 'Megaplast India Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Pankajj K Mundhra',
    role: 'Managing Director',
    organization: 'Climax Synthetics Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Pramod K. Mundhra',
    role: 'Director',
    organization: 'Climax Synthetics Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Ajay A. Menon',
    role: 'GM-Marketing',
    organization: 'Climax Synthetics Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Dilip I. Shah',
    role: 'Senior Manager-QC',
    organization: 'Climax Synthetics Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Sony J S D',
    role: 'Deputy Director',
    organization: 'Kerala Highway Research Institute',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Abhijith Ravikumar',
    role: 'Assistant Director',
    organization: 'Kerala Highway Research Institute',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Ms. Lekshmi Subhash',
    role: 'Deputy Director',
    organization: 'Kerala Highway Research Institute',
    iconColor: PINK,
  },
  {
    name: 'Ms. Sangeetha G',
    role: 'Deputy Director',
    organization: 'Kerala Highway Research Institute',
    iconColor: PINK,
  },
  {
    name: 'Dr. Amit Prashant',
    role: 'Dean, R&D and Professor',
    organization: 'Indian Institute of Technology Gandhinagar',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Dr. G.V. Rao',
    role: 'Visiting Professor',
    organization: 'Indian Institute of Technology Gandhinagar',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Dr. Ajanta Sachan',
    role: 'Associate Professor',
    organization: 'Indian Institute of Technology Gandhinagar',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. M Venkataraman',
    role: 'Guest Professor',
    organization: 'Indian Institute of Technology Gandhinagar',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Dhananjay Sahoo',
    role: 'GM (PC Strategy)',
    organization: 'Indian Oil Corporation Limited',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Ms. Varsha Maheshwari',
    role: 'CM (PADC)',
    organization: 'Indian Oil Corporation Limited',
    iconColor: PINK,
  },
  {
    name: 'Mr. Aditya Gupta',
    role: 'Manager (PCM)',
    organization: 'Indian Oil Corporation Limited',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Shashank Srivastav',
    role: 'Manager (PCM)',
    organization: 'Indian Oil Corporation Limited',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Rachit Agrawal',
    role: 'Managing Director',
    organization: 'Suntech Geotextile Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Shashank Agrawal',
    role: 'Director',
    organization: 'Suntech Geotextile Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Amit Jain',
    role: 'Director',
    organization: 'Suntech Geotextile Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Sunil Agrawal',
    role: 'Director',
    organization: 'Suntech Geotextile Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Ms. Sneha Taparia',
    role: 'CEO',
    organization: 'Venus Interlinings Private Limited',
    iconColor: PINK,
  },
  {
    name: 'Mr. Ravi Taparia',
    role: 'Director',
    organization: 'Venus Interlinings Private Limited',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Satish Bheema Rao',
    role: 'Director Export Sales',
    organization: 'Venus Interlinings Private Limited',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Sanjeev Vyas',
    role: 'CMD',
    organization: 'Signet EnerTech Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Manoranjan Parida',
    role: 'Director',
    organization: 'CSIR - Central Road Research Institute',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Ms. Parvathi G. S',
    role: 'Principal Scientist',
    organization: 'CSIR - Central Road Research Institute',
    iconColor: PINK,
  },
  {
    name: 'Dr. Anil Kumar Sinha',
    role: 'Sr. Principal Scientist',
    organization: 'CSIR - Central Road Research Institute',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Ms. Mariya Dayana',
    role: 'Scientist',
    organization: 'CSIR - Central Road Research Institute',
    iconColor: PINK,
  },
  {
    name: 'Mr. Thirumalai Kulkarni',
    role: 'President',
    organization: 'Garware Technical Fibres Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Ranjit Dash',
    role: 'Vice President',
    organization: 'Garware Technical Fibres Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Naval Kishor Ray',
    role: 'Associate Vice President',
    organization: 'Garware Technical Fibres Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Mritunjay Kumar',
    role: 'Assistant General Manager',
    organization: 'Garware Technical Fibres Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Dr. K. Balan',
    role: 'Vice Principal',
    organization: 'Rajadhani Institute of Engineering Technology',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Himanshu A Kotak',
    role: 'Director & Technical Head',
    organization: 'C-Phi Consult Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Ashish D Gharpure',
    role: 'Managing Director',
    organization: 'Genstru Consultants Pvt Ltd',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Dr. B Umashankar',
    role: 'Professor',
    organization: 'Indian Institute of Technology Hyderabad, Civil Engineering',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Dr. Madhavi Latha Gali',
    role: 'Professor',
    organization: 'Indian Institute of Science',
    iconColor: PINK,
  },
  {
    name: 'Dr. Sireesh Sarida',
    role: 'Professor',
    organization: 'Indian Institute of Technology Hyderabad',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Dr. J.T Shahu',
    role: 'Professor',
    organization: 'Indian Institute Of Technology Delhi, Civil Engineering',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Navneet Agarwal',
    role: 'Partner',
    organization: 'Paharimata Packaging Industries',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Ms. Sayanti Banerjee',
    role: 'Research Scholar',
    organization: 'Indian Institute Of Technology Delhi',
    iconColor: PINK,
  },
  {
    name: 'Mr. Samit Holkar',
    role: 'President - Manufacturing',
    organization: 'Deevin Seismic Systems Pvt Ltd',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Shikhar Rastogi',
    role: 'Managing Director',
    organization: 'Cryscon Infra Pvt. Ltd',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Salman Ayyub Mulani',
    role: 'Associate Consultant',
    organization: 'Gcube Consulting Engineers LLP',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Vikas Rastogi',
    role: 'COO - Building & Construction Vertical',
    organization: 'Marvel Vinyls Limited',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Dr. Amit Srivastava',
    role: 'Professor',
    organization: 'Graphic Era University',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Satish Naik',
    role: 'Director',
    organization: 'Best Geotechnics Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Abu Shahma Azmi',
    role: 'Director',
    organization: 'A&T Engineering Pvt Ltd',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Ms. Tazeem Aijaz',
    role: 'Director',
    organization: 'A&T Engineering Pvt Ltd',
    iconColor: PINK,
  },
  {
    name: 'Mr. Yatin Dabas',
    role: 'AGM - Sales',
    organization: 'A&T Engineering Pvt Ltd',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Narendra Dalmia',
    role: 'CEO',
    organization: 'Strata Geosystems (India) Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Gautam Dalmia',
    role: 'CDO - Business Development & Marketing',
    organization: 'Strata Geosystems (India) Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Shahrokh Bagli',
    role: 'Technical Advisor',
    organization: 'Strata Geosystems (India) Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Achal Soni',
    role: 'VP - Sales',
    organization: 'Strata Geosystems (India) Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Mangesh Shinde',
    role: 'Territory Director (East Asia & India)',
    organization: 'Tensar Geosynthetics India Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Kalpesh Jain',
    role: 'National Sales Manager',
    organization: 'Tensar Geosynthetics India Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Ms. Sneha Vijay Bhosale',
    role: 'Design Manager',
    organization: 'Tensar Geosynthetics India Pvt. Ltd.',
    iconColor: PINK,
  },
  {
    name: 'Mr. Manish Kumar',
    role: 'Asst. Sales Manager – North Sales',
    organization: 'Tensar Geosynthetics India Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Atanu Adhikari',
    role: 'Chief Development Officer',
    organization: 'Reinforced Earth India Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Bankey Bihari Goenka',
    role: 'Managing Director',
    organization: 'Pashupati Polytex Pvt Ltd',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Ms. Aruna Nair',
    role: 'FA to MD',
    organization: 'Pashupati Polytex Pvt Ltd',
    iconColor: PINK,
  },
  {
    name: 'Mr. Vikramjiet Roy',
    role: 'Region Head (India, SE Asia & Pacific)',
    organization: 'Maccaferri Environmental Solutions Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Ratnakar R. Mahajan',
    role: 'Region Technical Head',
    organization: 'Maccaferri Environmental Solutions Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Rudra Budhbhatti',
    role: 'Technical Head',
    organization: 'Maccaferri Environmental Solutions Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Saurya Dash',
    role: 'Business Unit Head',
    organization: 'Maccaferri Environmental Solutions Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Dr. Jimmy Thomas',
    role: 'Geotechnical Consultant',
    organization: '—',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Vetcha Ravikanth',
    role: 'Assistant Vice President',
    organization: 'Reliance Industries Limited',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Somu Rukminikumar',
    role: 'Technical Director',
    organization: 'Anika Constructions Pvt. Ltd',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Anshul Lalit Purohit',
    role: 'Director',
    organization: 'Centurion Polypast Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Varishensgar Shah',
    role: 'Director',
    organization: 'Centurion Polypast Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Rajeeva Upadhyay',
    role: 'Director (Technical)',
    organization: 'Centurion Polypast Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Harshil Patel',
    role: 'Production Manager',
    organization: 'Centurion Polypast Pvt. Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Anant Kanoi',
    role: 'Managing Director',
    organization: 'Techfab (India) Industries Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Manish Barot',
    role: 'Head – Technical Sales & BD',
    organization: 'Techfab (India) Industries Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Saurabh Dhananjay Vyas',
    role: 'Head – Technical Services',
    organization: 'Techfab (India) Industries Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Mr. Puneet Singh',
    role: 'GM - Exports',
    organization: 'Techfab (India) Industries Ltd.',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Dr. Ramu Baadiga',
    role: 'Assistant Professor',
    organization: 'Indian Institute of Technology Indore',
    iconColor: TEAL_DARK,
  },
  {
    name: 'Ms. Shabana Khan',
    role: 'AVP Technical',
    organization: 'Strata Geosystems (India) Pvt. Ltd.',
    iconColor: PINK,
  },
  {
    name: 'Mr. Amit Agarwal',
    role: 'Chairman & Managing Director',
    organization: 'CTM Technical Textiles Ltd.',
    iconColor: TEAL_DARK,
  },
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
          Our Esteemed Members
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
          Meet the distinguished professionals and institutions that form our growing community
        </Typography>
      </Container>
    </Box>
  );
}

function MemberCard({ name, role, organization, iconColor }) {
  return (
    <Card
      elevation={0}
      sx={{
        height: '100%',
        bgcolor: '#fff',
        border: '1px solid #e8ecef',
        borderRadius: 2,
        boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
        },
      }}
    >
      <CardContent sx={{ p: { xs: 3, md: 3.5 }, textAlign: 'center' }}>
        <Avatar
          sx={{
            width: 72,
            height: 72,
            bgcolor: iconColor,
            mx: 'auto',
            mb: 2,
          }}
        >
          <PersonIcon sx={{ fontSize: 36, color: '#fff' }} />
        </Avatar>
        <Typography
          sx={{
            fontWeight: 700,
            color: DARK_TEXT,
            fontFamily: FONT,
            fontSize: '1.05rem',
            mb: 0.5,
          }}
        >
          {name}
        </Typography>
        <Box sx={{ width: 40, height: 2, bgcolor: TEAL_ACCENT, mx: 'auto', mb: 1.5 }} />
        <Typography sx={{ color: TEAL_DARK, fontWeight: 600, fontSize: '0.9rem', mb: 0.5 }}>
          {role}
        </Typography>
        <Typography sx={{ color: '#777', fontSize: '0.85rem', lineHeight: 1.5 }}>{organization}</Typography>
      </CardContent>
    </Card>
  );
}

function ExistingMembers() {
  return (
    <Box sx={{ fontFamily: FONT }}>
      <Header />

      <PageBanner title="Existing Members" />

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
              Existing Members
            </Typography>
            <Box sx={{ width: 50, height: 3, bgcolor: TEAL_ACCENT, mx: 'auto', mb: 2 }} />
            <Typography sx={{ color: '#777', fontSize: '0.95rem', maxWidth: 620, mx: 'auto' }}>
              Our community of professionals and institutions dedicated to advancing geosynthetics engineering.
            </Typography>
          </Box>

          <Box
            sx={{
              borderRadius: 2,
              overflow: 'hidden',
              boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
            }}
          >
            <Box
              sx={{
                bgcolor: TEAL_DARK,
                py: 2,
                textAlign: 'center',
              }}
            >
              <Typography sx={{ color: '#fff', fontWeight: 700, fontFamily: FONT, fontSize: '1.1rem' }}>
                Members List
              </Typography>
            </Box>

            <Box sx={{ bgcolor: '#f8fafb', p: { xs: 3, md: 4 } }}>
              <Grid container spacing={3}>
                {members.map((member) => (
                  <Grid size={{ xs: 12, sm: 6, md: 4 }} key={member.name}>
                    <MemberCard {...member} />
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Box>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}

export default ExistingMembers;
