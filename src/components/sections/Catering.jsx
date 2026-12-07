const CATERING_NOTES = [
  {
    icon: 'fa-list-check',
    title: 'Choose a package',
    description: 'Compare the available catering tiers and per-guest prices in the estimator.',
  },
  {
    icon: 'fa-carrot',
    title: 'Share dietary needs',
    description: 'Add dietary preferences or restrictions to your event request.',
  },
  {
    icon: 'fa-comments',
    title: 'Confirm the details',
    description: 'Ask the team to confirm menus, availability, and any additional costs before booking.',
  },
];

export default function Catering() {
  return (
    <section id="catering" className="section-space bg-royal-burgundyDark text-white">
      <div className="section-shell">
        <div className="section-intro">
          <span className="eyebrow text-royal-gold">Food & service</span>
          <h2 className="section-title mt-2 text-white">Plan a menu for your event</h2>
          <p className="section-copy mt-4 text-royal-cream/80">
            Start with a catering tier, then share your requirements. Menu options and final details should be confirmed with our team.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3 lg:gap-6">
          {CATERING_NOTES.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-royal-gold/25 bg-white/5 p-6 transition-colors hover:bg-white/10 sm:p-7"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-royal-gold/20 text-xl text-royal-gold">
                <i className={`fa-solid ${item.icon}`} />
              </div>
              <h3 className="card-title text-royal-goldLight">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-royal-cream/75">{item.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a
            href="#estimator"
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-royal-gold/50 px-6 py-3 text-sm font-semibold text-royal-goldLight transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-goldLight"
          >
            Compare catering tiers
          </a>
        </div>
      </div>
    </section>
  );
}