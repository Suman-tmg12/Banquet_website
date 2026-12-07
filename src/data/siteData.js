export const NAV_LINKS = [
  { href: '#venues', label: 'Venues & Halls', mobileLabel: 'Venues & Halls' },
  { href: '#estimator', label: 'Package Estimator', mobileLabel: 'Package & Cost Estimator' },
  { href: '#availability', label: 'Date Checker', mobileLabel: 'Live Date Checker' },
  { href: '#catering', label: 'Royal Cuisine', mobileLabel: 'Catering & Menu' },
  { href: '#gallery', label: 'Gallery', mobileLabel: 'Gallery & Reviews' },
];

export const VENUES = [
  {
    id: 'grand',
    category: 'grand',
    name: 'Grand Banquet Hall',
    tag: 'Up to 800 Guests',
    tagline: 'Indoor hall',
    accent: 'burgundy',
    suggestedGuests: 650,
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80',
    fallback: 'https://placehold.co/800x500/4A0E1C/E5C687?text=Grand+Banquet+Hall+-+800+Guests',
    description:
      'An indoor space for weddings, receptions, and larger gatherings. Contact the team to confirm layouts and available services.',
    amenities: [
      { icon: 'fa-users', label: 'Up to 800 guests' },
      { icon: 'fa-building', label: 'Indoor space' },
      { icon: 'fa-calendar-check', label: 'Weddings & receptions' },
    ],
  },
  {
    id: 'rooftop',
    category: 'rooftop',
    name: 'Crystal Rooftop Lawn',
    tag: 'Up to 400 Guests',
    tagline: 'Open-air venue',
    accent: 'emerald',
    suggestedGuests: 320,
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80',
    fallback: 'https://placehold.co/800x500/0F3D3E/E5C687?text=Crystal+Rooftop+Lawn+-+400+Guests',
    description:
      'An open-air setting for receptions and gatherings. Contact the team to discuss setup and weather arrangements.',
    amenities: [
      { icon: 'fa-users', label: 'Up to 400 guests' },
      { icon: 'fa-cloud-sun', label: 'Open-air setting' },
      { icon: 'fa-champagne-glasses', label: 'Receptions & gatherings' },
    ],
  },
  {
    id: 'lounge',
    category: 'lounge',
    name: 'Royal Durbar Lounge',
    tag: 'Up to 150 Guests',
    tagline: 'Intimate setting',
    accent: 'burgundy',
    suggestedGuests: 120,
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80',
    fallback: 'https://placehold.co/800x500/2E0710/E5C687?text=Royal+Durbar+Lounge+-+150+Guests',
    description:
      'A smaller venue for family ceremonies, dinners, and intimate celebrations. Contact the team to discuss seating and arrangements.',
    amenities: [
      { icon: 'fa-users', label: 'Up to 150 guests' },
      { icon: 'fa-couch', label: 'Intimate venue' },
      { icon: 'fa-people-group', label: 'Family events & dinners' },
    ],
  },
];

// Venues selectable in the Estimator. ids match VENUES above (grand / rooftop / lounge),
// plus a Full Palace Buyout option that has no card in the Venues section.
export const VENUE_OPTIONS = [
  {
    id: 'lounge',
    name: 'Royal Durbar Lounge',
    short: 'Durbar Lounge',
    icon: 'fa-couch',
    blurb: 'A smaller space for family events and dinners',
    minGuests: 30,
    capacity: 150,
    baseFee: 2200,
  },
  {
    id: 'rooftop',
    name: 'Crystal Rooftop Lawn',
    short: 'Rooftop Lawn',
    icon: 'fa-sun',
    blurb: 'An open-air setting for receptions and gatherings',
    minGuests: 100,
    capacity: 400,
    baseFee: 3500,
  },
  {
    id: 'grand',
    name: 'Grand Banquet Hall',
    short: 'Grand Hall',
    icon: 'fa-landmark',
    blurb: 'An indoor hall for larger celebrations',
    minGuests: 200,
    capacity: 800,
    baseFee: 6500,
  },
  {
    id: 'palace',
    name: 'Full Palace Buyout',
    short: 'Full Palace',
    icon: 'fa-crown',
    blurb: 'Includes the Grand Hall, Rooftop Lawn, and Lounge',
    minGuests: 400,
    capacity: 1350,
    baseFee: 9800,
  },
];

export const TIME_SLOTS = [
  'Morning (10:00 AM – 3:00 PM)',
  'Afternoon (1:00 PM – 6:00 PM)',
  'Evening (6:00 PM – 11:30 PM)',
  'Full Day (10:00 AM – 11:30 PM)',
];

// Quick-add chips for the "Special Requirements" box in the Estimator.
export const REQUIREMENT_CHIPS = [
  'Pure vegetarian menu',
  'Jain / no onion-garlic kitchen',
  'Wheelchair access',
  'Live band or cultural performance',
  'Parking for 100+ vehicles',
  'Guest room block for family',
];

export const EVENT_TYPES = [
  { name: 'Royal Wedding', label: 'Royal Wedding', icon: 'fa-ring' },
  { name: 'Grand Reception', label: 'Reception', icon: 'fa-champagne-glasses' },
  { name: 'Bratabandha / Pasni', label: 'Bratabandha / Pasni', icon: 'fa-om' },
  { name: 'Corporate Gala', label: 'Corporate Gala', icon: 'fa-building-columns' },
  { name: 'Milestone Birthday', label: 'Birthday / Anniversary', icon: 'fa-cake-candles' },
];

export const CATERING_TIERS = [
  {
    name: 'Silver Feast',
    label: 'Silver Feast',
    price: 1250,
    description: '4 Starters, 6 Main Courses, 3 Desserts & Welcome Mocktails',
  },
  {
    name: 'Royal Gold Banquet',
    label: 'Royal Gold Banquet',
    price: 1800,
    description: '7 Starters, Live Chaat & Grill, 10 Mains, 5 Royal Desserts',
  },
  {
    name: 'Platinum Feast',
    label: 'Platinum Feast',
    price: 2800,
    description: '12 Starters, International & Newari Feast, Artisanal Bar & Cake',
  },
];

export const ADDONS = [
  {
    id: 'floral',
    label: 'Floral & Stage Decor',
    price: 10000,
    description: 'Ask about decor options and setup details.',
    defaultSelected: true,
  },
  {
    id: 'dj',
    label: 'DJ, Sound & Cold Pyro',
    price: 5000,
    description: 'Ask about sound and lighting availability.',
  },
  {
    id: 'photo',
    label: 'Photography & 4K Drone',
    price: 2500,
    description: 'Ask about photo and video options.',
  },
  {
    id: 'suite',
    label: 'Bridal & VIP Suite',
    price: 650,
    description: 'Ask about suite access and availability.',
  },
];

export const GALLERY_ITEMS = [
  {
    src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
    fallback: 'https://placehold.co/800x800/4A0E1C/E5C687?text=Royal+Wedding+Mandap',
    alt: 'Illustrative wedding ceremony setup',
    caption: 'Ceremony setup',
    className: 'col-span-2 row-span-2 h-72 sm:h-96',
    bg: 'bg-royal-burgundyDark',
    overlay: true,
  },
  {
    src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80',
    fallback: 'https://placehold.co/500x400/0F3D3E/E5C687?text=Candlelight+Banquet',
    alt: 'Illustrative reception table',
    className: 'h-36 sm:h-46',
    bg: 'bg-royal-emeraldDark',
  },
  {
    src: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=600&q=80',
    fallback: 'https://placehold.co/500x400/4A0E1C/E5C687?text=Gala+Table+Styling',
    alt: 'Illustrative event table setting',
    className: 'h-36 sm:h-46',
    bg: 'bg-royal-burgundyDark',
  },
  {
    src: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=800&q=80',
    fallback: 'https://placehold.co/800x400/0F3D3E/E5C687?text=Starlit+Rooftop+Reception',
    alt: 'Illustrative outdoor evening reception',
    caption: 'Evening reception',
    className: 'col-span-2 h-36 sm:h-46',
    bg: 'bg-royal-emeraldDark',
    overlay: true,
  },
];
