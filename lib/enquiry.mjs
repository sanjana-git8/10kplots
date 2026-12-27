import { fields, other } from '../data/enquiryOptions.mjs';

function selected(data, key) {
    return (data[key] === other ? data.custom[key] : data[key])?.trim() || '';
}

function display(key, value) {
    if (key === 'budget' && /^\d+(\.\d+)?$/.test(value)) return '₹' + value + ' lakh';
    return value;
}

export function formatEnquiry(data) {
    const lines = [];
    function add(label, value) {
        if (value?.trim()) lines.push(label + ': ' + value);
    }
    add('Interested in', data.types.join(', '));
    for (const [key, [label]] of Object.entries(fields)) {
        const value = selected(data, key);
        if (value) add(label, display(key, value));
        const custom = data.custom[key]?.trim();
        if (custom && custom !== value) add(label + ' (custom)', display(key, custom));
    }
    add('Buying timeline', data.timeline);
    add('Enquiring as', data.role);
    if (data.description?.trim()) lines.push('Additional Requirements / Description:\n' + data.description);
    if (!lines.length) return '';
    return ['Hello 10KPlots Team,', 'My property requirements are:', lines.join('\n'),
        'Please contact me with suitable options. Thank you.'].join('\n\n');
}

export function links(site, message) {
    return {
        voice: site.whatsappUrl,
        whatsapp: message && site.whatsappUrl + '?text=' + encodeURIComponent(message),
        email: message && 'mailto:' + site.email + '?subject=' + encodeURIComponent('10KPlots - New Plot Enquiry') + '&body=' + encodeURIComponent(message),
    };
}
