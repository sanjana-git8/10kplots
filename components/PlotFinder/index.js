'use client';

import { useContext } from 'react';
import { fields, types, other, roles, timelines } from '@/data/enquiryOptions.mjs';
import { Enquiry, Actions } from './Enquiry';
import styles from './search.module.css';

function Choice({ label, value, options, onChange }) {
    return <label>{label}
        <select value={value} onChange={event => onChange(event.target.value)}>
            <option value="">Select {label.toLowerCase()}</option>
            {options.map(item => <option key={item} value={item}>{item}</option>)}
        </select>
    </label>;
}

export default function PlotFinder() {
    const [data, setData] = useContext(Enquiry);
    function update(changes) {
        setData({ ...data, ...changes });
    }

    return <section id="plot-finder" className={styles.section}>
        <div className={styles.inner}>
            <h1>Welcome to <em>10K Plots</em></h1>
            <p>Tell us what you are looking for in and around Hoskote. Fill in as much or as little as you like.</p>
            <form className={styles.panel} onSubmit={event => event.preventDefault()}>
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
                        return <div key={key}>
                            <Choice label={label} value={value} options={[...options, other]} onChange={next => update({ [key]: next })} />
                            {value === other && <label>Specify {label.toLowerCase()}
                                <input placeholder={hint} value={data.custom[key] || ''} onChange={event =>
                                    update({ custom: { ...data.custom, [key]: event.target.value } })} />
                            </label>}
                            {value !== other && data.custom[key]?.trim() && <small>Also included: {data.custom[key]} <button type="button"
                                onClick={() => update({ custom: { ...data.custom, [key]: '' } })}>Remove</button></small>}
                        </div>;
                    })}
                </div>
                <h2>3. Your plans</h2>
                <div className={styles.filters}>
                    <Choice label="Buying timeline" options={timelines} value={data.timeline} onChange={timeline => update({ timeline })} />
                    <Choice label="Enquiring as" options={roles} value={data.role} onChange={role => update({ role })} />
                </div>
                <label id="enquiry-details" className={styles.description}>4. Additional Requirements / Description
                    <textarea rows={3} placeholder="Describe your requirements, preferred location, budget, or any other details..."
                        value={data.description} onChange={event => update({ description: event.target.value })} />
                </label>
                <Actions />
            </form>
        </div>
    </section>;
}
