import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
} from "@mui/material";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FileDownloadIcon from '@mui/icons-material/FileDownload';

const TEAL_ACCENT = "#50a3a2";
const TEAL_DARK = "#3b8d8d";
const DARK_TEXT = "#2c3e50";
const BODY_TEXT = "#555";
const FONT = "'Segoe UI', system-ui, sans-serif";
import hero1 from "../assets/hero1.jpg";

const eventsByYear = [
  {
    year: "2026",
    events: [
      "Hands-on-Training Programme on Slope Stability Analysis of Mine Pits and Dumps using Rocscience Software Tools, with an Overview of Monitoring Methods",
    ],
    buttonText: "Download",
    buttonLink: "https://membership.geosyntheticsindia.org/",
  },
  {
    year: "2025",
    events: [
      "Conference on Sustainable Infrastructure through Geosynthetics: Reducing Carbon Footprint",
      "Workshop on Carbon Footprint and Sustainability Evaluation for Transportation Infrastructure using Geosynthetics",
    ],
  },
  {
    year: "2024",
    events: [
      "International Workshop on Advances in Roadway and Railway Applications using Geosynthetics 3rd Oct. 2024 at IIT Hyderabad",
      "Workshop on Reinforced Soil Walls: Distresses and Remedies, on 5th-6th April 2024 at CBIP New Delhi",
    ],
  },
  {
    year: "2023",
    events: [
      'Workshop on "Geosynthetics for Infrastructure Development" 19-20 April 2023, New Delhi through Geosynthetics: Reducing Carbon Footprint',
    ],
  },
  {
    year: "2021",
    events: [
      "Virtual Training Sessions on Erosion Control, 28 July 2021re through Geosynthetics: Reducing Carbon Footprint",
      "Virtual Training Programme on the Failure of Reinforced Soil Walls: Lessons and Remedies, 29 September, 2021",
    ],
  },
  {
    year: "2020",
    events: [
      "Workshop on Best Practices for Implementation of Geosynthetic Reinforced Soil Walls. January 2020, Jaipur",
      "Webinar on Challenges in Developing Codes of Practice for Geosynthetics for Durable Infrastructure Development, 14 September 2020",
      "Webinar on Challenges in Geosynthetic and Geotechnical Testing, 15 September 2020",
    ],
  },
  {
    year: "2019",
    events: [
      "Workshop on Natural Hazard Mitigation with Geosynthetics, January 2019, Thiruvananthapuram, (Kerala)",
      "Symposium of International Association for Computer Methods and Advances in Geomechanics (IACMAG) – Special Session of Indian Chapter of IGS, March 2019, IIT Gandhinagar",
      "Seminar on Geosynthetics for Highway Infrastructure with Marginal Materials and Difficult Soils, September 2019, Jaipur",
      "Workshop on Testing and Evaluation of Geosynthetics, September 2019, Jaipur",
    ],
  },
  {
    year: "2018",
    events: [
      'Workshop on "Design and Construction of Pavements using Geosynthetics", January 2018, New Delhi',
      "IGS Educate the Educators Program, February 2018, IIT Madras",
      'Training Course on "Applications of Geosynthetics", February 2018, Trichy (Tamil Nadu)',
      "Training Course on Design and Construction of Pavements with Geosynthetics and Geosynthetics Reinforced Soil Slopes and Walls, 15 June 2018, New Delhi",
      "Seminar on Slope Stabilization Challenges in Infrastructure Projects, 21-22 June 2018, New Delhi",
      'Training Programme on "Applications of Geosynthetics in Dams & Hydraulic Structures", August 2018, Bhopal',
      'Training Course on "Slope Stabilization Challenges in Infrastructure Projects", October 2018, Dehradun',
      'Seminar on "Geosynthetics Applications for Erosion Control and Coastal Protection", October 2018, Bhubaneswar',
    ],
  },
  {
    year: "2017",
    events: [
      'Training Course on "Geosynthetic Reinforced Soil Structures", February 2017, New Delhi',
      'Training Course on "Applications of Geosynthetics", December 2017, Dharwad (Karnataka)',
    ],
  },
  {
    year: "2016",
    events: [
      'North Eastern Regional Seminar on "Applications of Geosynthetics in Infrastructure Projects", June 2016, Guwahati',
      'Workshop on "Applications of Geosynthetics in Infrastructure Projects", June 2016, Thiruvananthapuram',
      "Training Course on Geosynthetics, November 2016, New Delhi",
      "Workshop on Coastal Protection, November 2016, New Delhi",
      "6th Asian Regional Conference on Geosynthetics, November 2016, New Delhi",
    ],
  },
  {
    year: "2015",
    events: [
      "Seminar on Geotextiles: A Big Untapped Potential, September 2015, New Delhi",
      "Three Decades of Geosynthetics in India – International Symposium Geosynthetics - The Road Ahead, November 2015, New Delhi, India",
    ],
  },
  {
    year: "2014",
    events: [
      'Seminar on "Applications of Geosynthetics in Infrastructure Projects", July 2014, Agra',
      "Geosynthetics India 2014, October 2014, New Delhi",
    ],
  },
  {
    year: "2013",
    events: [
      'Seminar on "Applications of Geosynthetics in Infrastructure Projects", June 2013, Bhopal',
      'Seminar on "Applications of Geosynthetics in Railway Track Structures", September 2013, New Delhi',
      "Silver Jubilee Celebration, October 2013, New Delhi",
    ],
  },
  {
    year: "2012",
    events: [
      "GEOINFRA 2012 – A Convergence of Stakeholders of Geosynthetics, August 2012, Hyderabad",
      'Seminar on "Ground Control and Improvement", September 2012, New Delhi',
      'Workshop on "Geosynthetic Reinforced Soil Structures - Design & Construction", October 2012, New Delhi',
      'Seminar on "Landfill Design with Geomembrane", November 2012, New Delhi',
      'Seminar on "Slope Stabilization Challenges in Infrastructure Projects", November 2012, New Delhi',
    ],
  },
  {
    year: "2011",
    events: [
      "Geosynthetics India' 2011, September 2011, IIT Madras",
      'Seminar on "Slope Stabilization Challenges in Infrastructure Projects", October 2011, New Delhi',
    ],
  },
  {
    year: "2010",
    events: [
      'Seminar on "Applications of Geosynthetics", July 2010, New Delhi',
      'International Seminar on "Applications of Geosynthetics", November 2010, New Delhi',
    ],
  },
  {
    year: "2009",
    events: [
      'Special Session on "Applications of Geosynthetics" during 7th International R&D Conference, February 2009, Bhubaneswar (Orissa)',
    ],
  },
  {
    year: "2008",
    events: [
      'International Seminar "Geosynthetics India\'08" and Introductory Course on "Geosynthetics", November 2008, Hyderabad',
    ],
  },
  {
    year: "2007",
    events: [
      'Special Session on "Applications of Geosynthetics" during 6th International R&D Conference, February 2007, Lucknow (U.P.)',
      'Workshop on "Applications of Geosynthetics – Present and Future", September 2007, Ahmedabad (Gujarat)',
    ],
  },
  {
    year: "2006",
    events: [
      "Introductory Course on Geosynthetics, November 2006, New Delhi",
      'International Seminar on "Geosynthetics in India – Present and Future" (in Commemoration of Two Decades of Geosynthetics in India), November 2006, New Delhi',
      'Workshop on "Retaining Structures with Geosynthetics", December 2006, Chennai',
    ],
  },
  {
    year: "2004",
    events: [
      'Geosynthetics India 2004 – "Geotechnical Engineering Practice with Geosynthetics", October 2004, New Delhi',
    ],
  },
  {
    year: "2003",
    events: [
      'Workshop on "Applications of Geosynthetics in Infrastructure Projects", November 2003, New Delhi',
    ],
  },
  {
    year: "2001",
    events: [
      'Second National Seminar on "Coir Geotextiles – Environmental Perspectives", April 2001, Guwahati, Assam',
      'National Seminar on "Application of Jute Geotextiles in Civil Engineering", May 2001, New Delhi',
      'International Course on "Geosynthetics in Civil Engineering", September 2001, Kathmandu, Nepal',
    ],
  },
  {
    year: "2000",
    events: [
      'Seminar on "Coir Geotextiles-Environmental Perspectives", November 2000, New Delhi',
    ],
  },
  {
    year: "1999",
    events: [
      'Training Course on "Geosynthetics and their Civil Engineering Applications", September 1999, Mumbai',
    ],
  },
  {
    year: "1998",
    events: [
      'Short Course on "Waste Containment with Geosynthetics", February 1998, New Delhi',
      'Symposium on "Rehabilitation of Dams", November 1998, New Delhi',
    ],
  },
  {
    year: "1997",
    events: [
      'Seminar on "Fields of Application of Gabion Structures", September 1997, New Delhi',
      'First Asian Regional Conference "Geosynthetics Asia\'1997", November 1997, Bangalore',
    ],
  },
  {
    year: "1996",
    events: [
      'Workshop on "Role of Geosynthetics in Hill Area Development", February 1996, Gangtok',
      'Workshop on "Engineering with Geosynthetics", March 1996, Visakhapatnam',
      'Workshop on "Ground Improvement with Geosynthetics", March 1996, Kakinada',
      'Workshop on "Engineering with Geosynthetics", May 1996, Chandigarh',
      'International Seminar & Technomeet on "Environmental Geotechnology with Geosynthetics", July 1996, New Delhi',
    ],
  },
  {
    year: "1995",
    events: [
      "Short Course on Recent Developments in the Design of Embankments on Soft Soils, May 1995, New Delhi",
      "Seminar on Geosynthetic Materials and their Application, August 1995, New Delhi",
      "Short Course on Recent Developments in the Design of Embankments on Soft Soils, October 1995, New Delhi",
      'Short Course on "Ground Improvement with Geosynthetics", October 1995, New Delhi',
      'Workshop on "Environmental Geotechnology", December 1995, New Delhi',
    ],
  },
  {
    year: "1994",
    events: [
      "2nd International Workshop on Geotextiles, January 1994, New Delhi",
      "Short Course on Recent Developments in the Design of Embankments on Soft Soils, January 1994, Kolkata",
      "Workshop on Role of Geosynthetics in Hill Area Development, November 1994, Guwahati",
      "Workshop on Engineering with Geosynthetics, December 1994, Hyderabad",
    ],
  },
  {
    year: "1993",
    events: [
      "Workshop on Geotextile Application in Civil Engineering, January 1993, Chandigarh",
      "International Short Course on Soil Reinforcement, March 1993, New Delhi",
      "Short Course on Recent Developments in Design of Embankments on Soft Soils, Nov./Dec. 1993, New Delhi",
    ],
  },
  {
    year: "1992",
    events: [
      "National Workshop on Role of Geosynthetics in Water Resources Projects, January 1992, New Delhi",
    ],
  },
  {
    year: "1989",
    events: [
      "International Workshops on Geotextiles, November 1989, Bangalore",
    ],
  },
  {
    year: "1986",
    events: ["Workshop on Reinforced Soil, August 1986"],
  },
  {
    year: "1985",
    events: [
      "Workshop on Geomembrane and Geofabrics, September 1985, New Delhi",
    ],
  },
];

function PageBanner() {
  return (
    <Box
      sx={{
        position: "relative",
        minHeight: { xs: 320, md: 380 },
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundImage: `url(${hero1})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        pt: 12,
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          bgcolor: "rgba(47, 58, 61, 0.8)",
        }}
      />
      <Container
        maxWidth="lg"
        sx={{ position: "relative", zIndex: 1, textAlign: "center", py: 6 }}
      >
        <Typography
          variant="h3"
          sx={{
            color: "#fff",
            fontWeight: 700,
            fontFamily: FONT,
            fontSize: { xs: "2rem", md: "2.5rem" },
          }}
        >
          Past Events
        </Typography>
      </Container>
    </Box>
  );
}

function YearCard({ year, events, buttonText, buttonLink }) {
  return (
    <Card
      elevation={0}
      sx={{
        bgcolor: "#f8fafb",
        border: "1px solid #e8ecef",
        borderRadius: 2,
        mb: 2.5,
      }}
    >
      <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
        <Typography
          sx={{
            fontWeight: 700,
            color: TEAL_DARK,
            fontFamily: FONT,
            fontSize: "1.6rem",
            mb: 0.5,
          }}
        >
          {year}
        </Typography>
        <Box sx={{ width: 36, height: 2, bgcolor: TEAL_ACCENT, mb: 2 }} />

        {events.map((event) => (
          <Box
            key={event}
            sx={{
              display: "flex",
              alignItems: "flex-start",
              gap: 1.5,
              mb: events.indexOf(event) < events.length - 1 ? 2 : 0,
            }}

            
          >
            <CalendarTodayIcon
              sx={{ fontSize: 24, color: TEAL_ACCENT, mt: 0.3, flexShrink: 0 }}
            />
            <Typography
              sx={{ color: BODY_TEXT, lineHeight: 1.75, fontSize: "1.1rem" }}
            >
              {event}
            </Typography>
          </Box>
        ))}

{year === "2026" && buttonLink && (

  
    <Button
    startIcon={<FileDownloadIcon />}
      component="a"
      href={buttonLink}
      target="_blank"
      rel="noopener noreferrer"
      variant="contained"
      size="large"
      sx={{

        mt: 3,
        ml: 4,
        bgcolor: TEAL_ACCENT,
        fontFamily: FONT,
        textTransform: "none",
        fontWeight: 600,
        px: 4,
        py: 1.2,
        borderRadius: 2,
        boxShadow: "0 4px 15px rgba(80,162,167,0.4)",
        "&:hover": {
          bgcolor: TEAL_DARK,
        },
      }}
    >
      {buttonText}
    </Button>
  )}
      </CardContent>
    </Card>
  );
}

function PastEvents() {
  return (
    <Box sx={{ fontFamily: FONT }}>
      <Header />
      <PageBanner title="Past Events" />

      <Box
        sx={{ py: { xs: 5, md: 7 }, bgcolor: "#fff", pt: { xs: 14, md: 16 } }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Typography
              sx={{
                fontWeight: 700,
                color: DARK_TEXT,
                fontFamily: FONT,
                fontSize: { xs: "1.6rem", md: "2rem" },
                mb: 1,
              }}
            >
              Events Organised/Supported
            </Typography>
            <Box
              sx={{
                width: 50,
                height: 3,
                bgcolor: TEAL_ACCENT,
                mx: "auto",
                mb: 2,
              }}
            />
            <Typography sx={{ color: "#777", fontSize: "0.95rem" }}>
              A comprehensive history of our past events, workshops, and
              seminars
            </Typography>
          </Box>

          <Box
            sx={{
              maxHeight: { xs: 420, md: 480 },
              overflowY: "auto",
              pr: 1,
              "&::-webkit-scrollbar": { width: 6 },
              "&::-webkit-scrollbar-track": {
                bgcolor: "#f0f0f0",
                borderRadius: 3,
              },
              "&::-webkit-scrollbar-thumb": {
                bgcolor: TEAL_ACCENT,
                borderRadius: 3,
              },
            }}
          >
            {eventsByYear.map((group) => (
              <YearCard
                key={group.year}
                year={group.year}
                events={group.events}
                buttonText={group.buttonText}
                buttonLink={group.buttonLink}
              />
            ))}
          </Box>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}

export default PastEvents;
