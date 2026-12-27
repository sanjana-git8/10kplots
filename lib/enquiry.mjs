import { fields, other, ranges, areas } from '../data/enquiryOptions.mjs';

export function selected(data, key) {
    return (data[key] === other ? data.custom[key] : data[key])?.trim() || '';
}

function display(key, value) {
    if (key === 'budget' && /^\d+(\.\d+)?$/.test(value)) return '₹' + value + ' lakh';
    if (key === 'size' && /^\d+$/.test(value)) return value + ' sq ft';
    return value;
}

export function formatEnquiry(data) {
    const lines = [];
    function add(label, value) {
        if (value?.trim()) lines.push(label + ': ' + value);
    }
    add('Original request', data.query);
    add('Interested in', data.types.join(', '));
    for (const [key, [label]] of Object.entries(fields)) {
        const value = selected(data, key);
        if (value) add(label, display(key, value));
        const custom = data.custom[key]?.trim();
        if (custom && custom !== value) add(label + ' (custom)', display(key, custom));
    }
    if (selected(data, 'budget')) add('Budget applies to', data.basis === 'each' ? 'Each plot' : data.basis === 'total' ? 'All plots together' : '');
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

export function searchFilters(data) {
    const values = Object.fromEntries(Object.keys(fields).map(key => [key, selected(data, key)]));
    const bounds = ranges[values.budget];
    const location = values.location;
    return {
        ...values, basis: data.basis,
        budget: bounds ? bounds[1] || '' : values.budget,
        minimum: bounds?.[0] || 0,
        locations: areas.includes(location) ? ['Hoskote', 'Whitefield|Hope Farm|Kadugodi', 'Malur|Kolar', 'Chikka Tirupathi|Sarjapur', 'Devanahalli|Airport Road', 'East Bengaluru'][areas.indexOf(location)].split('|') : [location],
    };
}
