import test from 'node:test';
import assert from 'node:assert/strict';
import { formatEnquiry, links, searchFilters } from './enquiry.mjs';
import { other, areas, roles, timelines, types } from '../data/enquiryOptions.mjs';
import { parseQuery, matchesProject } from '../components/PlotFinder/search.mjs';

const empty = { ...parseQuery(''), types: [], custom: {} };
const site = { whatsappUrl: 'https://wa.me/123', email: 'test@example.org' };

test('voice remains available without a written enquiry', () => {
    const message = formatEnquiry({ ...empty, location: other, description: '  \n' });
    assert.deepEqual(links(site, message), { whatsapp: '', email: '', voice: site.whatsappUrl });
    assert.ok(formatEnquiry({ ...empty, location: areas[0] }).includes(areas[0]));
    assert.ok(formatEnquiry({ ...empty, description: 'Call me' }).includes('Call me'));
});

test('both drafts preserve every field including custom values and multiline text', () => {
    const custom = { size: '1 acre', location: 'A & B', count: '12', budget: '70' };
    const description = 'ಹಲೋ + 50% #?\n' + '₹ & '.repeat(900);
    const data = { ...empty, query: 'near town', types, custom, description, role: roles[1], timeline: timelines[0],
        count: other, location: areas[0], size: other, budget: other, basis: 'each' };
    const urls = links(site, formatEnquiry(data));
    for (const [url, key] of [[urls.email, 'body'], [urls.whatsapp, 'text']]) {
        const message = new URL(url).searchParams.get(key);
        for (const field of [...types, ...Object.values(custom), description, data.query, data.role, data.timeline, data.location, 'Each plot']) {
            assert.ok(message.includes(field));
        }
        assert.ok(!message.includes(other));
    }
});

test('range and grouped location search respects total and per-plot pricing', () => {
    const project = { location: 'Kadugodi', inventory: [{ size: '1200', available: 2, priceRupees: 3000000 }] };
    const filters = searchFilters({ ...empty, location: areas[1], budget: '₹25 Lakhs – ₹50 Lakhs', count: '2', basis: 'total' });
    assert.equal(matchesProject(project, filters), false);
    assert.equal(matchesProject(project, { ...filters, basis: 'each' }), true);
});
