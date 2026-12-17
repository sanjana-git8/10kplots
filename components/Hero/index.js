import { Box, Button, Container, Typography } from '@mui/material';

export default function Hero() {
    return (
        <Box
            id="home"
            className="tenk-hero-wrap"
            sx={{
                position: 'relative',
                minHeight: { xs: '680px', md: '760px' },
                height: '88svh',
                maxHeight: '920px',
                overflow: 'hidden',
                backgroundColor: '#0F172A',
            }}
        >
            <Box
                sx={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(90deg, rgba(15,23,42,0.78) 0%, rgba(15,23,42,0.42) 58%, rgba(15,23,42,0.08) 100%), linear-gradient(0deg, rgba(15,23,42,0.45), transparent 55%)',
                }}
            />
            <Container
                maxWidth="xl"
                className="tenk-hero-copy"
                sx={{
                    position: 'relative',
                    zIndex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    minHeight: '100%',
                    pt: { xs: 12, md: 8 },
                    pb: 8,
                }}
            >
                <Box sx={{ maxWidth: 700 }}>
                    <Typography
                        component="p"
                        sx={{
                            color: '#E8C994',
                            fontFamily: '"Inter", sans-serif',
                            fontSize: { xs: '0.8rem', md: '0.9rem' },
                            fontWeight: 600,
                            letterSpacing: '0.14em',
                            textTransform: 'uppercase',
                            mb: 2,
                        }}
                    >
                        Find a place to call your own
                    </Typography>
                    <Typography
                        component="h1"
                        sx={{
                            color: '#FFFFFF',
                            fontFamily: '"Poppins", sans-serif',
                            fontWeight: 600,
                            fontSize: { xs: '2.7rem', sm: '3.8rem', md: '5rem' },
                            lineHeight: 1.08,
                            mb: 2,
                            textShadow: '0 4px 24px rgba(0,0,0,0.3)',
                        }}
                    >
                        10KPlots
                    </Typography>
                    <Typography
                        sx={{
                            color: '#F1F5F9',
                            fontFamily: '"Inter", sans-serif',
                            fontSize: { xs: '1.05rem', md: '1.25rem' },
                            lineHeight: 1.7,
                            maxWidth: 580,
                            mb: 1,
                        }}
                    >
                        Tell us where you want to buy a residential plot.
                    </Typography>
                    <Typography
                        sx={{
                            color: '#E2E8F0',
                            fontFamily: '"Inter", sans-serif',
                            fontSize: { xs: '0.95rem', md: '1.05rem' },
                            lineHeight: 1.7,
                            maxWidth: 580,
                            mb: 4,
                        }}
                    >
                        Share your preferred plot size and budget with our team.
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
                        <Button
                            href="#plot-finder"
                            variant="contained"
                            color="secondary"
                            sx={{ px: 3, py: 1.5, color: '#FFFFFF', borderRadius: '4px' }}
                        >
                            Find your plot
                        </Button>
                        <Button
                            href="#contact"
                            variant="outlined"
                            sx={{
                                px: 3,
                                py: 1.5,
                                color: '#FFFFFF',
                                borderColor: 'rgba(255,255,255,0.65)',
                                borderRadius: '4px',
                                '&:hover': { borderColor: '#FFFFFF', backgroundColor: 'rgba(255,255,255,0.1)' },
                            }}
                        >
                            Contact us
                        </Button>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}
