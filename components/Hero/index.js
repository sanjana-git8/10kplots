'use client';

import React from 'react';
import Image from 'next/image';
import { Box, Container, Typography, Button, Grid } from '@mui/material';
import { motion } from 'framer-motion';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { projectData } from '@/data/projectData';
import site from '@/data/site';

export default function Hero() {
    const { hero } = projectData;

    const handleExploreClick = () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const handleWhatsAppClick = () => {
        const message = encodeURIComponent('Hi 10KPlots, I would like to know more about your available projects.');
        window.open(`${site.whatsappUrl}?text=${message}`, '_blank');
    };

    return (
        <Box
            id="home"
            sx={{
                position: 'relative',
                minHeight: { xs: 'auto', md: '82vh' },
                width: '100vw',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                overflow: 'hidden',
                backgroundColor: '#FFFFFF',
                pt: { xs: 12, md: 16 },
                pb: { xs: 8, md: 12 }
            }}
        >
            {/* Main Container Workspace */}
            <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 3, flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <Grid container spacing={{ xs: 6, md: 8 }} sx={{ alignItems: 'center', mb: 6, mt: { xs: 2, md: 4 } }}>
                    
                    {/* Left Column: Premium Brand Text */}
                    <Grid size={{ xs: 12, md: 7 }}>
                        <Box>
                            {/* Animated Accent Line & Tagline */}
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: '40px' }}
                                    transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                    style={{ height: '1px', backgroundColor: '#C59D5F' }}
                                />
                                <Typography
                                    variant="overline"
                                    sx={{
                                        fontFamily: '"Inter", sans-serif',
                                        letterSpacing: '0.4em',
                                        color: '#C59D5F',
                                        fontWeight: 600,
                                        fontSize: { xs: '0.75rem', sm: '0.85rem' }
                                    }}
                                >
                                    10KPLOTS PROJECTS
                                </Typography>
                            </Box>

                            {/* Hero Main Heading */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <Typography
                                    variant="h1"
                                    sx={{
                                        color: '#0F172A',
                                        fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem', lg: '5rem' },
                                        lineHeight: 1.1,
                                        fontWeight: 700,
                                        mb: 3,
                                        fontFamily: '"Poppins", sans-serif'
                                    }}
                                >
                                    Find a Plot.<br />Build Your Future.
                                </Typography>
                            </motion.div>

                            {/* Subtitle Presentation */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <Typography
                                    variant="body1"
                                    sx={{
                                        color: '#64748B',
                                        fontSize: { xs: '1rem', sm: '1.15rem', md: '1.25rem' },
                                        fontWeight: 300,
                                        mb: 6,
                                        fontFamily: '"Inter", sans-serif',
                                        lineHeight: 1.8
                                    }}
                                >
                                    Explore carefully selected plotted developments in growing locations.
                                </Typography>
                            </motion.div>

                            {/* Luxury CTA Action Trigger */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 1, delay: 0.6 }}
                            >
                                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                                    <Button variant="contained" color="secondary" onClick={handleExploreClick} endIcon={<ArrowForwardIcon />} sx={{ padding: '18px 32px', fontSize: '0.8rem', letterSpacing: '0.15em', borderRadius: '4px', color: '#FFFFFF' }}>View Projects</Button>
                                    <Button variant="outlined" onClick={handleWhatsAppClick} startIcon={<WhatsAppIcon />} sx={{ padding: '18px 28px', fontSize: '0.8rem', letterSpacing: '0.15em', borderRadius: '4px', borderColor: '#C59D5F', color: '#C59D5F', '&:hover': { borderColor: '#B68A45', backgroundColor: '#B68A45', color: '#FFFFFF' } }}>WhatsApp Us</Button>
                                </Box>
                            </motion.div>
                        </Box>
                    </Grid>

                    {/* Right Column: Hero Banner Image Showcase */}
                    <Grid size={{ xs: 12, md: 5 }} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            style={{ width: '100%' }}
                        >
                            <Box
                                sx={{
                                    position: 'relative',
                                    width: '100%',
                                    aspectRatio: { xs: '16/10', md: '4/3' },
                                    borderRadius: '8px',
                                    overflow: 'hidden',
                                    border: '1px solid rgba(197, 157, 95, 0.25)',
                                    boxShadow: '0 20px 40px -15px rgba(0, 0, 0, 0.6)'
                                }}
                            >
                                <Image
                                    src={hero.bgImage}
                                    alt="Cinematic entryway to premium plotted development"
                                    title="Snycon United Serenity - Grand Entryway Gate"
                                    fill
                                    quality={90}
                                    priority
                                    style={{
                                        objectFit: "cover"
                                    }}
                                />
                            </Box>
                        </motion.div>
                    </Grid>

                </Grid>



            </Container>
        </Box>
    );
}
