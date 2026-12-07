import { ADDONS, CATERING_TIERS, VENUE_OPTIONS } from '../data/siteData';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5000';

const normalize = (value) => String(value ?? '').trim().toLowerCase().replace(/\s+/g, ' ');
const venueAliases = {
  lounge: ['Royal Durbar Lounge', 'Royal Dubar Lounge'],
  rooftop: ['Crystal Rooftop Lawn'],
  grand: ['Grand Banquet Hall'],
  palace: ['Full Palace Buyout', 'Full Palace'],
};

function findByName(items, names, catalogName) {
  const expected = new Set(names.map(normalize));
  const match = items.find((item) => expected.has(normalize(item?.name)));
  if (!match) throw new Error(`The public catalog is missing ${catalogName}.`);
  return match;
}

function readPrice(value, label) {
  const price = Number(value);
  if (!Number.isSafeInteger(price) || price < 0) {
    throw new Error(`The public catalog has an invalid price for ${label}.`);
  }
  return price;
}

export function mapPublicCatalog(data) {
  if (!Array.isArray(data?.halls) || !Array.isArray(data?.cateringTiers) || !Array.isArray(data?.addons)) {
    throw new Error('The public pricing catalog response is invalid.');
  }

  return {
    venues: VENUE_OPTIONS.map((venue) => {
      const hall = findByName(data.halls, venueAliases[venue.id] ?? [venue.name], venue.name);
      return { ...venue, baseFee: readPrice(hall.basePrice, venue.name) };
    }),
    cateringTiers: CATERING_TIERS.map((tier) => {
      const catalogTier = findByName(data.cateringTiers, [tier.name], tier.name);
      return {
        ...tier,
        price: readPrice(catalogTier.rate, tier.name),
        description: catalogTier.description || tier.description,
      };
    }),
    addons: ADDONS.map((addon) => {
      const catalogAddon = findByName(data.addons, [addon.label], addon.label);
      return { ...addon, price: readPrice(catalogAddon.price, addon.label) };
    }),
  };
}

export async function loadPublicCatalog(signal) {
  let response;
  try {
    response = await fetch(`${API_URL}/api/catalog`, { signal, cache: 'no-store' });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new Error("We couldn't load current prices. Check the website server and try again.");
  }

  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.error || 'Could not load current prices. Please try again.');
  return mapPublicCatalog(data);
}
