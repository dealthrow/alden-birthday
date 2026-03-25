import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Stack, 
  IconButton, 
  TextField, 
  Button, 
  Paper,
  Fade,
  Alert
} from '@mui/material';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ThumbDownIcon from '@mui/icons-material/ThumbDown';
import { motion, AnimatePresence } from 'framer-motion';

const RSVPSection = () => {
  const [name, setName] = useState('');
  const [status, setStatus] = useState(null); // 'attending', 'declined'
  const [reason, setReason] = useState('');
  const [attendees, setAttendees] = useState(12); // Mock initial count
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchAttendees = async () => {
    try {
      const res = await fetch('/api/rsvp');
      if (res.ok) {
        const data = await res.json();
        setAttendees(data.count);
      } else {
        console.warn(`API returned ${res.status}. Using local mock data.`);
      }
    } catch (e) {
      console.warn('Backend not available locally, using mock count.');
    }
  };

  useEffect(() => {
    fetchAttendees();
    
    // Check local persistence
    const savedRSVP = localStorage.getItem('alden-birthday-rsvp');
    if (savedRSVP) {
      const parsed = JSON.parse(savedRSVP);
      setStatus(parsed.status);
      setName(parsed.name || '');
      setReason(parsed.reason || '');
      setSubmitted(true);
    }
  }, []);

  const handleRSVP = (newStatus) => {
    if (newStatus === 'attending') {
      setStatus('attending');
    } else {
      setStatus('declined');
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      // 1. Try to save to Vercel KV
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, status, reason }),
      });

      if (res.ok) {
        // Refresh count if successful
        fetchAttendees();
      } else {
        throw new Error(`API returned ${res.status}`);
      }
    } catch (e) {
       console.warn('API call failed locally, saving to local storage only.');
       if (status === 'attending') setAttendees(prev => prev + 1);
    } finally {
      setSubmitted(true);
      setLoading(false);
      localStorage.setItem('alden-birthday-rsvp', JSON.stringify({ status, name, reason }));
    }
  };

  return (
    <Box id="rsvp" sx={{ py: 12, backgroundColor: '#1E1E1E' }}>
      <Container maxWidth="sm">
        <Paper 
          elevation={0}
          sx={{ 
            p: { xs: 4, md: 6 }, 
            borderRadius: 6, 
            textAlign: 'center',
            border: '2px solid rgba(45, 90, 39, 0.3)',
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <Typography variant="h2" sx={{ mb: 2, color: '#D4A373' }}>
            Will You Join Us?
          </Typography>
          
          <Box sx={{ mb: 4 }}>
             <Typography variant="h4" sx={{ color: '#2D5A27', fontWeight: 800 }}>
                {attendees} Fossil Hunters Attending!
             </Typography>
          </Box>

          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Stack direction="row" spacing={4} justifyContent="center" sx={{ mb: 4 }}>
                  <Stack alignItems="center">
                    <IconButton 
                      onClick={() => handleRSVP('attending')}
                      sx={{ 
                        width: 80, 
                        height: 80, 
                        backgroundColor: status === 'attending' ? '#2D5A27' : 'rgba(255,255,255,0.05)',
                        color: status === 'attending' ? '#fff' : '#B0B0B0',
                        fontSize: '2rem',
                        '&:hover': { backgroundColor: '#4E8C46' },
                        transition: '0.3s'
                      }}
                    >
                      <ThumbUpIcon />
                    </IconButton>
                    <Typography sx={{ mt: 1, fontWeight: 700 }}>YES!</Typography>
                  </Stack>

                  <Stack alignItems="center">
                    <IconButton 
                      onClick={() => handleRSVP('declined')}
                      sx={{ 
                        width: 80, 
                        height: 80, 
                        backgroundColor: status === 'declined' ? '#D32F2F' : 'rgba(255,255,255,0.05)',
                        color: status === 'declined' ? '#fff' : '#B0B0B0',
                        '&:hover': { backgroundColor: '#B71C1C' },
                        transition: '0.3s'
                      }}
                    >
                      <ThumbDownIcon />
                    </IconButton>
                    <Typography sx={{ mt: 1, fontWeight: 700 }}>REGRRRRETS</Typography>
                  </Stack>
                </Stack>

                <Fade in={!!status}>
                  <Box sx={{ mb: 3 }}>
                    <TextField
                      fullWidth
                      label="Your Name"
                      placeholder="e.g. Explorer John"
                      variant="outlined"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      sx={{ 
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 4,
                          backgroundColor: 'rgba(0,0,0,0.2)'
                        }
                      }}
                    />
                  </Box>
                </Fade>

                <Fade in={status === 'declined'}>
                  <Box sx={{ mb: 4, display: status === 'declined' ? 'block' : 'none' }}>
                    <TextField
                      fullWidth
                      multiline
                      rows={2}
                      label="Reason for Regrets"
                      placeholder="e.g. Busy fighting cavemen"
                      variant="outlined"
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      sx={{ 
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 4,
                          backgroundColor: 'rgba(0,0,0,0.2)'
                        }
                      }}
                    />
                  </Box>
                </Fade>

                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  disabled={!status || !name.trim() || (status === 'declined' && !reason.trim()) || loading}
                  onClick={handleSubmit}
                  sx={{ 
                    py: 2, 
                    fontSize: '1.2rem',
                    boxShadow: '0 8px 16px rgba(0,0,0,0.3)',
                  }}
                >
                  {loading ? "Saving..." : "Submit RSVP"}
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="thanks"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <Alert 
                  severity={status === 'attending' ? "success" : "info"}
                  sx={{ 
                    borderRadius: 4, 
                    py: 2, 
                    px: 3, 
                    fontSize: '1.1rem',
                    '& .MuiAlert-icon': { fontSize: '2rem' }
                  }}
                >
                  {status === 'attending' 
                    ? `Fantastic, ${name}! We'll see you at the dig site!` 
                    : `We'll miss you, ${name}! ${reason ? `We noted: "${reason}"` : ""}`}
                </Alert>
                <Button 
                  sx={{ mt: 4 }} 
                  onClick={() => {
                    localStorage.removeItem('alden-birthday-rsvp');
                    setSubmitted(false);
                    setStatus(null);
                    setName('');
                    setReason('');
                  }}
                >
                  Change RSVP
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </Paper>
      </Container>
    </Box>
  );
};

export default RSVPSection;
