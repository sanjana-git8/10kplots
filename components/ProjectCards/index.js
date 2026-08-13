'use client';

import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Box, Button, Card, CardContent, Chip, Container, Grid, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import VerifiedIcon from '@mui/icons-material/Verified';
import { projects } from '@/data/projects';

export default function ProjectCards() {
    const router = useRouter();

    return (
        <Box id="projects" sx={{ backgroundColor: '#F5F5F2', py: { xs: 10, md: 16 } }}>
            <Container maxWidth="xl">
                <Box sx={{ maxWidth: 680, mb: { xs: 5, md: 7 } }}>
                    <Typography variant="overline" sx={{ color: '#C59D5F', fontFamily: '"Inter", sans-serif', fontWeight: 600, letterSpacing: '0.3em' }}>
                        EXPLORE 10KPLOTS
                    </Typography>
                    <Typography variant="h2" sx={{ color: '#0F172A', fontFamily: '"Poppins", sans-serif', fontSize: { xs: '2.3rem', md: '3.5rem' }, fontWeight: 600, mt: 1, mb: 2 }}>
                        Our Projects
                    </Typography>
                    <Typography sx={{ color: '#64748B', fontFamily: '"Inter", sans-serif', fontSize: { xs: '1rem', md: '1.1rem' }, lineHeight: 1.8 }}>
                        Explore our current and upcoming plotted developments.
                    </Typography>
                </Box>

                <Grid container spacing={4}>
                    {projects.map((project) => (
                        <Grid size={{ xs: 12 }} key={project.slug}>
                            <Card elevation={0} sx={{ borderRadius: '8px', overflow: 'hidden', border: '1px solid #E7E5E4', backgroundColor: '#FFFFFF' }}>
                                <Grid container>
                                    <Grid size={{ xs: 12, md: 7 }}>
                                        <Box onClick={() => router.push(`/projects/${project.slug}`)} sx={{ position: 'relative', minHeight: { xs: 280, md: 470 }, cursor: 'pointer' }}>
                                            <Image src={project.image} alt={project.name} fill sizes="(max-width: 900px) 100vw, 65vw" style={{ objectFit: 'cover' }} />
                                            <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(15,23,42,0.05) 30%, rgba(15,23,42,0.72) 100%)' }} />
                                            <Chip label={project.status.toUpperCase()} sx={{ position: 'absolute', top: 24, left: 24, borderRadius: '4px', backgroundColor: '#C59D5F', color: '#FFFFFF', fontFamily: '"Inter", sans-serif', fontWeight: 700, letterSpacing: '0.12em', fontSize: '0.7rem' }} />
                                        </Box>
                                    </Grid>
                                    <Grid size={{ xs: 12, md: 5 }} sx={{ display: 'flex' }}>
                                        <CardContent sx={{ p: { xs: 4, md: 5 }, display: 'flex', flexDirection: 'column', justifyContent: 'center', width: '100%' }}>
                                            <Typography variant="h3" sx={{ fontFamily: '"Poppins", sans-serif', color: '#0F172A', fontWeight: 600, fontSize: { xs: '1.7rem', md: '2.1rem' }, lineHeight: 1.2, mb: 2 }}>
                                                {project.name}
                                            </Typography>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#C59D5F', mb: 2 }}>
                                                <LocationOnIcon fontSize="small" />
                                                <Typography sx={{ fontFamily: '"Inter", sans-serif', fontWeight: 600 }}>{project.location}</Typography>
                                            </Box>
                                            <Typography sx={{ color: '#64748B', fontFamily: '"Inter", sans-serif', lineHeight: 1.7, mb: 3 }}>
                                                {project.description}
                                            </Typography>
                                            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 4 }}>
                                                <Box><Typography variant="caption" sx={{ color: '#64748B', letterSpacing: '0.1em' }}>STARTING PRICE</Typography><Typography sx={{ color: '#0F172A', fontWeight: 700, fontFamily: '"Poppins", sans-serif' }}>{project.price}</Typography></Box>
                                                <Box><Typography variant="caption" sx={{ color: '#64748B', letterSpacing: '0.1em' }}>STATUS</Typography><Typography sx={{ color: '#0F172A', fontWeight: 700, fontFamily: '"Poppins", sans-serif' }}>{project.registration}</Typography></Box>
                                            </Box>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#64748B', mb: 4 }}><VerifiedIcon sx={{ color: '#C59D5F', fontSize: '1.1rem' }} /><Typography variant="body2">{project.approvals}</Typography></Box>
                                            <Button variant="contained" color="secondary" endIcon={<ArrowForwardIcon />} onClick={() => router.push(`/projects/${project.slug}`)} sx={{ alignSelf: 'flex-start', color: '#FFFFFF', px: 3, py: 1.5, borderRadius: '4px', letterSpacing: '0.12em', fontSize: '0.78rem' }}>
                                                View Project
                                            </Button>
                                        </CardContent>
                                    </Grid>
                                </Grid>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
}
