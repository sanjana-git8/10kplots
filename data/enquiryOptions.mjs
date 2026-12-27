export const types = ['Plot', 'Flat', 'Villa', 'Commercial Space', 'Farm House', 'JD Lands to Develop', 'Outright Properties', 'Looking for Investment'];
export const timelines = ['Immediate (1–3 months)', 'Planning (3–6 months)', 'Just Exploring'];
export const roles = ['End Buyer', 'Investor', 'Builder / Developer', 'Channel Partner / Broker'];
export const areas = ['Hoskote Town', 'Whitefield / Hope Farm / Kadugodi', 'Malur – Kolar Highway (NE-7)', 'Chikka Tirupathi / Sarjapur Road', 'Devanahalli / Airport Road', 'Any Good Location in East Bengaluru'];
// Bounds in lakhs. An absent endpoint is open.
export const ranges = {
    'Under ₹25 Lakhs': [0, 25],
    '₹25 Lakhs – ₹50 Lakhs': [25, 50],
    '₹50 Lakhs – ₹1 Crore': [50, 100],
    '₹1 Crore – ₹3 Crore': [100, 300],
    '₹3 Crore – ₹5 Crore': [300, 500],
    'Above ₹5 Crore': [500, null],
    "Flexible / Let's Discuss": [0, null],
};
export const fields = {
    budget: ['Budget', Object.keys(ranges), 'Maximum in lakhs, e.g. 60'],
    location: ['Preferred area', areas, 'Village or area'],
    count: ['Number of plots', ['1', '2', '3', '4', '5'], 'Enter quantity'],
    size: ['Size per plot', ['20 × 30 ft', '30 × 40 ft', '30 × 50 ft', '40 × 60 ft'], 'Dimensions or area in sq ft'],
};
export const other = 'Other / Not Listed';
