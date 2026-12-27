'use client';

import { createContext, useContext, useState } from 'react';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import MicIcon from '@mui/icons-material/Mic';
import MailOutlineIcon from '@mui/icons-material/MailOutlined';
import site from '@/data/site';
import { formatEnquiry, links } from '@/lib/enquiry.mjs';
import { parseQuery } from './search.mjs';
import styles from './search.module.css';

export const Enquiry = createContext(null);

export function EnquiryProvider({ children }) {
    const state = useState(() => ({ ...parseQuery(''), query: '', custom: {}, types: [], description: '', timeline: '', role: '' }));
    return <Enquiry.Provider value={state}>{children}</Enquiry.Provider>;
}

export function Actions({ contact = false }) {
    const [data] = useContext(Enquiry);
    const [warn, setWarn] = useState(false);
    const message = formatEnquiry(data);
    const urls = links(site, message);
    function send(channel) {
        if (!message) return setWarn(true);
        if (channel === 'email') window.location.href = urls.email;
        else window.open(urls.whatsapp, '_blank', 'noopener,noreferrer');
    }
    return <div className={styles.send}>
        <div className={styles.actions}>
            <button type="button" onClick={() => send('whatsapp')}><WhatsAppIcon />Send via WhatsApp</button>
            <a href={urls.voice} target="_blank" rel="noopener noreferrer"><MicIcon />Send Voice Message on WhatsApp</a>
            <button type="button" onClick={() => send('email')}><MailOutlineIcon />Send via Email</button>
        </div>
        {warn && !message && <p role="alert">Please <a href="#plot-finder">add at least one requirement</a> or describe what you need.</p>}
        <p>Review your draft and press Send. For voice messages, tap the microphone in WhatsApp.</p>
        {contact && <a href="#plot-finder">Edit your requirements</a>}
        {urls.email.length > 1800 && <details><summary>Long message? Copy the full enquiry if your app cuts it short.</summary>
            <textarea readOnly aria-label="Full enquiry" rows={8} value={message} onFocus={event => event.target.select()} />
        </details>}
    </div>;
}
