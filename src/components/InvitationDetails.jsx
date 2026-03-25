import React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, Divider } from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { motion } from 'framer-motion';

const details = [
  {
    icon: <CalendarTodayIcon sx={{ fontSize: 40, color: '#D4A373' }} />,
    title: 'Date',
    content: 'September 15, 2026',
  },
  {
    icon: <AccessTimeIcon sx={{ fontSize: 40, color: '#D4A373' }} />,
    title: 'Time',
    content: '2:00 PM - 5:00 PM',
  },
  {
    icon: <LocationOnIcon sx={{ fontSize: 40, color: '#D4A373' }} />,
    title: 'Location',
    content: "Dino World Adventure (Alden's Backyard)",
  },
];

const InvitationDetails = () => {
  return (
    <Box sx={{ py: 10, background: '#121212' }}>
      <Container maxWidth="md">
        <Typography
          variant="h2"
          textAlign="center"
          sx={{ mb: 6, color: '#2D5A27' }}
        >
          Party Details
        </Typography>
        <Grid container spacing={4}>
          {details.map((item, index) => (
            <Grid item xs={12} md={4} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
              >
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    p: 3,
                    transition: '0.3s',
                    '&:hover': {
                      borderColor: '#D4A373',
                      transform: 'translateY(-10px)',
                    },
                  }}
                >
                  <Box sx={{ mb: 2 }}>{item.icon}</Box>
                  <Typography variant="h5" sx={{ mb: 1, fontWeight: 700 }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {item.content}
                  </Typography>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
        
        <Box sx={{ mt: 8, p: 4, borderRadius: 4, backgroundColor: 'rgba(45, 90, 39, 0.1)', border: '1px dashed #2D5A27' }}>
             <Typography variant="h6" align="center" sx={{ fontStyle: 'italic', color: '#B0B0B0' }}>
                "Join us for a prehistoric adventure filled with snacks, games, and massive dinosaur fun! Don't forget to bring your explorer's hat!"
             </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default InvitationDetails;
