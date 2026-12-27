'use client';

import React from 'react';
import { Box, Container, Typography, Grid, Paper, Button } from '@mui/material';
import { motion } from 'framer-motion';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import { projectData } from '@/data/projectData';

export default function WhyInvest() {
    const { whyInvest, contact } = projectData;

    const handleWhatsAppRedirect = () => {
        const message = "Hello, I am interested in residential plots. Please share current plot availability and pricing.";
        const encodedMessage = encodeURIComponent(message);
        const url = `https://wa.me/${contact.whatsapp}?text=${encodedMessage}`;
        window.open(url, '_blank');
    };

    const handleEnquireScroll = () => {
        const target = document.getElementById('contact');
        if (target) {
            const offset = 80;
            const bodyRect = document.body.getBoundingClientRect().top;
            const targetRect = target.getBoundingClientRect().top;
            const targetPosition = targetRect - bodyRect;
            const offsetPosition = targetPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <Box
            id="why-invest"
            sx={{
                backgroundColor: '#F8F8F6', // Luxury Off White background
                py: { xs: 6, md: 16 },
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            {/* Background Decorative Accents */}
            <Box
                sx={{
                    position: 'absolute',
                    top: '-10%',
                    right: '-10%',
                    width: '400px',
                    height: '400px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(197, 157, 95, 0.05) 0%, rgba(255, 255, 255, 0) 70%)',
                    zIndex: 0
                }}
            />
            <Box
                sx={{
                    position: 'absolute',
                    bottom: '-10%',
                    left: '-10%',
                    width: '400px',
                    height: '400px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(15, 23, 42, 0.03) 0%, rgba(255, 255, 255, 0) 70%)',
                    zIndex: 0
                }}
            />

            <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
                
                {/* Heading Panel */}
                <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 10 } }}>
                    <Typography
                        variant="overline"
                        sx={{
                            fontFamily: '"Inter", sans-serif',
                            letterSpacing: '0.3em',
                            color: '#C59D5F',
                            fontWeight: 600,
                            fontSize: '0.85rem',
                            display: 'block',
                            mb: 1.5
                        }}
                    >
                        INVESTMENT OPPORTUNITY
                    </Typography>
                    <Typography
                        variant="h2"
                        sx={{
                            color: '#0F172A',
                            fontSize: { xs: '2rem', sm: '2.5rem', md: '3.25rem' },
                            fontWeight: 600,
                            fontFamily: '"Poppins", sans-serif',
                            lineHeight: 1.2,
                            mb: 3,
                            maxWidth: '800px',
                            mx: 'auto'
                        }}
                    >
                        {whyInvest.title}
                    </Typography>
                    <Box
                        sx={{
                            width: '80px',
                            height: '3px',
                            backgroundColor: '#C59D5F',
                            mx: 'auto',
                            borderRadius: '2px'
                        }}
                    />
                </Box>

                {/* Reasons Grid */}
                <Grid container spacing={{ xs: 2, md: 4 }} sx={{ mb: { xs: 4, md: 10 } }}>
                    {whyInvest.reasons.map((reason, index) => {
                        return (
                            <Grid
                                key={reason.id}
                                size={{ 
                                    xs: 12, 
                                    md: 6, 
                                    lg: 4 
                                }}
                            >
                                <motion.div
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: '-50px' }}
                                    transition={{ duration: 0.8, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                                    style={{ height: '100%' }}
                                >
                                    <Paper
                                        elevation={0}
                                        sx={{
                                            height: '100%',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            justifyContent: 'space-between',
                                            p: { xs: 2.5, sm: 5 },
                                            backgroundColor: '#FFFFFF',
                                            border: '1px solid #EAEAE6',
                                            borderRadius: '12px',
                                            boxShadow: '0 4px 20px rgba(15, 23, 42, 0.02)',
                                            transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                                            '&:hover': {
                                                transform: 'translateY(-6px)',
                                                borderColor: '#C59D5F',
                                                boxShadow: '0 20px 40px -10px rgba(15, 23, 42, 0.08)',
                                                '& .number-box': {
                                                    color: '#C59D5F',
                                                    transform: 'scale(1.1)'
                                                }
                                            }
                                        }}
                                    >
                                        <Box>
                                            {/* Top Row: Number & Badge */}
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                                                <Typography
                                                    className="number-box"
                                                    sx={{
                                                        fontFamily: '"Poppins", sans-serif',
                                                        fontWeight: 800,
                                                        fontSize: '2rem',
                                                        color: 'rgba(197, 157, 95, 0.25)',
                                                        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                                                        lineHeight: 1
                                                    }}
                                                >
                                                    {reason.number}
                                                </Typography>
                                                <Typography
                                                    variant="caption"
                                                    sx={{
                                                        fontFamily: '"Poppins", sans-serif',
                                                        fontWeight: 700,
                                                        color: '#C59D5F',
                                                        backgroundColor: 'rgba(197, 157, 95, 0.05)',
                                                        px: 2,
                                                        py: 0.5,
                                                        borderRadius: '30px',
                                                        fontSize: '0.7rem',
                                                        letterSpacing: '0.08em',
                                                        textTransform: 'uppercase',
                                                        border: '1px solid rgba(197, 157, 95, 0.15)'
                                                    }}
                                                >
                                                    {reason.badge}
                                                </Typography>
                                            </Box>

                                            {/* Reason Title */}
                                            <Typography
                                                variant="h3"
                                                sx={{
                                                    fontSize: { xs: '1.25rem', sm: '1.4rem' },
                                                    fontWeight: 600,
                                                    fontFamily: '"Poppins", sans-serif',
                                                    color: '#0F172A',
                                                    mb: 2,
                                                    lineHeight: 1.3
                                                }}
                                            >
                                                {reason.title}
                                            </Typography>

                                            {/* Reason Description */}
                                            {reason.description && (
                                                <Typography
                                                    variant="body1"
                                                    sx={{
                                                        color: '#64748B',
                                                        fontSize: '0.95rem',
                                                        lineHeight: 1.7,
                                                        mb: reason.bullets ? 2.5 : 0
                                                    }}
                                                >
                                                    {reason.description}
                                                </Typography>
                                            )}

                                            {/* Bullets if any */}
                                            {reason.bullets && (
                                                <Box sx={{ p: 0, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                                                    {reason.bullets.map((bullet, bIdx) => (
                                                        <Box key={bIdx} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                                            <CheckCircleOutlinedIcon sx={{ color: '#C59D5F', fontSize: '1.1rem', mt: '3px', flexShrink: 0 }} />
                                                            <Typography
                                                                variant="body2"
                                                                sx={{
                                                                    fontFamily: '"Inter", sans-serif',
                                                                    color: '#475569',
                                                                    fontSize: '0.9rem',
                                                                    lineHeight: 1.55
                                                                }}
                                                            >
                                                                {bullet}
                                                            </Typography>
                                                        </Box>
                                                    ))}
                                                </Box>
                                            )}
                                        </Box>
                                    </Paper>
                                </motion.div>
                            </Grid>
                        );
                    })}
                </Grid>

            </Container>
        </Box>
    );
}
