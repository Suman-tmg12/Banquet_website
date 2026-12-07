import { useState } from 'react';
import { VENUES } from '../../data/siteData';
import ImageWithFallback from '../ui/ImageWithFallback';

const FILTERS = [
  { id: 'all', label: 'All Venues (3)' },
  { id: 'grand', label: 'Grand Banquet Hall' },
  { id: 'rooftop', label: 'Crystal Rooftop Lawn' },
  { id: 'lounge', label: 'Royal Durbar Lounge' },
];

const ACCENT = {
  burgundy: {
    badge: 'bg-royal-burgundy/90',
    text: 'text-royal-burgundy',
    hover: 'hover:bg-royal-burgundy',
  },
  emerald: {
    badge: 'bg-royal-emerald/90',
    text: 'text-royal-emerald',
    hover: 'hover:bg-royal-emerald',
  },
};

export default function Venues({ onEstimateVenue }) {
  const [filter, setFilter] = useState('all');
  const visibleVenues = VENUES.filter((venue) => filter === 'all' || venue.category === filter);

  return (
    <section id="venues" className="section-shell section-space">
      <div className="section-intro">
        <span className="eyebrow text-royal-burgundy">Find your space</span>
        <h2 className="section-title mt-2 text-royal-charcoal">Three spaces for different celebrations</h2>
        <p className="section-copy mt-4 text-gray-600">
          Compare guest capacities and choose a venue to start an estimate. Contact the team to confirm layouts and services.
        </p>
      </div>

      <div className="mb-10 flex flex-wrap justify-center gap-2.5 sm:gap-3" role="tablist">
        {FILTERS.map((item) => {
          const active = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(item.id)}
              className={`min-h-11 rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                active
                  ? 'border-royal-burgundy bg-royal-burgundy text-royal-goldLight'
                  : 'border-royal-gold/40 bg-white text-royal-charcoal hover:bg-royal-creamDark'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {visibleVenues.map((venue) => {
          const accent = ACCENT[venue.accent];
          return (
            <div
              key={venue.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-royal-gold/25 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="relative h-64 overflow-hidden bg-royal-burgundyDark">
                <ImageWithFallback
                  src={venue.image}
                  fallback={venue.fallback}
                  alt={`Illustrative event-space photo for ${venue.name}`}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02] motion-reduce:transform-none motion-reduce:transition-none"
                />
                <span
                  className={`absolute top-4 left-4 rounded-full ${accent.badge} px-3.5 py-1.5 text-xs font-bold tracking-wide text-royal-goldLight backdrop-blur-sm`}
                >
                  <i className="fa-solid fa-users mr-1.5" />
                  {venue.tag}
                </span>
                <span className="absolute right-4 bottom-4 rounded-full bg-black/65 px-3 py-1 text-xs font-medium text-white">
                  Illustrative photo
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between space-y-5 p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="card-title text-royal-charcoal">{venue.name}</h3>
                    <span className={`rounded-lg bg-royal-cream px-2.5 py-1 text-xs font-semibold ${accent.text}`}>
                      {venue.tagline}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-gray-600">{venue.description}</p>

                  <div className="mt-5 grid grid-cols-2 gap-3 border-t border-gray-100 pt-4 text-xs font-medium leading-5 text-gray-700">
                    {venue.amenities.map((amenity) => (
                      <span key={amenity.label} className="flex items-center gap-2">
                        <i className={`fa-solid ${amenity.icon} text-royal-goldDark`} />
                        {amenity.label}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onEstimateVenue(venue)}
                  className={`min-h-11 w-full cursor-pointer rounded-xl border border-royal-gold/40 bg-royal-cream py-2.5 text-sm font-semibold ${accent.text} transition ${accent.hover} hover:text-royal-goldLight`}
                >
                  Estimate this venue
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}