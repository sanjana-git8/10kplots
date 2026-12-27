import test from 'node:test';
import assert from 'node:assert/strict';
import { formatEnquiry, links } from './enquiry.mjs';
import { other, areas, roles, timelines, types } from '../data/enquiryOptions.mjs';

const empty = { types: [], custom: {} };
const site = { whatsappUrl: 'https://wa.me/123', email: 'test@example.org' };

test('voice remains available without a written enquiry', () => {
    const message = formatEnquiry({ ...empty, location: other, description: '  \n' });
    assert.deepEqual(links(site, message), { whatsapp: '', email: '', voice: site.whatsappUrl });
    assert.ok(formatEnquiry({ ...empty, location: areas[0] }).includes(areas[0]));
    assert.ok(formatEnquiry({ ...empty, description: 'Call me' }).includes('Call me'));
});

test('both drafts preserve every field including custom values and multiline text', () => {
    const custom = { location: 'A & B', budget: '70' };
    const description = 'ಹಲೋ + 50% #?\n' + '₹ & '.repeat(900);
    const data = { ...empty, types, custom, description, role: roles[1], timeline: timelines[0],
        location: areas[0], budget: other };
    const urls = links(site, formatEnquiry(data));
    for (const [url, key] of [[urls.email, 'body'], [urls.whatsapp, 'text']]) {
        const message = new URL(url).searchParams.get(key);
        for (const field of [...types, ...Object.values(custom), description, data.role, data.timeline, data.location]) {
            assert.ok(message.includes(field));
        }
        assert.ok(!message.includes(other));
    }
});
