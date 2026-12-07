'use client';

import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Box, Button, Card, CardContent, Container, Grid, Typography, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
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
                        One carefully selected project, with clear details on plot sizes, approvals and location.
                    </Typography>
                </Box>

                <Grid container spacing={4} sx={{ justifyContent: 'center' }}>
                    {projects.map((project) => (
                        <Grid size={{ xs: 12, sm: 10, md: 8, lg: 6 }} key={project.slug}>
                            <Card className="tenk-project-card" elevation={0} sx={{ borderRadius: '8px', overflow: 'hidden', border: '1px solid #E7E5E4', backgroundColor: '#FFFFFF', height: '100%', display: 'flex', flexDirection: 'column' }}>
                                <Box onClick={() => router.push(`/projects/${project.slug}`)} sx={{ position: 'relative', minHeight: 260, cursor: 'pointer' }}>
                                    <Image src={project.image} alt={project.name} fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw" style={{ objectFit: 'cover' }} />
                                    <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(15,23,42,0.05) 30%, rgba(15,23,42,0.72) 100%)' }} />
                                </Box>
                                <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                                    <Typography variant="h3" sx={{ fontFamily: '"Poppins", sans-serif', color: '#0F172A', fontWeight: 600, fontSize: '1.5rem', lineHeight: 1.3, mb: project.type ? 0.5 : 1.5 }}>
                                        {project.name}
                                    </Typography>
                                    {project.type && (
                                        <Typography sx={{ fontFamily: '"Inter", sans-serif', color: '#64748B', fontWeight: 500, fontSize: '0.85rem', mb: 1.5 }}>
                                            {project.type}
                                        </Typography>
                                    )}
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#C59D5F', mb: 2 }}>
                                        <LocationOnIcon fontSize="small" />
                                        <Typography sx={{ fontFamily: '"Inter", sans-serif', fontWeight: 600, fontSize: '0.95rem' }}>{project.location}</Typography>
                                    </Box>
                                    
                                    <List disablePadding sx={{ mb: 3, flexGrow: 1 }}>
                                        {project.highlights && project.highlights.map((highlight, index) => (
                                            <ListItem key={index} disableGutters sx={{ py: 0.5 }}>
                                                <ListItemIcon sx={{ minWidth: 24 }}>
                                                    <FiberManualRecordIcon sx={{ fontSize: '6px', color: '#64748B' }} />
                                                </ListItemIcon>
                                                <ListItemText 
                                                    primary={highlight} 
                                                    slotProps={{ primary: { sx: { color: '#64748B', fontFamily: '"Inter", sans-serif', fontSize: '0.9rem' } } }}
                                                />
                                            </ListItem>
                                        ))}
                                    </List>
                                    
                                    <Button variant="contained" color="secondary" endIcon={<ArrowForwardIcon />} onClick={() => router.push(`/projects/${project.slug}`)} sx={{ width: '100%', color: '#FFFFFF', py: 1.5, borderRadius: '4px', letterSpacing: '0.12em', fontSize: '0.78rem' }}>
                                        View Project
                                    </Button>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
}
