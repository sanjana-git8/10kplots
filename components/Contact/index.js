'use client';

import { Box, Container, Typography } from '@mui/material';
import { Actions } from '@/components/PlotFinder/Enquiry';

export default function Contact() {
    return <Box id="contact" sx={{ backgroundColor: '#F8F8F6', color: '#0F172A', py: { xs: 8, md: 11 }, textAlign: 'center' }}>
        <Container maxWidth="md">
            <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' }, mb: 2 }}>Interested in a project?</Typography>
            <Typography>Share your requirements with our team or leave a voice message.</Typography>
            <Actions contact />
        </Container>
    </Box>;
}
