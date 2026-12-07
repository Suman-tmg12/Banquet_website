import { GALLERY_ITEMS } from '../../data/siteData';
import ImageWithFallback from '../ui/ImageWithFallback';

export default function Gallery() {
  return (
    <section id="gallery" className="section-shell section-space">
      <div className="section-intro">
        <span className="eyebrow text-royal-burgundy">Event inspiration</span>
        <h2 className="section-title mt-2 text-royal-charcoal">Ideas for your celebration</h2>
        <p className="section-copy mt-4 text-gray-600">
          These photos are illustrative, not photos of our venue. Contact us for current venue images and setup details.
        </p>
      </div>

      <div className="mb-16 grid grid-cols-2 gap-3 sm:gap-4 md:mb-20 md:grid-cols-4">
        {GALLERY_ITEMS.map((item) => (
          <div key={item.alt} className={`group relative overflow-hidden rounded-2xl shadow-sm transition hover:shadow-lg ${item.bg} ${item.className}`}>
            <ImageWithFallback
              src={item.src}
              fallback={item.fallback}
              alt={item.alt}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02] motion-reduce:transform-none motion-reduce:transition-none"
            />
            {item.overlay && (
              <div className="absolute inset-0 flex items-end bg-linear-to-t from-black/60 via-transparent to-transparent p-6">
                <span className="font-serif text-xl font-semibold text-white">{item.caption}</span>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-royal-gold/25 bg-royal-cream p-6 sm:p-9">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <span className="eyebrow text-royal-burgundy">Getting started</span>
          <h2 className="section-title mt-2 text-royal-charcoal">A few steps to plan your event</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[ 
            { number: '01', title: 'Choose a space', description: 'Compare capacities and select a venue that fits your gathering.' },
            { number: '02', title: 'Check your date', description: 'View current availability, then request a tour if you would like to visit.' },
            { number: '03', title: 'Send your details', description: 'Build an estimate and let the team follow up about your requirements.' },
          ].map((step) => (
            <div key={step.number} className="border-t border-royal-gold/40 pt-4">
              <span className="font-serif text-base font-semibold text-royal-goldDark">{step.number}</span>
              <h3 className="card-title mt-1 text-royal-charcoal">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}