export const types = ['Plot', 'Flat', 'Villa', 'Commercial Space', 'Farm House', 'JD Lands to Develop', 'Outright Properties', 'Looking for Investment'];
export const timelines = ['Immediate (1–3 months)', 'Planning (3–6 months)', 'Just Exploring'];
export const roles = ['End Buyer', 'Investor', 'Builder / Developer', 'Channel Partner / Broker'];
export const areas = ['Hoskote Town', 'Whitefield / Hope Farm / Kadugodi', 'Malur – Kolar Highway (NE-7)', 'Chikka Tirupathi / Sarjapur Road', 'Devanahalli / Airport Road', 'Any Good Location in East Bengaluru'];
const budgets = ["Under ₹25 Lakhs","₹25 Lakhs – ₹50 Lakhs","₹50 Lakhs – ₹1 Crore","₹1 Crore – ₹3 Crore","₹3 Crore – ₹5 Crore","Above ₹5 Crore","Flexible / Let's Discuss"];
export const other = 'Other / Not Listed';
export const fields = {
    budget: ['Budget', budgets],
    location: ['Preferred area', [...areas, other], 'Village or area'],
};
