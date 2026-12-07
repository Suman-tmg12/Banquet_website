export default function Footer() {
  return (
    <footer className="border-t border-royal-gold/30 bg-royal-charcoal pt-16 pb-24 text-royal-cream/80">
      <div className="section-shell grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-royal-gold bg-royal-burgundy text-royal-gold">
              <i className="fa-solid fa-chess-queen" />
            </div>
            <span className="font-serif text-2xl font-bold text-white">Royal Heritage</span>
          </div>
          <p className="text-sm leading-relaxed text-royal-cream/70">
            Spaces for weddings, receptions, family celebrations, and other events. Send a request to discuss the venue,
            menu, and availability with our team.
          </p>
        </div>

        <div>
          <h4 className="mb-3 font-serif text-xl font-semibold text-royal-goldLight">Our spaces</h4>
          <ul className="space-y-2.5 text-sm leading-6">
            <li><a href="#venues" className="transition hover:text-royal-gold">Grand Banquet Hall (800 guests)</a></li>
            <li><a href="#venues" className="transition hover:text-royal-gold">Crystal Rooftop Lawn (400 guests)</a></li>
            <li><a href="#venues" className="transition hover:text-royal-gold">Royal Durbar Lounge (150 guests)</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-serif text-xl font-semibold text-royal-goldLight">Quick Planning</h4>
          <ul className="space-y-2.5 text-sm leading-6">
            <li><a href="#estimator" className="transition hover:text-royal-gold">Build an estimate</a></li>
            <li><a href="#availability" className="transition hover:text-royal-gold">Check a date</a></li>
            <li><a href="#catering" className="transition hover:text-royal-gold">Catering options</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-serif text-xl font-semibold text-royal-goldLight">Get in touch</h4>
          <div className="space-y-2 text-sm leading-6 text-royal-cream/75">
            <p className="lg:break-all xl:break-normal">
              <i className="fa-solid fa-envelope mr-2 text-royal-gold" />
              <a href="mailto:concierge@royalheritagepalace.com" className="transition hover:text-royal-gold">
                concierge@royalheritagepalace.com
              </a>
            </p>
            <p>Contact us to ask about a visit.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}