'use client';

import { useContext, useState } from 'react';
import Link from 'next/link';
import SearchIcon from '@mui/icons-material/Search';
import { projects } from '@/data/projects';
import { fields, types, other, roles, timelines } from '@/data/enquiryOptions.mjs';
import { searchFilters } from '@/lib/enquiry.mjs';
import { parseQuery, readSize, matchesProject } from './search.mjs';
import { Enquiry, Actions } from './Enquiry';
import styles from './search.module.css';

function Choice({ label, value, options, onChange }) {
    return <label>{label}
        <select value={value} onChange={event => onChange(event.target.value)}>
            <option value="">Select {label.toLowerCase()}</option>
            {options.map(item => <option key={item} value={item}>{label === 'Budget' && Number(item) ? '₹' + item + ' lakh' : item}</option>)}
        </select>
    </label>;
}

function searchProblem(data, filters) {
    if (data.types.length && !data.types.includes('Plot')) return 'Search covers plots only. Send your enquiry for other property types.';
    if (filters.size && !readSize(filters.size)) return 'For search, enter dimensions in feet or an area in square feet.';
    if (filters.count && !/^[1-9]\d*$/.test(filters.count)) return 'For search, enter a whole number of plots.';
    if (filters.budget && !(Number(filters.budget) > 0)) return 'For search, enter a positive budget in lakhs.';
    if (filters.count > 1 && (filters.budget || filters.minimum) && !filters.basis) return 'For search, choose whether the budget covers each plot or all plots.';
}

export default function PlotFinder() {
    const [data, setData] = useContext(Enquiry);
    const [searched, setSearched] = useState(false);
    const filters = searchFilters(data);
    const size = readSize(filters.size);
    const problem = searched && searchProblem(data, filters);
    const matching = searched && !problem ? projects.filter(project => matchesProject(project, filters)) : [];

    function update(changes) {
        setData({ ...data, ...changes });
        setSearched(false);
    }

    function updateQuery(query) {
        const previous = parseQuery(data.query);
        const changes = { query };
        for (const [key, parsed] of Object.entries(parseQuery(query))) {
            if (parsed !== previous[key]) changes[key] = parsed;
        }
        update(changes);
    }

    return <section id="plot-finder" className={styles.section}>
        <div className={styles.inner}>
            <h1>Welcome to <em>10K Plots</em></h1>
            <p>Tell us what you are looking for in and around Hoskote. Fill in as much or as little as you like.</p>
            <form className={styles.panel} onSubmit={event => { event.preventDefault(); setSearched(true); }}>
                <div className={styles.query}>
                    <SearchIcon aria-hidden="true" />
                    <input aria-label="Describe the plots you want" enterKeyHint="search" placeholder="2 plots near Hoskote"
                        value={data.query} onChange={event => updateQuery(event.target.value)} />
                    <button type="submit">Search plots</button>
                </div>
                <div aria-live="polite">
                    {searched && <div className={styles.results}>
                        <h2>{problem || (matching.length ? 'Matching plot projects' : projects.length ? 'No plots match these requirements' : 'No plots listed yet')}</h2>
                        {matching.map(project => <p key={project.slug}><Link href={'/projects/' + project.slug}>{project.name}</Link> · {project.location}</p>)}
                        {!matching.length && <p>You can still send your requirements below.</p>}
                    </div>}
                </div>
                <fieldset className={styles.choices}>
                    <legend>1. What are you looking for?</legend>
                    {types.map(type => <label key={type}>
                        <input type="checkbox" checked={data.types.includes(type)} onChange={event =>
                            update({ types: event.target.checked ? [...data.types, type] : data.types.filter(item => item !== type) })} />
                        {type}
                    </label>)}
                </fieldset>
                <h2>2. Budget and location</h2>
                <div className={styles.filters}>
                    {Object.entries(fields).map(([key, [label, options, hint]]) => {
                        const value = data[key];
                        const choices = value && value !== other && !options.includes(value) ? [...options, value] : options;
                        return <div key={key}>
                            <Choice label={label} value={value} options={[...choices, other]} onChange={next => update({ [key]: next })} />
                            {value === other && <label>Specify {label.toLowerCase()}
                                <input placeholder={hint} value={data.custom[key] || ''} onChange={event =>
                                    update({ custom: { ...data.custom, [key]: event.target.value } })} />
                            </label>}
                            {value !== other && data.custom[key]?.trim() && <small>Also included: {data.custom[key]} <button type="button"
                                onClick={() => update({ custom: { ...data.custom, [key]: '' } })}>Remove</button></small>}
                            {key === 'size' && size?.sides && <small>{size.area.toLocaleString('en-IN')} sq ft each</small>}
                        </div>;
                    })}
                </div>
                {(filters.budget || filters.minimum) && <fieldset className={styles.basis}>
                    <legend>Budget applies to</legend>
                    {[['total','All plots together'], ['each','Each plot'], ['', 'Undecided']].map(([value, label]) => (
                        <label key={value}><input type="radio" name="basis" checked={data.basis === value} onChange={() => update({ basis: value })} /> {label}</label>
                    ))}
                </fieldset>}
                <h2>3. Your plans</h2>
                <div className={styles.filters}>
                    <Choice label="Buying timeline" options={timelines} value={data.timeline} onChange={timeline => update({ timeline })} />
                    <Choice label="Enquiring as" options={roles} value={data.role} onChange={role => update({ role })} />
                </div>
                <label id="enquiry-details" className={styles.description}>4. Additional Requirements / Description
                    <textarea rows={3} placeholder="Describe your requirements, preferred location, plot size, budget, or any other details..."
                        value={data.description} onChange={event => update({ description: event.target.value })} />
                </label>
                <Actions />
            </form>
        </div>
    </section>;
}
