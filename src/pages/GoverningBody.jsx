import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import Header from "../components/Header";
import Footer from "../components/Footer";

const TEAL = "#5499a0";
const TEAL_ACCENT = "#50a3a2";
const TEAL_DARK = "#3b8d8d";
const PINK = "#e91e8c";
const DARK_TEXT = "#2c3e50";
const FONT = "'Segoe UI', system-ui, sans-serif";

function SectionHeading({ title, centered = false }) {
  return (
    <Box sx={{ mb: 3, textAlign: "center" }}>
      <Typography
        sx={{
          fontWeight: 700,
          color: DARK_TEXT,
          fontFamily: FONT,
          fontSize: { xs: "1.3rem", md: "1.5rem" },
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
          mx: "auto",
        }}
      />
    </Box>
  );
}

function RoleBadge({ label }) {
  return (
    <Box
      sx={{
        display: "inline-block",
        bgcolor: TEAL_ACCENT,
        color: "#fff",
        fontSize: "0.75rem",
        fontWeight: 600,
        px: 1.5,
        py: 0.4,
        borderRadius: "20px",
        mb: 2,
        fontFamily: FONT,
      }}
    >
      {label}
    </Box>
  );
}

function MemberCard({
  badge,
  name,
  title,
  organization,
  description,
  iconColor = TEAL,
  alternate,
}) {
  const avatarColor = /^Ms\./i.test(name.trim()) ? PINK : iconColor;

  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        bgcolor: "#fff",
        border: "1px solid #e8ecef",
        borderRadius: 2.5,
        boxShadow: "0 4px 18px rgba(0,0,0,0.07)",
        transition: "all 0.3s",
        "&:hover": {
          boxShadow: "0 8px 28px rgba(0,0,0,0.12)",
          transform: "translateY(-4px)",
        },
      }}
    >
      <CardContent sx={{ p: { xs: 3, md: 3.5 }, textAlign: "center" }}>
        <Box sx={{ textAlign: "left" }}>
          <RoleBadge label={badge} />
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            mb: 2,
          }}
        >
          <Avatar
            sx={{
              width: 50,
              height: 50,
              bgcolor: avatarColor,
              flexShrink: 0,
            }}
          >
            <PersonIcon sx={{ fontSize: 48, color: "#fff" }} />
          </Avatar>

          <Box>
            <Typography
              sx={{
                fontWeight: 700,
                color: DARK_TEXT,
                fontFamily: FONT,
                fontSize: "1.05rem",
                textAlign: "left",
              }}
            >
              {name}
            </Typography>

            <Box
              sx={{
                width: 35,
                height: 2,
                bgcolor: TEAL_ACCENT,
                mt: 0.5,
              }}
            />
          </Box>
        </Box>

        {title && (
          <Box sx={{ mb: 1 }}>
            <Typography
              sx={{
                color: TEAL,
                fontWeight: 600,
                fontSize: "0.9rem",
                fontFamily: FONT,
                textAlign: "left",
              }}
            >
              {title}
            </Typography>
          </Box>
        )}
        {organization && (
          <Typography
            sx={{
              color: "#777",
              fontSize: "0.88rem",
              lineHeight: 1.6,
              fontFamily: FONT,
              textAlign: "left",
            }}
          >
            {organization}
          </Typography>
        )}
        {description && (
          <Typography
            sx={{
              color: TEAL,
              fontSize: "0.88rem",
              lineHeight: 1.7,
              mt: 1,
              fontFamily: FONT,
              textAlign: "left",
            }}
          >
            {description}
          </Typography>
        )}
        {alternate && (
          <Box sx={{ mt: 2.5, pt: 2, borderTop: "1px dashed #ddd" }}>
            <Typography
              sx={{
                color: TEAL,
                fontSize: "0.85rem",
                fontFamily: FONT,
                textAlign: "left",
              }}
            >
              Alternate Member: {alternate}
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

function GoverningBody() {
  return (
    <Box sx={{ fontFamily: FONT }}>
      <Header />

      {/* Hero */}
      <Box
        sx={{
          bgcolor: TEAL_DARK,
          pt: 14,
          pb: { xs: 5, md: 6 },
          textAlign: "center",
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h3"
            sx={{
              color: DARK_TEXT,
              fontWeight: 700,
              fontFamily: FONT,
              fontSize: { xs: "1.75rem", md: "2.25rem" },
            }}
          >
            Executive Board Members
          </Typography>
        </Container>
      </Box>

      {/* Leadership intro */}
      <Box sx={{ py: { xs: 5, md: 6 }, bgcolor: "#fff" }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 5 }}>
            <Typography
              sx={{
                fontWeight: 700,
                color: DARK_TEXT,
                fontFamily: FONT,
                fontSize: { xs: "1.5rem", md: "1.85rem" },
                mb: 1.5,
              }}
            >
              Our Leadership Team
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
            <Typography
              sx={{ color: "#888", fontSize: "0.95rem", fontFamily: FONT }}
            >
              Meet the distinguished professionals guiding the Indian
              Geosynthetics Society
            </Typography>
          </Box>

          {/* President */}
          <SectionHeading title="President" />
          <Box sx={{ mb: 5 }}>
            <MemberCard
              badge="President"
              name="Dr. G.L. Sivakumar Babu"
              title="Professor"
              organization="Indian Institute of Science Bangalore"
              iconColor={TEAL}
            />
          </Box>

          {/* Vice Presidents */}
          <SectionHeading title="Vice Presidents" />
          <Grid container spacing={3} sx={{ mb: 5 }}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <MemberCard
                badge="Vice President"
                name="Ms. Dola Roychowdhury"
                title="Founder Director"
                organization="Gcube Consulting Engineers LLP"
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <MemberCard
                badge="Vice President"
                name="Dr. K. Balan"
                title="Vice Principal"
                organization="Rajadhani Institute of Engineering and Technology"
                iconColor={TEAL}
              />
            </Grid>
          </Grid>

          {/* Immediate Past President */}
          <SectionHeading title="Immediate Past President" centered />
          <Box sx={{ mb: 5 }}>
            <MemberCard
              badge="Immediate Past President"
              name="Mr. Vivek Kapadia"
              description="Former Secretary to Government of Gujarat and Former Director, SSNNL"
              iconColor={TEAL}
            />
          </Box>

          {/* Board Members */}
          <SectionHeading title="Board Members" centered />
          <Grid container spacing={3} sx={{ mb: 5 }}>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <MemberCard
                badge="Board Member"
                name="Mr. Atanu Adhikari"
                title="Vice President"
                organization="Reinforced Earth India Pvt. Ltd."
                iconColor={TEAL}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <MemberCard
                badge="Board Member"
                name="Mr. C.R. Devaraj"
                title="Managing Director"
                organization="Charankattu Coir Mfg. Co. (P) Ltd"
                iconColor={TEAL}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <MemberCard
                badge="Board Member"
                name="Mr. Narendra Dalmia"
                title="CEO"
                organization="Strata Geosystems (India) Pvt. Ltd."
                iconColor={TEAL}
                alternate="Ms. Shabana Khan"
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <MemberCard
                badge="Board Member"
                name="Dr. Anil Dixit"
                title="Managing Director"
                organization="Landmark Material Testing and Research Lab"
                iconColor={TEAL}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <MemberCard
                badge="Board Member"
                name="Mr. Anant Kanoi"
                title="Managing Director"
                organization="Techfab (India) Industries Ltd."
                alternate="Mr. Saurabh Vyas"
                iconColor={TEAL}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <MemberCard
                badge="Board Member"
                name="Mr. Vikramjiet Roy"
                title="Managing Director"
                organization="Maccaferri Environmental Solutions Pvt. Ltd."
                iconColor={TEAL}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <MemberCard
                badge="Board Member"
                name="Mr. Naval Kishor Ray"
                organization="Garware Technical Fibres Ltd"
                iconColor={TEAL}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <MemberCard
                badge="Board Member"
                name="Mr. Mahadeb Datta"
                title="Dy. Director (Technical)"
                organization="National Jute Board"
                iconColor={TEAL}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <MemberCard
                badge="Board Member"
                name="Dr. A. Murali Krishna"
                title="Professor"
                organization="Indian Institute of Technology Tirupati"
                iconColor={TEAL}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <MemberCard
                badge="Board Member"
                name="Mr. Himanshu Kotak"
                title="M. Tech – Geotechnical (IIT Kanpur)"
                organization="C-Phi Consult Pvt. Ltd"
                iconColor={TEAL}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <MemberCard
                badge="Board Member"
                name="Ms. Parvathi G. S"
                title="Principal Scientist"
                organization="CSIR - Central Road Research Institute"
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <MemberCard
                badge="Board Member"
                name="Dr. R. Chitra"
                title="Director"
                organization="Central Soil and Materials Research Station"
                iconColor={TEAL}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <MemberCard
                badge="Board Member"
                name="Prof. B Umashankar"
                title="Professor"
                organization="Indian Institute of Technology Hyderabad"
                iconColor={TEAL}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <MemberCard
                badge="Board Member"
                name="Dr. J.T. Shahu"
                title="Professor"
                organization="Indian Institute of Technology Delhi"
                iconColor={TEAL}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <MemberCard
                badge="Board Member"
                name="Mr. Ashish Gharpure"
                title="MD & Founder"
                organization="Genstru Consultants Pvt Ltd"
                iconColor={TEAL}
              />
            </Grid>
          </Grid>

          {/* Secretary & Treasurer */}
          <SectionHeading title="Secretary & Treasurer" />
          <Grid container spacing={3} sx={{ mb: 5 }}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <MemberCard
                badge="Member Secretary"
                name="Dr. Deepak Saigal"
                title="Secretary"
                organization="Central Board of Irrigation and Power"
                iconColor={TEAL}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <MemberCard
                badge="Treasurer"
                name="Mr. Sandeep Kumar"
                title="Director (WR)"
                organization="Central Board of Irrigation & Power"
                iconColor={TEAL}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}

export default GoverningBody;
