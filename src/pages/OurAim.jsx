import { Box, Container, Typography, Card, CardContent } from '@mui/material';
import GpsFixedIcon from '@mui/icons-material/GpsFixed';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import Header from '../components/Header';
import Footer from '../components/Footer';
import hero1 from '../assets/hero1.jpg';

const TEAL = '#5499a0';
const CARD_BG = '#f4f7f9';
const DARK_TEXT = '#333333';
const FONT = "'Segoe UI', system-ui, sans-serif";

const programs = [
  'Workshop on Geomembrane and Geofabrics, September 1985, New Delhi.',
  'Workshop on Reinforced Soil, August 1986.',
  'International Workshops on Geotextiles, November 1989, Bangalore.',
  'National Workshop on Role of Geosynthetics in Water Resources Projects, January 1992, New Delhi.',
  'Workshop on Geotextile Application in Civil Engineering, January 1993, Chandigarh.',
  'International Short Course on Soil Reinforcement, March 1993, New Delhi.',
  'Short Course on Recent Developments in Design of Embankments on Soft Soils, Nov./Dec. 1993, New Delhi.',
  '2nd International Workshop on Geotextiles, January 1994, New Delhi.',
  'Short Course on Recent Developments in the Design of Embankments on Soft Soils, January 1994, Kolkata.',
  'Workshop on Role of Geosynthetics in Hill Area Development, November 1994, Guwahati.',
  'Workshop on Engineering with Geosynthetics, December 1994, Hyderabad.',
  'Short Course on Recent Developments in the Design of Embankments on Soft Soils, May 1995, New Delhi.',
  'Seminar on Geosynthetic Materials and their Application, August 1995, New Delhi.',
  'Short Course on Recent Developments in the Design of Embankments on Soft Soils, October 1995, New Delhi.',
  'Short Course on Ground Improvement with Geosynthetics, October 1995, New Delhi.',
  'Workshop on Environmental Geotechnology, December 1995, New Delhi.',
  'Workshop on Role of Geosynthetics in Hill Area Development, February 1996, Gangtok.',
  'Workshop on Engineering with Geosynthetics, March 1996, Visakhapatnam.',
  'Workshop on Ground Improvement with Geosynthetics, March 1996, Kakinada.',
  'Workshop on Engineering with Geosynthetics, May 1996, Chandigarh.',
  'International Seminar & Technomeet on Environmental Geotechnology with Geosynthetics, July 1996, New Delhi.',
  'Seminar on Fields of Application of Gabion Structures, September 1997, New Delhi.',
  'First Asian Regional Conference Geosynthetics Asia 1997, November 1997, Bangalore.',
  'Short Course on Waste Containment with Geosynthetics, February 1998, New Delhi.',
  'Symposium on Rehabilitation of Dams, November 1998, New Delhi.',
  'Training Course on Geosynthetics and their Civil Engineering Applications, September 1999, Mumbai.',
  'Seminar on Coir Geotextiles - Environmental Perspectives, November 2000, New Delhi.',
  'Second National Seminar on Coir Geotextiles - Environmental Perspectives, April 2001, Guwahati, Assam.',
  'National Seminar on Application of Jute Geotextiles in Civil Engineering, May 2001, New Delhi.',
  'International Course on Geosynthetics in Civil Engineering, September 2001, Kathmandu, Nepal.',
  'Workshop on Applications of Geosynthetics in Infrastructure Projects, November 2003, New Delhi.',
  'Geosynthetics India 2004 – Geotechnical Engineering Practice with Geosynthetics, October 2004, New Delhi.',
  'Introductory Course on Geosynthetics, November 2006, New Delhi.',
  'International Seminar on Geosynthetics in India – Present and Future, November 2006, New Delhi.',
  'Workshop on Retaining Structures with Geosynthetics, December 2006, Chennai.',
  'Special Session on Applications of Geosynthetics during 6th International R&D Conference, February 2007, Lucknow (U.P.).',
  'Workshop on Applications of Geosynthetics – Present and Future, September 2007, Ahmedabad (Gujarat).',
  'International Seminar Geosynthetics India 08 and Introductory Course on Geosynthetics, November 2008, Hyderabad.',
  'Special Session on Applications of Geosynthetics during 7th International R&D Conference, February 2009, Bhubaneswar (Orissa).',
  'Seminar on Applications of Geosynthetics, July 2010, New Delhi.',
  'International Seminar on Applications of Geosynthetics, November 2010, New Delhi.',
  'Geosynthetics India 2011, September 2011, IIT Madras.',
  'Seminar on Slope Stabilization Challenges in Infrastructure Projects, October 2011, New Delhi.',
  'GEOINFRA 2012 – A Convergence of Stakeholders of Geosynthetics, August 2012, Hyderabad.',
  'Seminar on Ground Control and Improvement, September 2012, New Delhi.',
  'Workshop on Geosynthetic Reinforced Soil Structures - Design & Construction, October 2012, New Delhi.',
  'Seminar on Landfill Design with Geomembrane, November 2012, New Delhi.',
  'Seminar on Slope Stabilization Challenges in Infrastructure Projects, November 2012, New Delhi.',
  'Seminar on Applications of Geosynthetics in Infrastructure Projects, June 2013, Bhopal.',
  'Seminar on Applications of Geosynthetics in Railway Track Structures, September 2013, New Delhi.',
  'Silver Jubilee Celebration, October 2013, New Delhi.',
  'Seminar on Applications of Geosynthetics in Infrastructure Projects, July 2014, Agra.',
  'Geosynthetics India 2014, October 2014, New Delhi.',
  'Seminar on Geotextiles: A Big Untapped Potential, September 2015, New Delhi.',
  'Three Decades of Geosynthetics in India – International Symposium Geosynthetics - The Road Ahead, November 2015, New Delhi, India.',
  'North Eastern Regional Seminar on Applications of Geosynthetics in Infrastructure Projects, June 2016, Guwahati.',
  'Workshop on Applications of Geosynthetics in Infrastructure Projects, June 2016, Thiruvananthapuram.',
  'Training Course on Geosynthetics, November 2016, New Delhi.',
  'Workshop on Coastal Protection, November 2016, New Delhi.',
  '6th Asian Regional Conference on Geosynthetics, November 2016, New Delhi.',
  'Training Course on Geosynthetic Reinforced Soil Structures, February 2017, New Delhi.',
  'Training Course on Applications of Geosynthetics, December 2017, Dharwad (Karnataka).',
  'Workshop on Design and Construction of Pavements using Geosynthetics, January 2018, New Delhi.',
  'IGS Educate the Educators Program, February 2018, IIT Madras.',
  'Training Course on Applications of Geosynthetics, February 2018, Trichy (Tamil Nadu).',
  'Training Course on Design and Construction of Pavements with Geosynthetics and Geosynthetics Reinforced Soil Slopes and Walls, 15 June 2018, New Delhi.',
  'Seminar on Slope Stabilization Challenges in Infrastructure Projects, 21-22 June 2018, New Delhi.',
  'Training Programme on Applications of Geosynthetics in Dams & Hydraulic Structures, August 2018, Bhopal.',
  'Training Course on Slope Stabilization Challenges in Infrastructure Projects, October 2018, Dehradun.',
  'Seminar on Geosynthetics Applications for Erosion Control and Coastal Protection, October 2018, Bhubaneswar.',
  'Workshop on Natural Hazard Mitigation with Geosynthetics, January 2019, Thiruvananthapuram (Kerala).',
  'Symposium of IACMAG – Special Session of Indian Chapter of IGS, March 2019, IIT Gandhinagar.',
  'Seminar on Geosynthetics for Highway Infrastructure with Marginal Materials and Difficult Soils, September 2019, Jaipur.',
  'Workshop on Testing and Evaluation of Geosynthetics, September 2019, Jaipur.',
  'Workshop on Best Practices for Implementation of Geosynthetic Reinforced Soil Walls, January 2020, Jaipur.',
  'Webinar on Challenges in Developing Codes of Practice for Geosynthetics for Durable Infrastructure Development, 14 September 2020.',
  'Webinar on Challenges in Geosynthetic and Geotechnical Testing, 15 September 2020.',
  'Virtual Training Sessions on Erosion Control, 28 July 2021.',
  'Virtual Training Programme on the Failure of Reinforced Soil Walls: Lessons and Remedies, 29 September 2021.',
  'Workshop on Geosynthetics for Infrastructure Development, 19-20 April 2023, New Delhi.',
  'Workshop on Reinforced Soil Walls: Distresses and Remedies, 5-6 April 2024, CBIP New Delhi.',
];

function ContentCard({ icon, title, children }) {
  return (
    <Card
      elevation={0}
      sx={{
        bgcolor: CARD_BG,
        border: '1px solid #e2e8f0',
        borderRadius: 2.5,
        mb: 3,
      }}
    >
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
          {icon}
          <Typography
            sx={{
              fontWeight: 700,
              color: TEAL,
              fontFamily: FONT,
              fontSize: { xs: '1.2rem', md: '1.35rem' },
            }}
          >
            {title}
          </Typography>
        </Box>
        {children}
      </CardContent>
    </Card>
  );
}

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
      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1, textAlign: 'center', py: 6 }}>
        <Typography
          variant="h3"
          sx={{
            color: '#fff',
            fontWeight: 700,
            fontFamily: FONT,
            fontSize: { xs: '2rem', md: '2.5rem' },
            mb: 2,
          }}
        >
          Aims & Objectives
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
          Learn about our mission and the programs we&apos;ve organized over the years
        </Typography>
      </Container>
    </Box>
  );
}

function OurAim() {
  return (
    <Box sx={{ fontFamily: FONT }}>
      <Header />
      <PageBanner />

      <Box sx={{ py: { xs: 5, md: 7 }, bgcolor: '#fff' }}>
        <Container maxWidth="lg">
          <ContentCard
            icon={<GpsFixedIcon sx={{ fontSize: 28, color: TEAL }} />}
            title="Our Mission"
          >
            <Typography sx={{ color: DARK_TEXT, lineHeight: 1.9, fontSize: '0.95rem', textAlign: 'left' }}>
              The Association, since its inception has rendered yeoman service to the professionals in the field of Geosynthetics sector which is an important area relevant to India&apos;s need for infrastructure development, including roads. It has provided platform / forum to the professional for interaction and exchange of ideas amongst professionals / experts / specialist in the field of Geosynthetics sector by way of organising successfully the following programs:
            </Typography>
          </ContentCard>

          <ContentCard
            icon={<EventAvailableIcon sx={{ fontSize: 28, color: TEAL }} />}
            title="Our Programs"
          >
            <Typography
              sx={{
                color: TEAL,
                fontWeight: 700,
                lineHeight: 1.8,
                fontSize: '0.95rem',
                mb: 2,
                textAlign: 'left',
              }}
            >
              The Association has so far organised successfully the following programs to its credit :
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, pl: 0.5 }}>
              {programs.map((program) => (
                <Box
                  component="li"
                  key={program}
                  sx={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 1.2,
                    mb: 1.2,
                  }}
                >
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      bgcolor: TEAL,
                      mt: 0.75,
                      flexShrink: 0,
                    }}
                  />
                  <Typography sx={{ color: DARK_TEXT, fontSize: '0.92rem', lineHeight: 1.75, textAlign: 'left' }}>
                    {program}
                  </Typography>
                </Box>
              ))}
            </Box>
          </ContentCard>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}

export default OurAim;
