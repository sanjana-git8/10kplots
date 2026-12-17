'use client';

import { useState } from 'react';
import Link from 'next/link';
import SearchIcon from '@mui/icons-material/Search';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import site from '@/data/site';
import { projects } from '@/data/projects';
import { parseQuery, readSize, matchesProject } from './search.mjs';
import styles from './search.module.css';

export default function PlotFinder() {
    const [query, setQuery] = useState('');
    const [filters, setFilters] = useState(() => parseQuery(''));
    const [searched, setSearched] = useState(false);
    const size = readSize(filters.size);

    function updateQuery(value) {
        const previous = parseQuery(query);
        const next = parseQuery(value);
        setFilters(current => Object.fromEntries(Object.entries(next).map(([key, parsed]) =>
            [key, parsed === previous[key] ? current[key] : parsed]
        )));
        setQuery(value);
        setSearched(false);
    }

    function change(field, value) {
        setFilters(current => ({ ...current, [field]: value }));
        setSearched(false);
    }

    const clarifyBudget = Number(filters.count) > 1 && !!filters.budget && !filters.basis;
    const matching = searched ? projects.filter(project => matchesProject(project, filters)) : [];
    const requirements = [
        'Hello 10KPlots, please check availability for my plot requirements.',
        query && 'Original request: ' + query,
        filters.count && 'Number of plots: ' + filters.count,
        filters.size && 'Size per plot: ' + filters.size + ' (' + size?.area + ' sq ft)',
        filters.location && 'Preferred area: ' + filters.location,
        filters.budget && 'Budget: ₹' + filters.budget + ' lakh ' + (filters.basis === 'each' ? 'per plot' : 'total'),
    ].filter(Boolean).join('\n');

    return (
        <section id="plot-finder" className={styles.section}>
            <div className={styles.inner}>
                <h1>Find your plot in <em>Bengaluru.</em></h1>
                <form className={styles.panel} onSubmit={event => { event.preventDefault(); setSearched(true); }}>
                    <div className={styles.query}>
                        <SearchIcon aria-hidden="true" />
                        <input aria-label="Describe the plots you want" placeholder="2 plots near Hoskote, 30 × 40 ft each, under ₹80 lakh total"
                            value={query} onChange={event => updateQuery(event.target.value)} />
                        <button type="submit">Search plots</button>
                    </div>
                    <div className={styles.filters}>
                        <label>Number of plots<input type="number" min="1" step="1" placeholder="Any quantity" value={filters.count} onChange={e => change('count', e.target.value)} /></label>
                        <label>Size per plot<input placeholder="30 × 40 or 1,200 sq ft" value={filters.size}
                            ref={el => el?.setCustomValidity(filters.size && !size ? 'Enter dimensions in feet or an area in square feet.' : '')}
                            onChange={e => change('size', e.target.value)} />{size?.sides && <small>{size.area.toLocaleString('en-IN')} sq ft each</small>}</label>
                        <label>Preferred area<input placeholder="Anywhere in Bengaluru" value={filters.location} onChange={e => change('location', e.target.value)} /></label>
                        <label>Max budget (₹ lakh)<input type="number" min="0.00001" step="any" placeholder="Any budget" value={filters.budget} onChange={e => change('budget', e.target.value)} /></label>
                    </div>
                    {filters.budget && <fieldset className={styles.basis}>
                        <legend>{clarifyBudget ? 'Is this budget for all plots or for each plot?' : 'Budget applies to'}</legend>
                        {[['total','All plots together'], ['each','Each plot']].map(([value, label]) => (
                            <label key={value}><input type="radio" name="basis" required={clarifyBudget}
                                checked={filters.basis === value} onChange={() => change('basis', value)} /> {label}</label>
                        ))}
                    </fieldset>}
                </form>
                <div aria-live="polite">
                    {searched && <div className={styles.results}>
                        <h2>{matching.length ? 'Matching projects' : projects.length ? 'No plots match these requirements' : 'No plots listed yet'}</h2>
                        {matching.map(project => <p key={project.slug}><Link href={'/projects/' + project.slug}>{project.name}</Link> · {project.location}</p>)}
                        {!matching.length && <a href={site.whatsappUrl + '?text=' + encodeURIComponent(requirements)} target="_blank" rel="noopener noreferrer">
                            <WhatsAppIcon fontSize="small" /> Send my requirements on WhatsApp
                        </a>}
                    </div>}
                </div>
            </div>
        </section>
    );
}
