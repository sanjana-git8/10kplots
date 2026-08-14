'use client';

import React from 'react';
import { Box } from '@mui/material';

// Import our custom premium UI blocks
import Navbar from '@/components/navbar';
import Hero from '@/components/Hero';
import ProjectCards from '@/components/ProjectCards';
import SimpleAbout from '@/components/SimpleAbout';
import WhyInvest from '@/components/WhyInvest';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

export default function Home() {
    return (
        <Box
            sx={{
                position: 'relative',
                minHeight: '100vh',
                width: '100vw',
                overflowX: 'hidden',
                backgroundColor: '#F8F8F6', // Luxury Off White background
                display: 'flex',
                flexDirection: 'column'
            }}
        >
            {/* Premium Navigation Hub */}
            <Navbar />

                <Box component="main" sx={{ flexGrow: 1 }}>
                <Hero />
                <ProjectCards />
                <SimpleAbout />
                <WhyInvest />
                <Contact />
            </Box>

            {/* Structural Minimal Brand Terminus */}
            <Footer />

            {/* Sticky High-intent interactive conversion anchor */}
            <FloatingWhatsApp />
        </Box>
    );
}
