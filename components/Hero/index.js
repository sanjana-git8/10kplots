'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { Box, IconButton } from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, Keyboard } from 'swiper/modules';
import { projects } from '@/data/projects';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// Hero uses its own image pick + crop focus per project — the card/detail
// image (project.image) is chosen for a different context (some are
// portrait, some carry printed marketing text) and doesn't always suit a
// full-bleed cinematic background.
const heroOverrides = {
    'snycon-united-serenity': { image: '/Snycon United Serenity/gallery-1.avif', focal: 'center 40%' },
    'snycon-green-avenue': { image: '/Snycon_Green_Avenue/g-3.jpeg', focal: 'center' },
    'snycon-green-woods': { focal: 'center 46%' },
    'rubricon-greens': { focal: 'center' },
    'eden-gardenia': { focal: 'center 55%' },
    'raksha-homes': { focal: 'center 38%' },
};

const slides = projects.map((project) => {
    const override = heroOverrides[project.slug] || {};
    return {
        slug: project.slug,
        image: override.image || project.image,
        focal: override.focal || 'center',
        name: project.name,
        location: project.location,
    };
});

export default function Hero() {
    const prevRef = useRef(null);
    const nextRef = useRef(null);

    return (
        <Box id="home" className="tenk-hero-wrap" sx={{ position: 'relative', width: '100vw', overflow: 'hidden', backgroundColor: '#0F172A' }}>
            <Swiper
                className="tenk-hero-swiper"
                modules={[Autoplay, Pagination, Navigation, Keyboard]}
                speed={1000}
                loop
                autoplay={{ delay: 5500, disableOnInteraction: true }}
                keyboard={{ enabled: true }}
                pagination={{ clickable: true }}
                navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
                onBeforeInit={(swiper) => {
                    swiper.params.navigation.prevEl = prevRef.current;
                    swiper.params.navigation.nextEl = nextRef.current;
                }}
            >
                {slides.map((slide, idx) => (
                    <SwiperSlide key={slide.slug}>
                        <Box sx={{ position: 'relative', width: '100%', height: '100%' }}>
                            {/* Full-bleed project image */}
                            <Image
                                src={slide.image}
                                alt={`${slide.name} - ${slide.location}`}
                                fill
                                priority={idx === 0}
                                loading={idx === 0 ? undefined : 'eager'}
                                quality={90}
                                sizes="100vw"
                                className="tenk-hero-kenburns"
                                style={{ objectFit: 'cover', objectPosition: slide.focal }}
                            />

                            {/* Subtle dark gradient — stronger behind the left-side text and screen edges */}
                            <Box
                                sx={{
                                    position: 'absolute',
                                    inset: 0,
                                    background: `linear-gradient(90deg, rgba(15,23,42,0.68) 0%, rgba(15,23,42,0.32) 42%, rgba(15,23,42,0.05) 65%, rgba(15,23,42,0.15) 100%),
                                                 linear-gradient(180deg, rgba(15,23,42,0.4) 0%, rgba(15,23,42,0) 25%, rgba(15,23,42,0) 65%, rgba(15,23,42,0.6) 100%)`,
                                    pointerEvents: 'none',
                                }}
                            />

                            {/* Project name + location — consistent position, left side */}
                            <Box
                                sx={{
                                    position: 'absolute',
                                    top: { xs: '30%', md: '42%' },
                                    left: { xs: '6%', md: '8%' },
                                    transform: 'translateY(-50%)',
                                    maxWidth: { xs: '88%', sm: '520px', md: '620px' },
                                    textAlign: 'left',
                                }}
                            >
                                <Box
                                    component="h1"
                                    sx={{
                                        m: 0,
                                        color: '#FFFFFF',
                                        fontFamily: '"Poppins", sans-serif',
                                        fontWeight: 600,
                                        textTransform: 'uppercase',
                                        letterSpacing: { xs: '0.01em', md: '0.02em' },
                                        fontSize: { xs: '1.9rem', sm: '2.5rem', md: '3.1rem', lg: '3.5rem' },
                                        lineHeight: 1.15,
                                        textShadow: '0 4px 24px rgba(0,0,0,0.4)',
                                    }}
                                >
                                    {slide.name}
                                </Box>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mt: { xs: 1.25, md: 2 } }}>
                                    <LocationOnIcon sx={{ color: '#C59D5F', fontSize: { xs: '1.1rem', md: '1.35rem' } }} />
                                    <Box
                                        component="p"
                                        sx={{
                                            m: 0,
                                            color: '#C59D5F',
                                            fontFamily: '"Inter", sans-serif',
                                            fontWeight: 500,
                                            letterSpacing: '0.06em',
                                            fontSize: { xs: '0.95rem', sm: '1.1rem', md: '1.25rem' },
                                            textShadow: '0 2px 16px rgba(0,0,0,0.4)',
                                        }}
                                    >
                                        {slide.location}
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                    </SwiperSlide>
                ))}

                {/* Minimal navigation arrows */}
                <IconButton
                    ref={prevRef}
                    aria-label="Previous project"
                    sx={{
                        display: { xs: 'none', sm: 'flex' },
                        position: 'absolute',
                        left: { sm: 16, md: 32 },
                        top: '50%',
                        transform: 'translateY(-50%)',
                        zIndex: 5,
                        color: '#FFFFFF',
                        border: '1px solid rgba(248, 250, 252, 0.2)',
                        backgroundColor: 'rgba(15, 23, 42, 0.35)',
                        backdropFilter: 'blur(8px)',
                        p: 1.5,
                        '&:hover': { backgroundColor: 'rgba(197, 157, 95, 0.35)', borderColor: '#C59D5F' },
                    }}
                >
                    <ArrowBackIosNewIcon fontSize="small" />
                </IconButton>
                <IconButton
                    ref={nextRef}
                    aria-label="Next project"
                    sx={{
                        display: { xs: 'none', sm: 'flex' },
                        position: 'absolute',
                        right: { sm: 16, md: 32 },
                        top: '50%',
                        transform: 'translateY(-50%)',
                        zIndex: 5,
                        color: '#FFFFFF',
                        border: '1px solid rgba(248, 250, 252, 0.2)',
                        backgroundColor: 'rgba(15, 23, 42, 0.35)',
                        backdropFilter: 'blur(8px)',
                        p: 1.5,
                        '&:hover': { backgroundColor: 'rgba(197, 157, 95, 0.35)', borderColor: '#C59D5F' },
                    }}
                >
                    <ArrowForwardIosIcon fontSize="small" />
                </IconButton>
            </Swiper>
        </Box>
    );
}
