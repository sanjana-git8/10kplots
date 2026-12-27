'use client';

import { Box, Container, Typography } from '@mui/material';
import BuyerChecklist from './BuyerChecklist';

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
            <BuyerChecklist />
        </>
    );
}
