import React from 'react';
import Hero from './components/Hero';
import InvitationDetails from './components/InvitationDetails';
import RSVPSection from './components/RSVPSection';
import { Box, Typography } from '@mui/material';

function App() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Hero />
      <InvitationDetails />
      <RSVPSection />
      
      <Box 
        component="footer" 
        sx={{ 
          py: 6, 
          textAlign: 'center', 
          backgroundColor: '#0D0D0D', 
          borderTop: '1px solid rgba(255,255,255,0.05)' 
        }}
      >
        <Typography variant="body2" color="text.secondary">
          Made with ❤️ for Alden Liam's 3rd Birthday
        </Typography>
        <Typography variant="caption" sx={{ mt: 1, display: 'block', color: 'rgba(255,255,255,0.2)' }}>
          Keep on Roaring!
        </Typography>
      </Box>
    </Box>
  );
}

export default App;
