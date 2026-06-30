import { useState, useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Dialog,
  IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import GroupsIcon from '@mui/icons-material/Groups';
import PublicIcon from '@mui/icons-material/Public';
import GpsFixedIcon from '@mui/icons-material/GpsFixed';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import MapIcon from '@mui/icons-material/Map';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import HowToVoteIcon from '@mui/icons-material/HowToVote';
import Header from '../components/Header';
import Footer from '../components/Footer';
import hero1 from '../assets/hero1.jpg';
import hero2 from '../assets/hero2.jpg';
import hero3 from '../assets/hero3.jpg';
import IndianChapterIntro from '../assets/IndianChapterIntro.jpeg';
import IGS1 from '../assets/IGS1.jpeg';
import IGS2 from '../assets/IGS2.jpeg';
import IGS3 from '../assets/IGS3.jpeg';
import IGS4 from '../assets/IGS4.jpeg';
import IGS5 from '../assets/IGS5.jpeg';
import Partner1 from '../assets/Partner1.jpg';
import Partner2 from '../assets/Partner2.png';
import Partner3 from '../assets/Partner3.jpg';
import Partner4 from '../assets/Partner4.jpg';
import Partner5 from '../assets/Partner5.png';
import Partner6 from '../assets/Partner6.jpg';

const heroImages = [hero1, hero2, hero3];
const glimpseImages = [IGS1, IGS2, IGS3, IGS4, IGS5];
const partnerImages = [Partner1, Partner2, Partner3, Partner4, Partner5, Partner6];
const TEAL = '#5499a0';
const TEAL_BTN = '#50a2a7';
const TEAL_STATS = '#3b8d8d';
const TEAL_DARK = '#122b2b';
const TEAL_ACCENT = '#50a3a2';
const SECTION_BG = '#f4f7f9';
const PARTNERS_BG = '#f8f9fa';
const DARK_TEXT = '#2c3e50';
const FONT = "'Segoe UI', system-ui, sans-serif";

const carouselItemHoverSx = {
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: '0 6px 12px rgba(0,0,0,0.18)',
  },
};


function SectionTitle({ title, subtitle }) {
  return (
    <Box sx={{ textAlign: 'center', mb: 5 }}>
      <Typography
        variant="h4"
        sx={{ fontWeight: 700, color: DARK_TEXT, fontFamily: FONT, fontSize: { xs: '1.6rem', md: '2rem' }, mb: 1.5 }}
      >
        {title}
      </Typography>
      <Box sx={{ width: 60, height: 3, bgcolor: TEAL_ACCENT, mx: 'auto', mb: subtitle ? 1.5 : 0, borderRadius: 1 }} />
      {subtitle && (
        <Typography sx={{ color: '#888', fontFamily: FONT, fontSize: '0.95rem' }}>{subtitle}</Typography>
      )}
    </Box>
  );
}

function IconCircle({ children }) {
  return (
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
      {children}
    </Box>
  );
}

const aboutCards = [
  {
    icon: <PublicIcon sx={{ fontSize: 36, color: TEAL }} />,
    title: 'What We Are?',
    text: 'The IGS is a learned society dedicated to the scientific and engineering development of geotextiles, geomembranes, related products, and associated technologies. We are registered as a non-profit corporation.',
  },
  {
    icon: <GroupsIcon sx={{ fontSize: 36, color: TEAL }} />,
    title: 'Who We Are?',
    text: "IGS is a global community of 4,000 members including corporate, individual and student members, with a shared passion for what geosynthetics can achieve. With 45 chapters worldwide, it's easy to connect with us locally.",
  },
  {
    icon: <GpsFixedIcon sx={{ fontSize: 36, color: TEAL }} />,
    title: 'Our Aim',
    text: 'To collect and disseminate knowledge on all matters relevant to geotextiles, geomembranes and related products, e.g. by promoting seminars, conferences etc.',
  },
];

const stats = [
  { icon: <PublicIcon sx={{ fontSize: 36, color: '#fff' }} />, value: '4000+', label: 'Global Members' },
  { icon: <GroupsIcon sx={{ fontSize: 36, color: '#fff' }} />, value: '113', label: 'Indian Members' },
  { icon: <MapIcon sx={{ fontSize: 36, color: '#fff' }} />, value: '45', label: 'Chapters Worldwide' },
  { icon: <CalendarTodayIcon sx={{ fontSize: 36, color: '#fff' }} />, value: '1992', label: 'Year Established' },
];

function AutoCarousel({
  items,
  visibleCountDesktop,
  visibleCountMobile,
  imageHeight = { xs: 200, md: 240 },
  objectFit = 'cover',
  card = false,
}) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(visibleCountDesktop);
  const [isPaused, setIsPaused] = useState(false);
  const [enableTransition, setEnableTransition] = useState(true);
  const isResetting = useRef(false);

  useEffect(() => {
    const update = () => setVisible(window.innerWidth < 768 ? visibleCountMobile : visibleCountDesktop);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [visibleCountDesktop, visibleCountMobile]);

  const extendedItems = useMemo(
    () => [...items, ...items.slice(0, visible)],
    [items, visible],
  );

  const dotCount = Math.max(1, items.length - visible + 1);
  const activeDot = index % dotCount;

  useEffect(() => {
    setIndex(0);
    setEnableTransition(false);
    requestAnimationFrame(() => setEnableTransition(true));
  }, [visible]);

  useEffect(() => {
    if (isPaused) return undefined;
    const interval = setInterval(() => {
      setEnableTransition(true);
      setIndex((prev) => prev + 1);
    }, 4000);
    return () => clearInterval(interval);
  }, [isPaused, items.length, visible]);

  const handleTransitionEnd = () => {
    if (index >= items.length && !isResetting.current) {
      isResetting.current = true;
      setEnableTransition(false);
      setIndex(0);
    }
  };

  useEffect(() => {
    if (!enableTransition && index === 0) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setEnableTransition(true);
          isResetting.current = false;
        });
      });
    }
  }, [enableTransition, index]);

  const goNext = () => {
    setEnableTransition(true);
    setIndex((prev) => prev + 1);
  };

  const goPrev = () => {
    if (index === 0) {
      isResetting.current = true;
      setEnableTransition(false);
      setIndex(items.length);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setEnableTransition(true);
          setIndex(items.length - 1);
          isResetting.current = false;
        });
      });
    } else {
      setEnableTransition(true);
      setIndex((prev) => prev - 1);
    }
  };

  const renderSlide = (src, i) => (
    card ? (
      <Card
        elevation={0}
        sx={{
          bgcolor: '#fff',
          borderRadius: 2,
          p: 2.5,
          height: 140,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
          ...carouselItemHoverSx,
        }}
      >
        <Box
          component="img"
          src={src}
          alt={`Partner ${(i % items.length) + 1}`}
          sx={{ maxWidth: '100%', maxHeight: 70, objectFit: 'contain' }}
        />
      </Card>
    ) : (
      <Box sx={{ borderRadius: 3, overflow: 'hidden', ...carouselItemHoverSx }}>
        <Box
          component="img"
          src={src}
          alt={`IGS Event ${(i % items.length) + 1}`}
          sx={{
            width: '100%',
            height: imageHeight,
            objectFit,
            objectPosition: 'center',
            display: 'block',
          }}
        />
      </Box>
    )
  );

  return (
    <Box
      sx={{ position: 'relative' }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <IconButton
        onClick={goPrev}
        sx={{
          position: 'absolute',
          left: { xs: -4, md: -20 },
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 2,
          bgcolor: TEAL_ACCENT,
          color: '#fff',
          width: 40,
          height: 40,
          '&:hover': { bgcolor: TEAL },
        }}
      >
        <ArrowBackIosNewIcon sx={{ fontSize: 16, ml: 0.5 }} />
      </IconButton>

      <Box sx={{ overflow: 'hidden', mx: { xs: 4, md: 5 }, py: 1.5 }}>
        <Box
          onTransitionEnd={handleTransitionEnd}
          sx={{
            display: 'flex',
            gap: 2,
            transition: enableTransition ? 'transform 0.6s ease-in-out' : 'none',
            transform: `translateX(calc(-${index} * (100% / ${visible} + ${16 / visible}px)))`,
          }}
        >
          {extendedItems.map((src, i) => (
            <Box
              key={`slide-${i}-${src}`}
              sx={{
                flex: `0 0 calc(100% / ${visible} - ${((visible - 1) * 16) / visible}px)`,
                minWidth: 0,
              }}
            >
              {renderSlide(src, i)}
            </Box>
          ))}
        </Box>
      </Box>

      <IconButton
        onClick={goNext}
        sx={{
          position: 'absolute',
          right: { xs: -4, md: -20 },
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 2,
          bgcolor: TEAL_ACCENT,
          color: '#fff',
          width: 40,
          height: 40,
          '&:hover': { bgcolor: TEAL },
        }}
      >
        <ArrowForwardIosIcon sx={{ fontSize: 16 }} />
      </IconButton>

      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 3 }}>
        {Array.from({ length: dotCount }).map((_, i) => (
          <Box
            key={i}
            onClick={() => {
              setEnableTransition(true);
              setIndex(i);
            }}
            sx={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              bgcolor: i === activeDot ? TEAL_ACCENT : '#d1d5db',
              cursor: 'pointer',
            }}
          />
        ))}
      </Box>
    </Box>
  );
}

function Home() {
  const [nominationOpen, setNominationOpen] = useState(true);

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Box sx={{ fontFamily: FONT }}>
      {/* Hero with floating navbar overlay */}
      <Box
        sx={{
          position: 'relative',
          minHeight: { xs: '100vh', md: '100vh' },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {heroImages.map((img, index) => (
          <Box
            key={img}
            component="img"
            src={img}
            alt={`Hero slide ${index + 1}`}
            sx={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              opacity: currentImage === index ? 1 : 0,
              transition: 'opacity 1.2s ease-in-out',
              zIndex: currentImage === index ? 1 : 0,
            }}
          />
        ))}
        <Box sx={{ position: 'absolute', inset: 0, bgcolor: 'rgba(0, 0, 0, 0.52)', zIndex: 2 }} />
        <Header />
        <Container maxWidth="md" sx={{ position: 'relative', zIndex: 3, textAlign: 'center', px: 3, pt: 10 }}>
          <Typography
            variant="h2"
            sx={{
              color: '#fff',
              fontWeight: 700,
              fontSize: { xs: '2rem', sm: '2.6rem', md: '3.2rem' },
              lineHeight: 1.25,
              mb: 2.5,
              fontFamily: FONT,
            }}
          >
            Advancing Geosynthetics Engineering in India
          </Typography>
          <Typography
            sx={{
              color: 'rgba(255,255,255,0.92)',
              fontSize: { xs: '0.95rem', md: '1.05rem' },
              maxWidth: 680,
              mx: 'auto',
              lineHeight: 1.8,
              mb: 4,
              fontFamily: FONT,
            }}
          >
            Promoting scientific and engineering development of geotextiles, geomembranes, and related technologies through knowledge sharing and collaboration.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              component={Link}
              to="https://membership.geosyntheticsindia.org/"
              target="_blank"
              variant="contained"
              size="large"
              sx={{
                bgcolor: TEAL_BTN,
                fontFamily: FONT,
                textTransform: 'none',
                fontWeight: 600,
                px: 4,
                py: 1.2,
                borderRadius: 2,
                boxShadow: '0 4px 15px rgba(80,162,167,0.4)',
                '&:hover': { bgcolor: '#459096' },
              }}
            >
              Join Our Community
            </Button>
            <Button
              component={Link}
              to="/about-us"
              variant="outlined"
              size="large"
              sx={{
                color: '#fff',
                borderColor: 'rgba(255,255,255,0.7)',
                fontFamily: FONT,
                textTransform: 'none',
                fontWeight: 600,
                px: 4,
                py: 1.2,
                borderRadius: 2,
                borderWidth: 2,
                '&:hover': { borderColor: '#fff', borderWidth: 2, bgcolor: 'rgba(255,255,255,0.08)' },
              }}
            >
              Learn More
            </Button>
          </Box>
        </Container>
      </Box>

      <Dialog
  open={nominationOpen}
  onClose={() => setNominationOpen(false)}
  maxWidth="sm"
  fullWidth
  slotProps={{
    paper: {
      sx: {
        borderRadius: '25px',
        p: { xs: 1, md: 1 },
        textAlign: 'center',
        position: 'relative',
        mx: 2,
        overflow: 'hidden',
      },
    },
  }}
>
  <IconButton
    onClick={() => setNominationOpen(false)}
    sx={{
      position: 'absolute',
      right: 12,
      top: 12,
      bgcolor: '#f0f2f5',
      width: 32,
      height: 32,
      '&:hover': { bgcolor: '#e0e0e0' },
    }}
  >
    <CloseIcon sx={{ fontSize: 18, color: '#555' }} />
  </IconButton>

  {/* Icon fully inside the card, with top margin so it clears the close button */}
  <Box
    sx={{
      width: 80,
      height: 80,
      borderRadius: '50%',
      bgcolor: '#549EA5',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      mx: 'auto',
      mt: 2,   // ← pushes icon down so it's fully inside, not clipped
      mb: 3,
    }}
  >
    <HowToVoteIcon sx={{ fontSize: 40, color: '#fff' }} />
  </Box>

  <Typography
    sx={{
      fontFamily: FONT,
      fontWeight: 500,
      color: '#cc0000',
      fontSize: { xs: '1.3rem', md: '1.7rem' }, // ← slightly larger, like pic 2
      lineHeight: 1.6,
      textAlign: 'center',
      mb: 1,
      px: 8,
    }}
  >
    KEPT IN ABEYANCE FOR THE PRESENT
  </Typography>

  <Typography
    sx={{
      fontFamily: FONT,
      fontWeight: 500,
      color: DARK_TEXT,
      fontSize: { xs: '1.3rem', md: '1.6rem' }, // ← slightly larger, like pic 2
      lineHeight: 1.6,
      textAlign: 'center',
      mb: 4,
      px: 8,
    }}
  >
    CALL FOR NOMINATIONS FOR PRESIDENT AND EXECUTIVE BOARD MEMBERS FOR IGS (INDIA)
  </Typography>

<Box sx={{ display: 'flex', justifyContent: 'center' }}>
  <Button
  component="a"
  href="https://docs.google.com/forms/d/e/1FAIpQLSe-WJZ-GJLoBoTajTHowtpQsrp-XQDojcHhLAtW0CS7qawmQQ/viewform"
  target="_blank"
  rel="noopener noreferrer"
    variant="contained"
    sx={{
      bgcolor: '#549EA5',
      width: { xs: '210px', md: '220px' },
      
      fontFamily: FONT,
      textTransform: 'none',
      fontWeight: 600,
      px: 5,
      py: 1.2,
      mb: 4,
      borderRadius: '50px',
      fontSize: '1rem',
      boxShadow: '0 4px 15px rgba(84,158,165,0.4)',
      '&:hover': { bgcolor: '#459096' },
    }}
  >
    Click to Register
  </Button>
</Box>
</Dialog>

      {/* About IGS */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: SECTION_BG }}>
        <Container maxWidth="lg">
          <SectionTitle
            title="About IGS"
            subtitle="Learn more about our organization, mission, and global community"
          />
          <Grid container spacing={3}>
            {aboutCards.map((card) => (
              <Grid size={{ xs: 12, md: 4 }} key={card.title}>
                <Card
                  elevation={0}
                  sx={{
                    height: '100%',
                    bgcolor: '#fff',
                    borderRadius: 3,
                    boxShadow: '0 2px 20px rgba(0,0,0,0.06)',
                    transition: 'all 0.3s',
                    '&:hover': { boxShadow: '0 8px 30px rgba(0,0,0,0.1)', transform: 'translateY(-4px)' },
                  }}
                >
                  <CardContent sx={{ p: 4, textAlign: 'center' }}>
                    <IconCircle>{card.icon}</IconCircle>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: DARK_TEXT, mb: 1.5, fontFamily: FONT }}>
                      {card.title}
                    </Typography>
                    <Typography sx={{ color: '#777', lineHeight: 1.8, fontSize: '0.92rem', fontFamily: FONT }}>
                      {card.text}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Indian Chapter Introduction */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: '#fff' }}>
        <Container maxWidth="lg">
          <Grid container spacing={5} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }} order={{ xs: 1, md: 1 }}>
              <Typography
                variant="h4"
                sx={{ fontWeight: 700, color: DARK_TEXT, mb: 1.5, fontFamily: FONT, fontSize: { xs: '1.6rem', md: '2rem' } }}
              >
                Indian Chapter Introduction
              </Typography>
              <Box sx={{ width: 60, height: 3, bgcolor: TEAL_ACCENT, mb: 3, borderRadius: 1 }} />
              <Typography sx={{ color: '#666', lineHeight: 1.9, mb: 2, fontSize: '0.92rem', fontFamily: FONT }}>
                In the year 1985, Central Board of Irrigation and Power (CBIP) identified geosynthetics as an important area relevant to India&apos;s infrastructure development needs. After approval from the IGS Council in October 1988, the Indian Chapter was registered under the Societies Registration Act 1860 in June 1992 as the Committee for International Geotextile Society (India), with its Secretariat at CBIP.
              </Typography>
              <Typography sx={{ color: '#666', lineHeight: 1.9, mb: 3.5, fontSize: '0.92rem', fontFamily: FONT }}>
                The Chapter has since been renamed as International Geosynthetics Society (India), following the parent body&apos;s name change from International Geotextiles Society to International Geosynthetics Society.
              </Typography>
              <Button
                component={Link}
                to="/about-us"
                variant="contained"
                sx={{
                  bgcolor: TEAL_BTN,
                  fontFamily: FONT,
                  textTransform: 'none',
                  fontWeight: 600,
                  px: 3,
                  py: 1.2,
                  borderRadius: 2,
                  boxShadow: '0 4px 15px rgba(80,162,167,0.35)',
                  '&:hover': { bgcolor: '#459096' },
                }}
              >
                Learn More About Us
              </Button>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }} order={{ xs: 2, md: 2 }}>
              <Box
                component="img"
                src={IndianChapterIntro}
                alt="Indian Chapter"
                sx={{
                  width: '100%',
                  borderRadius: 4,
                  boxShadow: '0 8px 40px rgba(0,0,0,0.15)',
                }}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Stats */}
      <Box sx={{ py: { xs: 6, md: 7 }, bgcolor: TEAL_STATS }}>
        <Container maxWidth="lg">
          <Grid container spacing={3} justifyContent="center">
            {stats.map((stat) => (
              <Grid size={{ xs: 6, sm: 6, md: 3 }} key={stat.label}>
                <Box sx={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <Box sx={{ mb: 1.5 }}>{stat.icon}</Box>
                  <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: { xs: '2rem', md: '2.8rem' }, fontFamily: FONT }}>
                    {stat.value}
                  </Typography>
                  <Typography sx={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem', mt: 0.5, fontFamily: FONT }}>
                    {stat.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* IGS Glimpse */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: '#fff' }}>
        <Container maxWidth="lg">
          <SectionTitle
            title="IGS Glimpse"
            subtitle="Highlights from our events, conferences, and activities"
          />
          <AutoCarousel
            items={glimpseImages}
            visibleCountDesktop={3}
            visibleCountMobile={1}
          />
        </Container>
      </Box>

      {/* Partners */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: PARTNERS_BG }}>
        <Container maxWidth="lg">
          <SectionTitle
            title="Our Valued Partners"
            subtitle="Collaborating with leading institutions and organizations"
          />
          <AutoCarousel
            items={partnerImages}
            visibleCountDesktop={4}
            visibleCountMobile={2}
            card
          />
        </Container>
      </Box>

      {/* Join Community CTA */}
      <Box sx={{ py: { xs: 7, md: 9 }, bgcolor: TEAL_DARK, textAlign: 'center' }}>
        <Container maxWidth="md">
          <Typography
            variant="h4"
            sx={{ color: '#fff', fontWeight: 700, mb: 2, fontFamily: FONT, fontSize: { xs: '1.6rem', md: '2rem' } }}
          >
            Join Our Growing Community
          </Typography>
          <Typography
            sx={{
              color: 'rgba(255,255,255,0.85)',
              mb: 4,
              lineHeight: 1.8,
              fontFamily: FONT,
              fontSize: '0.95rem',
              maxWidth: 600,
              mx: 'auto',
            }}
          >
            Become part of India&apos;s premier geosynthetics community and access exclusive resources, networking opportunities, and professional development.
          </Typography>
          <Button
            component={Link}
            to="/"
            onClick={() => window.scrollTo(0, 0)}
            variant="contained"
            size="large"
            sx={{
              bgcolor: TEAL,
              fontFamily: FONT,
              textTransform: 'none',
              fontWeight: 600,
              px: 5,
              py: 1.3,
              borderRadius: 2,
              boxShadow: '0 0 20px rgba(84,153,160,0.6)',
              '&:hover': { bgcolor: '#459096', boxShadow: '0 0 25px rgba(84,153,160,0.8)' },
            }}
          >
            Become a Member
          </Button>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}

export default Home;
