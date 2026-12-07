import { VENUE_OPTIONS } from '../data/siteData';

export function formatUSD(value) {
  return 'Rs ' + value.toLocaleString('en-US');
}

export function getVenueById(id) {
  return VENUE_OPTIONS.find((venue) => venue.id === id) ?? VENUE_OPTIONS[2];
}

// Keeps the guest count inside what the chosen venue can actually host.
export function clampGuests(guests, venue) {
  return Math.min(Math.max(guests, venue.minGuests), venue.capacity);
}

export function getVenueBaseFee(venue) {
  return venue.baseFee;
}

export function getRecommendedVenueNote(guests, venue) {
  const smallerFit = VENUE_OPTIONS.filter(
    (v) => v.capacity < venue.capacity && guests >= v.minGuests && guests <= v.capacity,
  ).sort((a, b) => a.capacity - b.capacity)[0];

  if (smallerFit && guests / venue.capacity < 0.4) {
    return {
      tone: 'tip',
      icon: 'fa-lightbulb',
      text: `${smallerFit.name} (up to ${smallerFit.capacity}) is a cozier, lower-cost fit for ${guests} guests.`,
    };
  }
  if (guests / venue.capacity >= 0.9) {
    return {
      tone: 'warn',
      icon: 'fa-triangle-exclamation',
      text: `Near capacity: ${venue.name} hosts up to ${venue.capacity} guests.`,
    };
  }
  return {
    tone: 'ok',
    icon: 'fa-circle-check',
    text: `${venue.name} comfortably hosts ${guests} guests (capacity ${venue.capacity}).`,
  };
}

export function calculateEstimate({ guests, venue, cateringPerPlate, selectedAddons }) {
  const venueFee = getVenueBaseFee(venue);
  const cateringTotal = guests * cateringPerPlate;
  const addonsTotal = selectedAddons.reduce((sum, addon) => sum + addon.price, 0);

  return {
    venueFee,
    cateringTotal,
    addonsTotal,
    addonCount: selectedAddons.length,
    total: venueFee + cateringTotal + addonsTotal,
  };
}