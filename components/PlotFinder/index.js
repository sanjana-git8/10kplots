'use client';

import React, { useState } from 'react';
import { Box, Button, Chip, Container, MenuItem, Paper, TextField, Typography } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Link from 'next/link';
import site from '@/data/site';
import { projects } from '@/data/projects';

const locations = [
    'Bangalore East',
    'Bangalore Centre',
    'Hoskote',
    'Malur',
    'Kolar',
    'Bangalore North',
];

const getPlotArea = (plotSize) => {
    const dimensions = plotSize.match(/^(\d+)\s*[×x]\s*(\d+)$/i);
    return dimensions ? Number(dimensions[1]) * Number(dimensions[2]) : null;
};

const plotAreas = [...new Set(projects.flatMap((project) => project.plotSizes.map(getPlotArea)).filter(Boolean))].sort((a, b) => a - b);

export default function PlotFinder() {
    const [criteria, setCriteria] = useState({ location: '', area: '', budget: '' });
    const [hasSearched, setHasSearched] = useState(false);

    const matchingProjects = hasSearched
        ? projects.filter((project) => (
            (!criteria.location || project.searchLocation === criteria.location)
            && (!criteria.area || project.plotSizes.some((size) => getPlotArea(size) === Number(criteria.area)))
        ))
        : [];

    const updateCriteria = (field) => (event) => {
        setCriteria((current) => ({ ...current, [field]: event.target.value }));
    };

    const openWhatsApp = (projectName) => {
        const message = [
            `Hi 10KPlots, I'm looking for ${projectName ? `a plot at ${projectName}` : 'a plot'}.`,
            `Preferred location: ${criteria.location || 'Any listed location'}.`,
            `Plot size: ${criteria.area ? `${criteria.area} sq. ft.` : 'Any size'}.`,
            `Budget: ${criteria.budget ? `₹${criteria.budget} lakhs` : 'Please share current prices'}.`,
            'Please share current availability and pricing.',
        ].join(' ');

        window.open(`${site.whatsappUrl}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    };

    return (
        <Box id="plot-finder" className="tenk-plot-finder" sx={{ py: { xs: 7, md: 10 }, backgroundColor: '#FFFFFF' }}>
            <Container maxWidth="lg">
                <Box sx={{ maxWidth: 700, mb: 4 }}>
                    <Typography sx={{ color: '#A77C3E', fontFamily: '"Inter", sans-serif', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', fontSize: '0.8rem' }}>
                        A simpler way to start
                    </Typography>
                    <Typography component="h2" sx={{ color: '#0F172A', fontFamily: '"Poppins", sans-serif', fontWeight: 600, fontSize: { xs: '2rem', md: '2.8rem' }, mt: 1, mb: 1.5 }}>
                        Find a plot that fits
                    </Typography>
                    <Typography sx={{ color: '#64748B', fontFamily: '"Inter", sans-serif', lineHeight: 1.75 }}>
                        Choose your preferred location, plot size and budget. We’ll confirm current prices and availability with you.
                    </Typography>
                </Box>

                <Paper elevation={0} sx={{ p: { xs: 2, sm: 3, md: 4 }, border: '1px solid #E7E5E4', borderRadius: '8px', boxShadow: '0 16px 40px rgba(15,23,42,0.06)' }}>
                    <Box
                        component="form"
                        onSubmit={(event) => {
                            event.preventDefault();
                            setHasSearched(true);
                        }}
                        sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1.1fr 1fr 1fr auto' }, gap: 2, alignItems: 'start' }}
                    >
                        <TextField select fullWidth label="Preferred location" value={criteria.location} onChange={updateCriteria('location')}>
                            <MenuItem value="">Any location</MenuItem>
                            {locations.map((location) => <MenuItem key={location} value={location}>{location}</MenuItem>)}
                        </TextField>
                        <TextField select fullWidth label="Plot size" value={criteria.area} onChange={updateCriteria('area')}>
                            <MenuItem value="">Any size</MenuItem>
                            {plotAreas.map((area) => <MenuItem key={area} value={area}>{area.toLocaleString('en-IN')} sq. ft.</MenuItem>)}
                        </TextField>
                        <TextField
                            fullWidth
                            type="number"
                            label="Your budget (₹ lakhs)"
                            value={criteria.budget}
                            onChange={updateCriteria('budget')}
                            slotProps={{ htmlInput: { min: 0, step: 1 } }}
                            helperText="We’ll check current prices against it."
                        />
                        <Button type="submit" variant="contained" color="secondary" endIcon={<ArrowForwardIcon />} sx={{ minHeight: 56, px: 3, color: '#FFFFFF', whiteSpace: 'nowrap' }}>
                            Find plots
                        </Button>
                    </Box>
                </Paper>

                {hasSearched && (
                    <Box aria-live="polite" sx={{ mt: 3 }}>
                        {matchingProjects.length > 0 ? matchingProjects.map((project) => {
                            const matchingSizes = project.plotSizes.filter((size) => !criteria.area || getPlotArea(size) === Number(criteria.area));

                            return (
                                <Paper key={project.slug} elevation={0} sx={{ p: { xs: 2.5, md: 3 }, border: '1px solid #E7E5E4', borderRadius: '8px' }}>
                                    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', gap: 2 }}>
                                        <Box>
                                            <Typography component="h3" sx={{ color: '#0F172A', fontFamily: '"Poppins", sans-serif', fontWeight: 600, fontSize: '1.3rem' }}>
                                                {project.name}
                                            </Typography>
                                            <Typography sx={{ color: '#64748B', mt: 0.5 }}>{project.location}</Typography>
                                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1.5 }}>
                                                {matchingSizes.map((size) => (
                                                    <Chip
                                                        key={size}
                                                        label={getPlotArea(size) ? `${size} (${getPlotArea(size).toLocaleString('en-IN')} sq. ft.)` : size}
                                                        size="small"
                                                        sx={{ backgroundColor: '#F5F5F2' }}
                                                    />
                                                ))}
                                            </Box>
                                            <Typography sx={{ color: '#64748B', fontSize: '0.9rem', mt: 1.5 }}>
                                                Price on request — we’ll confirm current rates and check them against your budget.
                                            </Typography>
                                        </Box>
                                        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: { sm: 'center' }, gap: 1.5 }}>
                                            <Button component={Link} href={`/projects/${project.slug}`} variant="outlined" sx={{ whiteSpace: 'nowrap' }}>
                                                Project details
                                            </Button>
                                            <Button onClick={() => openWhatsApp(project.name)} variant="contained" startIcon={<WhatsAppIcon />} sx={{ backgroundColor: '#25D366', color: '#FFFFFF', whiteSpace: 'nowrap', '&:hover': { backgroundColor: '#20BA5A' } }}>
                                                Check price
                                            </Button>
                                        </Box>
                                    </Box>
                                </Paper>
                            );
                        }) : (
                            <Paper elevation={0} sx={{ p: { xs: 2.5, md: 3 }, border: '1px solid #E7E5E4', borderRadius: '8px' }}>
                                <Typography sx={{ color: '#0F172A', fontFamily: '"Poppins", sans-serif', fontWeight: 600, fontSize: '1.15rem' }}>
                                    No listed project matches those preferences just yet.
                                </Typography>
                                <Typography sx={{ color: '#64748B', mt: 0.75, mb: 2 }}>
                                    Send us what you’re looking for and our team can help check your options.
                                </Typography>
                                <Button onClick={() => openWhatsApp()} variant="contained" startIcon={<WhatsAppIcon />} sx={{ backgroundColor: '#25D366', color: '#FFFFFF', '&:hover': { backgroundColor: '#20BA5A' } }}>
                                    Ask our team
                                </Button>
                            </Paper>
                        )}
                    </Box>
                )}
            </Container>
        </Box>
    );
}
