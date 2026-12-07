import ImageWithFallback from '../ui/ImageWithFallback';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-royal-burgundyDark text-white">
      <div className="section-shell section-space relative">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 text-center lg:col-span-7 lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-royal-gold/40 bg-white/10 px-4 py-1.5 text-xs font-medium tracking-wider text-royal-goldLight uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-royal-gold" />
              <span>Royal Heritage · Banquet & Events</span>
            </div>

            <h1 className="hero-title mx-auto max-w-[13ch] text-white lg:mx-0">
              A welcoming place for your next celebration.
            </h1>

            <p className="section-copy mx-auto max-w-2xl font-light text-royal-cream/85 lg:mx-0">
              Choose from three spaces for weddings, receptions, family ceremonies, and gatherings. Check a date or build
              an estimate to start planning.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:flex-row lg:justify-start">
              <a
                href="#availability"
                className="flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-linear-to-r from-royal-gold to-royal-goldLight px-8 py-3.5 text-sm font-bold text-royal-burgundyDark shadow-lg transition hover:-translate-y-0.5 hover:shadow-royal-gold/30 sm:w-auto"
              >
                <i className="fa-regular fa-calendar-check text-lg" />
                <span>Check availability</span>
              </a>
              <a
                href="#estimator"
                className="flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full border border-royal-gold/50 bg-white/10 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 sm:w-auto"
              >
                <span>Build an estimate</span>
              </a>
            </div>

            <div className="mx-auto flex max-w-lg flex-wrap justify-center gap-x-6 gap-y-2 border-t border-white/15 pt-6 text-xs leading-relaxed text-royal-cream/75 lg:mx-0 lg:justify-start sm:text-sm">
              <span>Three venue spaces</span>
              <span>Online estimate</span>
              <span>Nepali date calendar</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-royal-gold/40 bg-royal-burgundy p-2.5 shadow-xl sm:p-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-royal-emeraldDark">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80"
                  fallback="https://placehold.co/800x1000/4A0E1C/E5C687?text=Grand+Royal+Chandelier+Ballroom"
                  alt="Illustrative photo of a ballroom set for an event"
                  className="h-full w-full object-cover object-center transition duration-500 hover:scale-[1.02] motion-reduce:transform-none motion-reduce:transition-none"
                />
                <div className="absolute inset-0 bg-linear-to-t from-royal-burgundyDark via-transparent to-transparent" />

                <div className="absolute right-5 bottom-5 left-5 rounded-2xl border border-royal-gold/40 bg-royal-cream/95 p-4 text-royal-charcoal shadow-lg backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="eyebrow text-royal-burgundy">
                        Venue inspiration
                      </span>
                      <h3 className="card-title mt-0.5 text-royal-charcoal">Grand Banquet Hall</h3>
                    </div>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-royal-burgundy text-royal-gold">
                      <i className="fa-solid fa-champagne-glasses" />
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-gray-600">Illustrative photo · Ask us for current venue photos</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}