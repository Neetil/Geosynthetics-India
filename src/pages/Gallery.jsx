import { useState, useEffect, useMemo, useRef } from 'react';
import { Box, Container, Typography, IconButton } from '@mui/material';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import Header from '../components/Header';
import Footer from '../components/Footer';
import hero1 from '../assets/hero1.jpg';

import img_1 from '../assets/gallery/img_1.jpeg';
import img_2 from '../assets/gallery/img_2.jpeg';
import img_3 from '../assets/gallery/img_3.jpeg';
import img_4 from '../assets/gallery/img_4.jpeg';
import img_5 from '../assets/gallery/img_5.jpeg';
import img_6 from '../assets/gallery/img_6.jpeg';
import img_7 from '../assets/gallery/img_7.jpeg';
import img_8 from '../assets/gallery/img_8.jpeg';
import img_9 from '../assets/gallery/img_9.jpeg';
import img_10 from '../assets/gallery/img_10.jpeg';
import img_11 from '../assets/gallery/img_11.jpeg';
import img_12 from '../assets/gallery/img_12.jpeg';
import img_13 from '../assets/gallery/img_13.jpeg';
import img_14 from '../assets/gallery/img_14.jpeg';
import img_15 from '../assets/gallery/img_15.jpeg';
import img_16 from '../assets/gallery/img_16.jpeg';
import img_17 from '../assets/gallery/img_17.jpeg';
import img_18 from '../assets/gallery/img_18.jpeg';
import img_19 from '../assets/gallery/img_19.jpeg';

import int1 from '../assets/gallery/int1.jfif';
import int2 from '../assets/gallery/int2.jfif';
import int3 from '../assets/gallery/int3.jfif';
import int4 from '../assets/gallery/int4.jfif';
import int5 from '../assets/gallery/int5.jfif';
import int6 from '../assets/gallery/int6.jfif';
import int7 from '../assets/gallery/int7.jfif';
import int8 from '../assets/gallery/int8.jfif';
import int9 from '../assets/gallery/int9.jfif';
import int10 from '../assets/gallery/int10.jfif';
import int11 from '../assets/gallery/int11.jfif';
import int12 from '../assets/gallery/int12.jfif';
import int13 from '../assets/gallery/int13.jfif';
import int14 from '../assets/gallery/int14.jfif';
import int15 from '../assets/gallery/int15.jfif';
import int16 from '../assets/gallery/int16.jfif';
import int17 from '../assets/gallery/int17.jfif';
import int18 from '../assets/gallery/int18.jfif';
import int19 from '../assets/gallery/int19.jfif';






const TEAL = '#5499a0';
const TEAL_ACCENT = '#50a3a2';
const DARK_TEXT = '#2c3e50';
const FONT = "'Segoe UI', system-ui, sans-serif";





const galleryImages = [img_1, img_2, img_3, img_4, img_5, img_6, img_7, img_8, img_9, img_10, img_11, img_12, img_13, img_14, img_15, img_16, img_17, img_18, img_19];

const workshop = [int1, int2, int3, int4, int5, int6, int7, int8, int9, int10, int11, int12, int13, int14, int15, int16, int17, int18, int19 ];

const ecmImages = galleryImages;
const workshopImages = workshop;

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
          Gallery
        </Typography>
      </Container>
    </Box>
  );
}

function SectionHeading({ title, subtitle }) {
  return (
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
        {title}
      </Typography>
      <Box sx={{ width: 50, height: 3, bgcolor: TEAL_ACCENT, mx: 'auto', mb: subtitle ? 1.5 : 0 }} />
      {subtitle && (
        <Typography sx={{ color: '#777', fontSize: '0.9rem', maxWidth: 640, mx: 'auto' }}>{subtitle}</Typography>
      )}
    </Box>
  );
}

function GalleryCarousel({ items, labelPrefix }) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(3);
  const [isPaused, setIsPaused] = useState(false);
  const [enableTransition, setEnableTransition] = useState(true);
  const isResetting = useRef(false);

  useEffect(() => {
    const update = () => setVisible(window.innerWidth < 768 ? 1 : 3);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const extendedItems = useMemo(() => [...items, ...items.slice(0, visible)], [items, visible]);
  const dotCount = Math.min(items.length, 5);
const slidesPerDot = Math.ceil(items.length / dotCount);
const activeDot = Math.min(
  dotCount - 1,
  Math.floor((index % items.length) / slidesPerDot)
);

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

  return (
    <Box
      sx={{ position: 'relative', mb: 2 }}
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
              key={`${labelPrefix}-${i}-${src}`}
              sx={{
                flex: `0 0 calc(100% / ${visible} - ${((visible - 1) * 16) / visible}px)`,
                minWidth: 0,
              }}
            >
              <Box sx={{ borderRadius: 3, overflow: 'hidden' }}>
                <Box
                  component="img"
                  src={src}
                  alt={`${labelPrefix} ${(i % items.length) + 1}`}
                  sx={{
                    width: '100%',
                    height: { xs: 200, md: 240 },
                    objectFit: 'cover',
                    objectPosition: 'center',
                    display: 'block',
                  }}
                />
              </Box>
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

      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 2 }}>
      {Array.from({ length: dotCount }).map((_, i) => (
  <Box
    key={i}
    onClick={() => {
      setEnableTransition(true);
      setIndex(i * slidesPerDot);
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

function Gallery() {
  return (
    <Box sx={{ fontFamily: FONT }}>
      <Header />
      <PageBanner />

      <Box sx={{ py: { xs: 5, md: 7 }, bgcolor: '#fff' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography
              sx={{
                fontWeight: 700,
                color: DARK_TEXT,
                fontFamily: FONT,
                fontSize: { xs: '1.6rem', md: '2rem' },
                mb: 1,
              }}
            >
              Our Gallery
            </Typography>
            <Box sx={{ width: 50, height: 3, bgcolor: TEAL_ACCENT, mx: 'auto', mb: 2 }} />
            <Typography sx={{ color: '#777', fontSize: '0.95rem' }}>
              Visual highlights from our events, meetings, and activities
            </Typography>
          </Box>

          <SectionHeading
            title="Executive Committee Meeting"
            subtitle="Moments from our executive committee meetings and discussions"
          />
          <GalleryCarousel items={ecmImages} labelPrefix="Executive Committee" />

          <Box sx={{ mt: 7 }}>
            <SectionHeading
              title="International Workshop on Advances in Roadway & Railway Applications Using Geosynthetics"
              subtitle="Highlights from our international workshop held in Hyderabad"
            />
            <GalleryCarousel items={workshopImages} labelPrefix="Workshop" />
          </Box>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}

export default Gallery;
