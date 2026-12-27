import { Box } from '@mui/material';

import Navbar from '@/components/navbar';
import PlotFinder from '@/components/PlotFinder';
import { EnquiryProvider } from '@/components/PlotFinder/Enquiry';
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

            <Box component="main" id="home" sx={{ flexGrow: 1 }}>
                <EnquiryProvider>
                    <PlotFinder />
                    <SimpleAbout />
                    <WhyInvest />
                    <Contact />
                </EnquiryProvider>
            </Box>

            <Footer />

            <Box sx={{ display: { xs: 'none', md: 'block' } }}>
                <FloatingWhatsApp />
            </Box>
        </Box>
    );
}
