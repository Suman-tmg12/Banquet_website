import { useState } from 'react';
import { NAV_LINKS } from '../../data/siteData';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-royal-gold/30 bg-royal-cream/95 shadow-sm backdrop-blur-md">
      <div className="section-shell">
        <div className="flex h-20 items-center justify-between">
          <a href="#" className="group flex min-w-0 items-center gap-2 sm:gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-royal-gold bg-royal-burgundy text-royal-gold shadow-md transition group-hover:scale-105 sm:h-11 sm:w-11">
              <i className="fa-solid fa-chess-queen text-xl" />
            </div>
            <div className="min-w-0">
              <span className="block whitespace-nowrap font-serif text-lg leading-none font-bold tracking-tight text-royal-burgundy sm:text-2xl">
                Royal Heritage
              </span>
              <span className="mt-1 hidden text-xs font-semibold tracking-[0.16em] text-royal-goldDark uppercase sm:block">
                Party Palace & Events
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-royal-charcoal xl:gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="transition hover:text-royal-burgundy">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <a
              href="#availability"
              className="hidden items-center gap-2 rounded-full border border-royal-burgundy px-4 py-2.5 text-sm font-semibold text-royal-burgundy transition hover:bg-royal-burgundy hover:text-white sm:inline-flex"
            >
              <i className="fa-regular fa-calendar-check" />
              <span>Check Date</span>
            </a>
            <a
              href="#estimator"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-royal-burgundy px-2 py-2.5 text-xs font-semibold text-royal-goldLight shadow-md transition hover:bg-royal-burgundyDark sm:px-5 sm:text-sm"
            >
              <span className="whitespace-nowrap sm:hidden">Quote</span>
              <span className="hidden whitespace-nowrap sm:inline">Instant Quote</span>
              <i className="fa-solid fa-arrow-right text-xs" />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label="Toggle Menu"
              aria-expanded={menuOpen}
              className="min-h-11 min-w-11 rounded-xl p-2.5 text-royal-burgundy hover:bg-royal-creamDark lg:hidden"
            >
              <i className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'} text-xl`} />
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="space-y-3 border-t border-royal-gold/20 bg-royal-cream px-6 py-4 shadow-lg lg:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-2 text-base font-medium text-royal-charcoal hover:text-royal-burgundy"
            >
              {link.mobileLabel}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}