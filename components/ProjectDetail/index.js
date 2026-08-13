'use client';

import React from 'react';
import Image from 'next/image';
import { Accordion, AccordionDetails, AccordionSummary, Box, Button, Chip, Container, Grid, Paper, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import PhoneInTalkIcon from '@mui/icons-material/PhoneInTalk';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import StraightenIcon from '@mui/icons-material/Straighten';
import VerifiedIcon from '@mui/icons-material/Verified';
import DescriptionIcon from '@mui/icons-material/Description';
import Navbar from '@/components/navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import MasterPlan from '@/components/MasterPlan';
import Gallery from '@/components/Gallery';
import Location from '@/components/Location';
import site from '@/data/site';

const infoStyle = { p: 2.5, borderRadius: '6px', border: '1px solid #E7E5E4', backgroundColor: '#FFFFFF', height: '100%' };

export default function ProjectDetail({ project }) {
    const openWhatsApp = () => window.open(`${site.whatsappUrl}?text=${encodeURIComponent(project.whatsappMessage)}`, '_blank');
    const scheduleVisit = () => window.open(`${site.whatsappUrl}?text=${encodeURIComponent(`Hi 10KPlots, I would like to schedule a site visit for ${project.name}.`)}`, '_blank');
    const info = [
        { label: 'Location', value: project.location, icon: <LocationOnIcon /> },
        { label: 'Starting price', value: project.price, icon: <CurrencyRupeeIcon /> },
        { label: 'Plot size', value: project.plotSizes, icon: <StraightenIcon /> },
        { label: 'Registration', value: project.registration, icon: <VerifiedIcon /> },
        { label: 'RERA', value: project.rera, icon: <DescriptionIcon /> },
        { label: 'Approval', value: project.approvals, icon: <VerifiedIcon /> },
    ];
    const faqs = [
        ['How can I check availability?', 'Message us on WhatsApp and our team will share the current availability and plot options.'],
        ['Can I schedule a site visit?', 'Yes. Use the Schedule Site Visit button and our team will help arrange a suitable time.'],
        ['Where can I get the brochure?', 'Ask us on WhatsApp and we will share the brochure and other available project documents.'],
    ];

    return (
        <Box sx={{ minHeight: '100vh', backgroundColor: '#F8F8F6', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <Box component="main" sx={{ flexGrow: 1, pt: { xs: 11, md: 14 } }}>
                <Container maxWidth="xl" sx={{ py: { xs: 5, md: 8 } }}>
                    <Grid container spacing={{ xs: 4, md: 7 }} alignItems="center">
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Chip label={project.status.toUpperCase()} sx={{ mb: 2.5, borderRadius: '4px', backgroundColor: '#C59D5F', color: '#FFFFFF', fontWeight: 700, letterSpacing: '0.12em', fontSize: '0.7rem' }} />
                            <Typography variant="h1" sx={{ color: '#0F172A', fontFamily: '"Poppins", sans-serif', fontWeight: 600, fontSize: { xs: '2.45rem', md: '4rem' }, lineHeight: 1.12, mb: 2 }}>{project.name}</Typography>
                            <Typography sx={{ color: '#C59D5F', fontFamily: '"Inter", sans-serif', fontWeight: 600, fontSize: '1.1rem', mb: 3 }}>{project.location}</Typography>
                            <Typography sx={{ color: '#64748B', fontFamily: '"Inter", sans-serif', fontSize: '1.05rem', lineHeight: 1.8, mb: 4 }}>{project.fullDescription}</Typography>
                            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                                <Button variant="contained" startIcon={<WhatsAppIcon />} onClick={openWhatsApp} sx={{ backgroundColor: '#25D366', color: '#FFFFFF', px: 3, py: 1.6, borderRadius: '4px', '&:hover': { backgroundColor: '#20BA5A' } }}>WhatsApp for More Information</Button>
                                <Button variant="outlined" startIcon={<PhoneInTalkIcon />} onClick={scheduleVisit} sx={{ borderColor: '#C59D5F', color: '#C59D5F', px: 3, py: 1.6, borderRadius: '4px', '&:hover': { borderColor: '#B68A45', color: '#B68A45' } }}>Schedule Site Visit</Button>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}><Box sx={{ position: 'relative', minHeight: { xs: 320, md: 520 }, overflow: 'hidden', borderRadius: '8px', boxShadow: '0 24px 50px -22px rgba(15,23,42,0.45)' }}><Image src={project.image} alt={project.name} fill priority sizes="(max-width: 900px) 100vw, 50vw" style={{ objectFit: 'cover' }} /></Box></Grid>
                    </Grid>
                </Container>

                <Box sx={{ backgroundColor: '#FFFFFF', py: { xs: 8, md: 12 } }}><Container maxWidth="xl"><Typography variant="h2" sx={{ color: '#0F172A', fontFamily: '"Poppins", sans-serif', fontSize: { xs: '2rem', md: '3rem' }, fontWeight: 600, mb: 5 }}>Project at a glance</Typography><Grid container spacing={2}>{info.map((item) => <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.label}><Paper elevation={0} sx={infoStyle}><Box sx={{ color: '#C59D5F', mb: 1 }}>{item.icon}</Box><Typography variant="caption" sx={{ color: '#64748B', fontFamily: '"Inter", sans-serif', letterSpacing: '0.12em', textTransform: 'uppercase' }}>{item.label}</Typography><Typography sx={{ color: '#0F172A', fontFamily: '"Poppins", sans-serif', fontWeight: 600, mt: 0.5, lineHeight: 1.45 }}>{item.value}</Typography></Paper></Grid>)}</Grid></Container></Box>

                <Box sx={{ py: { xs: 8, md: 12 }, backgroundColor: '#F5F5F2' }}><Container maxWidth="xl"><Grid container spacing={5}><Grid size={{ xs: 12, md: 7 }}><Typography variant="overline" sx={{ color: '#C59D5F', fontFamily: '"Inter", sans-serif', fontWeight: 600, letterSpacing: '0.25em' }}>PROJECT HIGHLIGHTS</Typography><Typography variant="h2" sx={{ color: '#0F172A', fontFamily: '"Poppins", sans-serif', fontSize: { xs: '2rem', md: '3rem' }, fontWeight: 600, mt: 1, mb: 2 }}>Designed for an easy site visit</Typography><Typography sx={{ color: '#64748B', fontFamily: '"Inter", sans-serif', lineHeight: 1.8 }}>{project.description}</Typography></Grid><Grid size={{ xs: 12, md: 5 }}><Paper elevation={0} sx={{ p: 4, borderRadius: '6px', border: '1px solid #E7E5E4', backgroundColor: '#FFFFFF' }}><Typography sx={{ color: '#0F172A', fontFamily: '"Poppins", sans-serif', fontWeight: 600, fontSize: '1.3rem', mb: 2 }}>Amenities</Typography>{project.amenities.map((amenity) => <Box key={amenity} sx={{ display: 'flex', gap: 1.25, alignItems: 'center', mb: 1.5 }}><VerifiedIcon sx={{ color: '#C59D5F', fontSize: '1.1rem' }} /><Typography sx={{ color: '#64748B', fontFamily: '"Inter", sans-serif' }}>{amenity}</Typography></Box>)}</Paper></Grid></Grid></Container></Box>

                <MasterPlan />
                <Location />
                <Gallery />
                <Box sx={{ backgroundColor: '#FFFFFF', py: { xs: 8, md: 12 } }}><Container maxWidth="md"><Typography variant="h2" sx={{ color: '#0F172A', fontFamily: '"Poppins", sans-serif', fontSize: { xs: '2rem', md: '3rem' }, fontWeight: 600, mb: 4 }}>Questions about this project?</Typography>{faqs.map(([question, answer]) => <Accordion key={question} elevation={0} sx={{ border: '1px solid #E7E5E4', '&:before': { display: 'none' }, mb: 1.5, borderRadius: '4px !important' }}><AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: '#C59D5F' }} />}><Typography sx={{ color: '#0F172A', fontFamily: '"Poppins", sans-serif', fontWeight: 600 }}>{question}</Typography></AccordionSummary><AccordionDetails><Typography sx={{ color: '#64748B', fontFamily: '"Inter", sans-serif', lineHeight: 1.7 }}>{answer}</Typography></AccordionDetails></Accordion>)}</Container></Box>
                <Box sx={{ backgroundColor: '#0F172A', py: { xs: 8, md: 11 }, textAlign: 'center' }}><Container maxWidth="md"><Typography variant="h2" sx={{ color: '#FFFFFF', fontFamily: '"Poppins", sans-serif', fontWeight: 600, fontSize: { xs: '2rem', md: '3.1rem' }, mb: 2 }}>Interested in this project?</Typography><Typography sx={{ color: '#CBD5E1', fontFamily: '"Inter", sans-serif', lineHeight: 1.8, mb: 4 }}>Talk to our team directly for availability, pricing, and a site visit.</Typography><Button variant="contained" startIcon={<WhatsAppIcon />} onClick={openWhatsApp} sx={{ backgroundColor: '#25D366', color: '#FFFFFF', px: 3.5, py: 1.6, borderRadius: '4px', '&:hover': { backgroundColor: '#20BA5A' } }}>WhatsApp for More Information</Button></Container></Box>
            </Box>
            <Footer />
            <FloatingWhatsApp />
        </Box>
    );
}
