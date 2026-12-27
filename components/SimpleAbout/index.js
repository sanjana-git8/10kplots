'use client';

import React from 'react';
import { Box, Container, Grid, Paper, Typography } from '@mui/material';
import VerifiedIcon from '@mui/icons-material/Verified';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import DescriptionIcon from '@mui/icons-material/Description';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

const reasons = [
    { title: 'Verified Projects', text: 'Clear project details and approvals in one place.', icon: <VerifiedIcon /> },
    { title: 'Growing Locations', text: 'Explore plots in areas with useful connectivity.', icon: <LocationOnIcon /> },
    { title: 'Clear Information', text: 'See the location, approvals, and project status before you decide.', icon: <DescriptionIcon /> },
    { title: 'Direct Support', text: 'Talk to our team directly on WhatsApp.', icon: <WhatsAppIcon /> },
];

export default function SimpleAbout() {
    return (
        <>
            <Box id="about" sx={{ backgroundColor: '#FFFFFF', py: { xs: 6, md: 14 } }}>
                <Container maxWidth="lg">
                    <Typography variant="overline" sx={{ color: '#C59D5F', fontFamily: '"Inter", sans-serif', fontWeight: 600, letterSpacing: '0.3em' }}>ABOUT 10KPLOTS</Typography>
                    <Typography variant="h2" sx={{ color: '#0F172A', fontFamily: '"Poppins", sans-serif', fontSize: { xs: '2.2rem', md: '3.2rem' }, fontWeight: 600, mt: 1, mb: 3 }}>What is 10KPlots?</Typography>
                    <Typography sx={{ maxWidth: 760, color: '#64748B', fontFamily: '"Inter", sans-serif', fontSize: { xs: '1rem', md: '1.15rem' }, lineHeight: 1.9 }}>
                        10KPlots helps people discover and invest in carefully selected plotted developments. We make it easier to understand the project, location, approvals, and investment opportunity before you decide.
                    </Typography>
                </Container>
            </Box>
            <Box id="why-10kplots" sx={{ backgroundColor: '#0F172A', py: { xs: 6, md: 14 } }}>
                <Container maxWidth="xl">
                    <Typography variant="overline" sx={{ color: '#C59D5F', fontFamily: '"Inter", sans-serif', fontWeight: 600, letterSpacing: '0.3em' }}>WHY 10KPLOTS</Typography>
                    <Typography variant="h2" sx={{ color: '#FFFFFF', fontFamily: '"Poppins", sans-serif', fontSize: { xs: '2.2rem', md: '3.2rem' }, fontWeight: 600, mt: 1, mb: 6 }}>Simple details. Direct support.</Typography>
                    <Grid container spacing={3}>{reasons.map((reason) => <Grid size={{ xs: 12, sm: 6, md: 3 }} key={reason.title}><Paper elevation={0} sx={{ height: '100%', p: { xs: 2.5, md: 3.5 }, color: '#FFFFFF', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(197,157,95,0.25)', borderRadius: '6px' }}><Box sx={{ color: '#C59D5F', mb: 2 }}>{reason.icon}</Box><Typography variant="h3" sx={{ fontFamily: '"Poppins", sans-serif', fontWeight: 600, fontSize: '1.2rem', mb: 1.5 }}>{reason.title}</Typography><Typography sx={{ color: '#CBD5E1', fontFamily: '"Inter", sans-serif', lineHeight: 1.7, fontSize: '0.9rem' }}>{reason.text}</Typography></Paper></Grid>)}</Grid>
                </Container>
            </Box>
        </>
    );
}
