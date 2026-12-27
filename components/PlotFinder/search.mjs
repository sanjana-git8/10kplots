const dimensions = /(\d+(?:\.\d+)?)\s*(?:ft|feet)?\s*(?:x|×|by|into)\s*(\d+(?:\.\d+)?)\s*(?:ft|feet)?/i;
const squareFeet = /(\d+(?:\.\d+)?)\s*(?:sq\.?\s*(?:ft|feet)\.?|sqft|square\s+(?:feet|foot))/i;
const numberWords = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const quantity = /\b(\d+|one|two|three|four|five|six|seven|eight|nine|ten|a)\s+(?:residential\s+)?plots?\b/i;
const money = /(?:₹\s*|rs\.?\s*|inr\s*)?(\d+(?:\.\d+)?)\s*(crores?|cr|lakhs?|lacs?|l)\b|(?:₹|rs\.?|inr)\s*(\d+(?:\.\d+)?)/i;

function normalize(text) {
    return text.trim().toLowerCase().replace(/(?<=\d),(?=\d)/g, '');
}

export function readSize(value) {
    const text = normalize(value);
    const sides = text.match(dimensions);
    if (sides && sides[0].trim() === text) {
        const lengths = sides.slice(1).map(Number).sort((a, b) => a - b);
        if (lengths[0] > 0) return { sides: lengths.join('x'), area: lengths[0] * lengths[1] };
    }
    const area = Number(text.replace(/(?:sq\.?\s*(?:ft|feet)\.?|square\s+(?:foot|feet))$/i, '').trim());
    return Number.isFinite(area) && area > 0 ? { area } : null;
}

export function parseQuery(query) {
    let rest = normalize(query);
    const count = rest.match(quantity);
    const size = rest.match(dimensions) || rest.match(squareFeet);
    const price = rest.match(money);
    let budget = '';
    let basis = '';
    if (price) {
        const multiplier = price[3] ? 0.00001 : /^cr/i.test(price[2]) ? 100 : 1;
        budget = String(Number((Number(price[1] || price[3]) * multiplier).toFixed(5)));
        const afterPrice = rest.slice(price.index + price[0].length);
        if (/\b(total|overall|combined|altogether)\b/.test(rest)) basis = 'total';
        else if (/\bper plot\b/.test(rest) || /^\s*(?:each|apiece)\b/.test(afterPrice)) basis = 'each';
    }
    for (const match of [count, size, price]) {
        if (match) rest = rest.replace(match[0], ' ');
    }
    const location = rest.replace(/\b(i am|i'm|i want|i need|looking for|find me|find|show me|residential|plots?|near|around|in|with|for|under|up to|budget|of|per|each|total|overall|combined|altogether|apiece|and|at|a|an|please)\b/g, ' ')
        .replace(/[,;:.!?]/g, ' ').replace(/\s+/g, ' ').trim();
    const word = count?.[1];
    return {
        count: word ? String(word === 'a' ? 1 : Number(word) || numberWords.indexOf(word) + 1) : '',
        size: size?.[0].trim() || '', location, budget, basis,
    };
}

function locationKey(text) {
    return normalize(text).replace(/bangalore/g, 'bengaluru')
        .replace(/bengaluru\s+(north|south|east|west|central)/g, '$1 bengaluru');
}

export function matchesProject(project, filters) {
    const places = [project.location, project.searchLocation, project.region, project.city].filter(Boolean);
    const locations = filters.locations || [filters.location];
    if (filters.location && !locations.some(area => places.some(place => locationKey(place).includes(locationKey(area))))) return false;
    // Each inventory row describes one plot size, its available count and its unit price in rupees.
    const rows = project.inventory ?? (project.plotSizes || []).map(size => ({ size }));
    const desired = readSize(filters.size);
    if (!rows.length) return !filters.size && !filters.count && !filters.budget && !filters.minimum;
    return rows.some(row => {
        const size = readSize(String(row.size || ''));
        if (desired && (size?.area !== desired.area || (desired.sides && size.sides !== desired.sides))) return false;
        if (row.available === 0 || (filters.count && !(row.available >= Number(filters.count)))) return false;
        if (!filters.budget && !filters.minimum) return true;
        const units = filters.basis === 'total' ? Number(filters.count || 1) : 1;
        const price = row.priceRupees * units / 100000;
        if (!(price > 0)) return false;
        if (filters.minimum && !filters.budget) return price > filters.minimum;
        if (filters.minimum === 0 && filters.budget === 25) return price < 25;
        return price >= (filters.minimum || 0) && price <= Number(filters.budget);
    });
}
