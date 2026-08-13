'use client';

import React from 'react';
import Image from 'next/image';
import { Box, Button, Card, CardContent, Chip, Container, Grid, Typography } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import Navbar from '@/components/navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { upcomingProjects } from '@/data/upcomingProjectsData';
import site from '@/data/site';

const statusLabel = (status) => {
    if (status === 'Approved') return 'RERA Approved';
    if (status === 'Applied') return 'RERA Applied';
    return 'Coming Soon';
};

export default function UpcomingProjectsPage() {
    const handleInterest = (project) => {
        const message = encodeURIComponent(`Hi 10KPlots, I am interested in ${project.title}. Please share updates and launch details.`);
        window.open(`${site.whatsappUrl}?text=${message}`, '_blank');
    };

    return (
        <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#F8F8F6' }}>
            <Navbar />
            <Box component="main" sx={{ flexGrow: 1, pt: { xs: 12, md: 16 } }}>
                <Box sx={{ backgroundColor: '#0F172A', py: { xs: 9, md: 12 }, textAlign: 'center' }}>
                    <Container maxWidth="md">
                        <Typography variant="overline" sx={{ color: '#C59D5F', fontFamily: '"Inter", sans-serif', fontWeight: 600, letterSpacing: '0.32em' }}>WHAT IS NEXT</Typography>
                        <Typography variant="h1" sx={{ color: '#FFFFFF', fontFamily: '"Poppins", sans-serif', fontSize: { xs: '2.5rem', md: '4rem' }, fontWeight: 600, mt: 1.5, mb: 2 }}>Upcoming Projects</Typography>
                        <Typography sx={{ color: '#CBD5E1', fontFamily: '"Inter", sans-serif', fontSize: { xs: '1rem', md: '1.15rem' }, lineHeight: 1.8 }}>Explore upcoming plotted developments and ask our team for the latest launch information.</Typography>
                    </Container>
                </Box>
                <Container maxWidth="xl" sx={{ py: { xs: 7, md: 12 } }}>
                    <Grid container spacing={4}>{upcomingProjects.map((project) => <Grid size={{ xs: 12, md: 6, lg: 4 }} key={project.id}><Card elevation={0} sx={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden', borderRadius: '8px', border: '1px solid #E7E5E4', backgroundColor: '#FFFFFF' }}><Box sx={{ position: 'relative', minHeight: 240 }}><Image src={project.image} alt={project.title} fill sizes="(max-width: 900px) 100vw, 33vw" style={{ objectFit: 'cover' }} /><Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 45%, rgba(15,23,42,0.55))' }} /><Chip label={statusLabel(project.reraStatus).toUpperCase()} sx={{ position: 'absolute', top: 18, left: 18, borderRadius: '4px', backgroundColor: '#C59D5F', color: '#FFFFFF', fontWeight: 700, fontSize: '0.68rem', letterSpacing: '0.08em' }} /></Box><CardContent sx={{ p: 3.5, display: 'flex', flexDirection: 'column', flexGrow: 1 }}><Typography variant="h2" sx={{ color: '#0F172A', fontFamily: '"Poppins", sans-serif', fontSize: '1.5rem', fontWeight: 600, lineHeight: 1.25, mb: 1.25 }}>{project.title}</Typography><Box sx={{ display: 'flex', gap: 1, color: '#C59D5F', mb: 2 }}><LocationOnIcon fontSize="small" /><Typography variant="body2" sx={{ fontFamily: '"Inter", sans-serif', fontWeight: 600 }}>{project.location}</Typography></Box><Typography sx={{ color: '#64748B', fontFamily: '"Inter", sans-serif', lineHeight: 1.7, fontSize: '0.92rem', mb: 3 }}>{project.highlights}</Typography><Box sx={{ display: 'flex', gap: 1, alignItems: 'center', color: '#64748B', mb: 3 }}><CalendarMonthIcon sx={{ color: '#C59D5F', fontSize: '1.1rem' }} /><Typography variant="body2" sx={{ fontFamily: '"Inter", sans-serif' }}>Expected launch: {project.expectedLaunch}</Typography></Box><Typography variant="caption" sx={{ color: '#64748B', fontFamily: '"Inter", sans-serif', letterSpacing: '0.08em', mb: 3 }}>STATUS: {statusLabel(project.reraStatus)}</Typography><Button variant="contained" startIcon={<WhatsAppIcon />} onClick={() => handleInterest(project)} sx={{ mt: 'auto', alignSelf: 'flex-start', backgroundColor: '#25D366', color: '#FFFFFF', borderRadius: '4px', px: 2.5, py: 1.2, '&:hover': { backgroundColor: '#20BA5A' } }}>I am Interested</Button></CardContent></Card></Grid>)}</Grid>
                </Container>
            </Box>
            <Footer />
            <FloatingWhatsApp />
        </Box>
    );
}
