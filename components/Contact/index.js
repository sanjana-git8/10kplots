'use client';

import React from 'react';
import { Box, Container, Typography, Button } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import site from '@/data/site';

export default function Contact() {

    const handleWhatsAppChat = () => {
        const encodedMessage = encodeURIComponent('Hello 10KPlots, I am interested in your projects. Please share more details.');
        window.open(`${site.whatsappUrl}?text=${encodedMessage}`, '_blank');
    };

    return (
        <Box
            id="contact"
            sx={{
                backgroundColor: '#0F172A', // Dark elegant background
                py: { xs: 10, md: 14 },
                textAlign: 'center'
            }}
        >
            <Container maxWidth="md">
                <Typography
                    variant="h2"
                    sx={{
                        color: '#FFFFFF',
                        fontFamily: '"Poppins", sans-serif',
                        fontWeight: 600,
                        fontSize: { xs: '2rem', md: '3.1rem' },
                        mb: 2
                    }}
                >
                    Interested in a Project?
                </Typography>
                
                <Typography
                    sx={{
                        color: '#CBD5E1',
                        fontFamily: '"Inter", sans-serif',
                        lineHeight: 1.8,
                        fontSize: '1.1rem',
                        mb: 4
                    }}
                >
                    Talk to us on WhatsApp.
                </Typography>
                
                <Button
                    variant="contained"
                    startIcon={<WhatsAppIcon />}
                    onClick={handleWhatsAppChat}
                    sx={{
                        backgroundColor: '#25D366',
                        color: '#FFFFFF',
                        px: 4,
                        py: 1.8,
                        borderRadius: '4px',
                        fontSize: '1rem',
                        letterSpacing: '0.05em',
                        fontFamily: '"Inter", sans-serif',
                        fontWeight: 600,
                        '&:hover': {
                            backgroundColor: '#20BA5A'
                        }
                    }}
                >
                    WhatsApp Us
                </Button>
            </Container>
        </Box>
    );
}