import React from 'react';
import { Box, Typography, Container, Button, Stack } from '@mui/material';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <Box
      sx={{
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(180deg, #1B3D17 0%, #121212 100%)',
        position: 'relative',
        overflow: 'hidden',
        pt: 8,
      }}
    >
      {/* Background elements */}
      <Box
        component={motion.div}
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, 0],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        sx={{
          position: 'absolute',
          top: '10%',
          right: '5%',
          width: { xs: 150, md: 300 },
          filter: 'blur(40px)',
          backgroundColor: '#2D5A27',
          borderRadius: '50%',
          opacity: 0.3,
          zIndex: 0,
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Stack spacing={4} alignItems="center" textAlign="center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '3.5rem', md: '7rem' },
                mb: 1,
                color: '#D4A373', // Sandy color
                textShadow: '4px 4px 0px #1b3d17',
              }}
            >
              RAWR-SOME!
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '2rem', md: '4rem' },
                fontWeight: 800,
                color: '#fff',
                mb: 2,
              }}
            >
              Alden Liam is Turning 1!
            </Typography>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <Box
              sx={{
                width: '100%',
                maxWidth: 600,
                mx: 'auto',
                borderRadius: 4,
                overflow: 'hidden',
                boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                border: '4px solid #2D5A27',
              }}
            >
              <img
                src="/hero-dino.png"
                alt="Dinosaur Party"
                style={{ width: '100%', display: 'block' }}
              />
            </Box>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <Button
              variant="contained"
              color="primary"
              size="large"
              href="#rsvp"
              sx={{
                fontSize: '1.2rem',
                py: 2,
                px: 6,
                boxShadow: '0 10px 20px rgba(45, 90, 39, 0.4)',
                '&:hover': {
                  transform: 'translateY(-2px)',
                }
              }}
            >
              RSVP Now
            </Button>
          </motion.div>
        </Stack>
      </Container>
    </Box>
  );
};

export default Hero;
