'use client';

import { useContext, useState } from 'react';
import { Box, Button, Container, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Enquiry } from '@/components/PlotFinder/Enquiry';

const questions = [
    'What would I pay in total, including registration and other charges?',
    'How wide is the approach road, and does it reach the plot?',
    'Are water and electricity available at the plot today?',
    'Can we arrange a site visit to compare plots within my budget?',
];

export default function BuyerChecklist() {
    const [, setData] = useContext(Enquiry);
    const [selected, setSelected] = useState([]);

    function addQuestions() {
        setData(current => {
            const lines = current.description.split('\n');
            const additions = selected.filter(question => !lines.includes(question));
            return { ...current, description: [current.description, ...additions].filter(Boolean).join('\n') };
        });
        setSelected([]);
        document.querySelector('#enquiry-details textarea')?.focus({ preventScroll: true });
        document.getElementById('enquiry-details')?.scrollIntoView({ block: 'center' });
    }

    return (
        <Box component="section" id="why-10kplots" sx={{ bgcolor: '#F6F2E9', color: '#162238', py: { xs: 6, md: 10 } }}>
            <Container maxWidth="lg" sx={{ display: 'grid', gridTemplateColumns: { md: '4fr 5fr' }, gap: { xs: 3, md: 8 }, alignItems: 'center' }}>
                <Box>
                    <Typography variant="overline" sx={{ color: '#79551E', fontWeight: 700, letterSpacing: '.18em' }}>Your site visit checklist</Typography>
                    <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' }, fontWeight: 600, my: 2 }}>
                        Which plots are worth the trip?
                    </Typography>
                    <Typography sx={{ color: '#43536A' }}>
                        Two plots can have the same asking price and very different costs. Ask 10KPlots about the extras, road access and utilities before you set aside a day to visit Hoskote.
                    </Typography>
                </Box>
                <Box component="fieldset" sx={{ minWidth: 0, m: 0, p: 0, border: 0 }}>
                    <Typography component="legend" sx={{ fontWeight: 600, mb: 1 }}>Pick the questions you want to ask</Typography>
                    {questions.map(question => (
                        <Box key={question} component="label" sx={{
                            display: 'flex', alignItems: 'center', gap: 1.5, py: 1.75, lineHeight: 1.5,
                            cursor: 'pointer', borderBottom: '1px solid #D7CEBB',
                        }}>
                            <input type="checkbox" checked={selected.includes(question)}
                                style={{ width: 20, height: 20, flexShrink: 0, accentColor: '#79551E' }}
                                onChange={event => setSelected(event.target.checked
                                    ? [...selected, question] : selected.filter(item => item !== question))} />
                            {question}
                        </Box>
                    ))}
                    <Button variant="contained" endIcon={<ArrowForwardIcon />} disabled={!selected.length}
                        onClick={addQuestions} sx={{ mt: 3, width: { xs: '100%', sm: 'auto' }, letterSpacing: 0, textTransform: 'none',
                            fontSize: '1rem', '&.Mui-disabled': { color: '#515967', backgroundColor: '#E4DFD5' } }}>
                        Add to my enquiry
                    </Button>
                </Box>
            </Container>
        </Box>
    );
}
