import { useEffect, useState } from 'react';
import {
  ADDONS,
  CATERING_TIERS,
  EVENT_TYPES,
  REQUIREMENT_CHIPS,
  TIME_SLOTS,
} from '../../data/siteData';
import {
  calculateEstimate,
  formatUSD,
  getRecommendedVenueNote,
  getVenueBaseFee,
  getVenueById,
} from '../../utils/pricing';
import { useModal } from '../../context/ModalContext';
import { getTodayBS, toADLabel } from '../../utils/nepaliCalendar';
import BSDatePicker, { formatBSLabel } from '../ui/BSDatePicker';
import { submitQuote } from '../../api/quotes';
import { loadPublicCatalog } from '../../api/catalog';

const NOTES_LIMIT = 500;

// "Nov 17, 2026" -> "2026-11-17" (null if the label can't be parsed)
function adLabelToISO(label) {
  const d = new Date(label);
  if (Number.isNaN(d.getTime())) return null;
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

// Event date is a BS date object { year, month, day }; defaults to today.
function makeEmptyForm() {
  return {
    name: '',
    phone: '',
    email: '',
    date: getTodayBS(),
    timeSlot: TIME_SLOTS[2],
    notes: '',
  };
}

const NOTE_TONE = {
  ok: 'text-royal-emerald',
  tip: 'text-royal-goldDark',
  warn: 'text-rose-700',
};

function QuoteConfirmation({ details }) {
  const { close } = useModal();
  return (
    <div className="max-h-[75vh] space-y-4 overflow-y-auto pr-1 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl text-emerald-700">
        <i className="fa-solid fa-crown" />
      </div>
      <h3 className="card-title text-royal-burgundy">Estimate request received</h3>
      <p className="text-sm leading-6 text-gray-600">
        Thank you, <strong className="text-royal-charcoal">{details.name}</strong>. Your estimate for a{' '}
        <strong>{details.eventType}</strong> ({details.guests} guests) at <strong>{details.venue}</strong> on{' '}
        <strong>{details.date}</strong> is <strong className="text-royal-burgundy">{details.total}</strong>.
        This request is not a confirmed booking.
      </p>
      <div className="space-y-1.5 rounded-2xl border border-royal-gold/30 bg-white p-4 text-left text-xs text-gray-700">
        <p><strong>Reference:</strong> {details.ref}</p>
        <p><strong>Time Slot:</strong> {details.timeSlot}</p>
        <p><strong>Catering Tier:</strong> {details.catering}</p>
        <p><strong>Add-Ons:</strong> {details.addons.length ? details.addons.join(', ') : 'None selected'}</p>
        <p><strong>Contact:</strong> {details.phone}{details.email ? ` · ${details.email}` : ''}</p>
        {details.notes && (
          <div className="border-t border-gray-100 pt-2">
            <p><strong>Your Requirements:</strong></p>
            <p className="mt-1 break-words whitespace-pre-wrap text-gray-600">{details.notes}</p>
          </div>
        )}
        <p className="border-t border-gray-100 pt-2">
          <strong>Next step:</strong> Our team will contact you to discuss availability and your requirements.
        </p>
      </div>
      <button
        type="button"
        onClick={close}
        className="w-full rounded-xl bg-royal-burgundy py-3.5 text-sm font-bold text-royal-goldLight"
      >
        Done
      </button>
    </div>
  );
}

export default function Estimator({ guests, onGuestsChange, venueId, onVenueChange }) {
  const { open } = useModal();
  const [catalog, setCatalog] = useState(null);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [catalogError, setCatalogError] = useState('');
  const [catalogRetry, setCatalogRetry] = useState(0);
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [cateringName, setCateringName] = useState(CATERING_TIERS[1].name);
  const [selectedAddonIds, setSelectedAddonIds] = useState(
    () => new Set(ADDONS.filter((addon) => addon.defaultSelected).map((addon) => addon.id)),
  );
  const [form, setForm] = useState(makeEmptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    let controller;
    let active = true;

    async function refreshCatalog() {
      controller?.abort();
      const requestController = new AbortController();
      controller = requestController;
      setCatalogLoading(true);
      setCatalogError('');

      try {
        const currentCatalog = await loadPublicCatalog(requestController.signal);
        if (active && !requestController.signal.aborted) setCatalog(currentCatalog);
      } catch (error) {
        if (active && !requestController.signal.aborted && error.name !== 'AbortError') {
          setCatalogError(error.message);
        }
      } finally {
        if (active && !requestController.signal.aborted) setCatalogLoading(false);
      }
    }

    const refreshOnFocus = () => refreshCatalog();
    refreshCatalog();
    window.addEventListener('focus', refreshOnFocus);
    return () => {
      active = false;
      controller?.abort();
      window.removeEventListener('focus', refreshOnFocus);
    };
  }, [catalogRetry]);

  if (catalogLoading) {
    return (
      <section id="estimator" className="section-space border-y border-royal-gold/25 bg-royal-creamDark/70">
        <p role="status" className="section-shell text-center text-sm text-gray-600">
          Loading current venue, catering, and add-on prices...
        </p>
      </section>
    );
  }

  if (catalogError || !catalog) {
    return (
      <section id="estimator" className="section-space border-y border-royal-gold/25 bg-royal-creamDark/70">
        <div className="section-shell max-w-3xl rounded-2xl border border-rose-300 bg-white p-6 text-center sm:p-8">
          <p role="alert" className="text-sm text-rose-800">
            {catalogError || 'Current prices are unavailable, so the estimator cannot create a quote.'}
          </p>
          <button
            type="button"
            onClick={() => setCatalogRetry((retry) => retry + 1)}
            className="mt-4 min-h-11 rounded-xl bg-royal-burgundy px-5 py-2.5 text-sm font-bold text-royal-goldLight"
          >
            Retry
          </button>
        </div>
      </section>
    );
  }

  // Safeguard guest count to prevent NaN if props are undefined
  const safeGuests = Number(guests) || 100;

  const venue = catalog.venues.find((item) => item.id === venueId) ?? getVenueById(venueId);
  const catering = catalog.cateringTiers.find((tier) => tier.name === cateringName) ?? catalog.cateringTiers[1];
  const selectedAddons = catalog.addons.filter((addon) => selectedAddonIds.has(addon.id));
  const estimate = calculateEstimate({
    guests: safeGuests,
    venue,
    cateringPerPlate: catering.price,
    selectedAddons,
  });
  const hallNote = getRecommendedVenueNote(safeGuests, venue);

  function toggleAddon(id) {
    setSelectedAddonIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function updateForm(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function addRequirement(text) {
    setForm((prev) => {
      if (prev.notes.includes(text)) return prev;
      const base = prev.notes.trimEnd();
      const next = base ? `${base}\n${text}` : text;
      return next.length > NOTES_LIMIT ? prev : { ...prev, notes: next };
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.date || submitting) return;

    const { year, month, day } = form.date;
    const bsLabel = formatBSLabel(form.date);
    const adLabel = toADLabel(year, month, day);

    setSubmitError('');
    setSubmitting(true);
    try {
      const saved = await submitQuote({
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        eventType: eventType.name,
        venueId: venue.id,
        guests: safeGuests,
        cateringTier: catering.name,
        addons: selectedAddons.map((addon) => ({ id: addon.id })),
        timeSlot: form.timeSlot,
        bsYear: year,
        bsMonth: month + 1, // picker months are 0-based; the database stores 1-12
        bsDay: day,
        eventDateBsLabel: bsLabel,
        eventDateAdLabel: adLabel,
        eventDateAd: adLabelToISO(adLabel),
        notes: form.notes.trim(),
      });

      open(
        <QuoteConfirmation
          details={{
            ref: saved.reference,
            name: form.name.trim(),
            phone: form.phone.trim(),
            email: form.email.trim(),
            date: `${bsLabel} (${adLabel})`,
            timeSlot: form.timeSlot,
            notes: form.notes.trim(),
            eventType: eventType.name,
            venue: venue.name,
            guests: safeGuests,
            catering: catering.name,
            addons: selectedAddons.map((addon) => addon.label),
            total: formatUSD(saved.total),
          }}
        />,
      );
      setForm(makeEmptyForm());
    } catch (err) {
      setSubmitError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="estimator" className="section-space border-y border-royal-gold/25 bg-royal-creamDark/70">
      <div className="section-shell">
        <div className="section-intro">
          <span className="eyebrow text-royal-burgundy">Plan your event</span>
          <h2 className="section-title mt-2 text-royal-charcoal">Build an event estimate</h2>
          <p className="section-copy mt-4 text-gray-600">
            Choose a venue, guest count, and catering tier to see an estimate. Send your details so the team can confirm availability and options.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left: configurator */}
          <div className="space-y-8 rounded-2xl border border-royal-gold/25 bg-white p-5 shadow-md sm:p-7 lg:col-span-7">
            {/* Step 1 */}
            <div>
              <p className="form-step-label mb-3 text-royal-burgundy">1. Select Celebration Type</p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {EVENT_TYPES.map((type) => {
                  const active = eventType.name === type.name;
                  return (
                    <button
                      key={type.name}
                      type="button"
                      onClick={() => setEventType(type)}
                      className={`rounded-2xl p-3.5 text-left transition ${
                        active
                          ? 'border-2 border-royal-burgundy bg-royal-burgundy text-white'
                          : 'border border-gray-200 bg-royal-cream/40 text-royal-charcoal hover:border-royal-gold'
                      }`}
                    >
                      <i
                        className={`fa-solid ${type.icon} mb-1.5 block ${active ? 'text-royal-gold' : 'text-royal-burgundy'}`}
                      />
                      <span className="block text-sm font-semibold">{type.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Venue */}
            <div className="border-t border-gray-100 pt-4">
              <p className="form-step-label mb-3 text-royal-burgundy">2. Choose Your Venue</p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {catalog.venues.map((option) => {
                  const active = option.id === venue.id;
                  const fee = getVenueBaseFee(option);
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => onVenueChange(option.id)}
                      aria-pressed={active}
                      className={`flex flex-col rounded-2xl p-3.5 text-left transition ${
                        active
                          ? 'border-2 border-royal-burgundy bg-royal-burgundy text-white shadow-md'
                          : 'border border-gray-200 bg-royal-cream/40 text-royal-charcoal hover:border-royal-gold'
                      }`}
                    >
                      <i className={`fa-solid ${option.icon} mb-1.5 ${active ? 'text-royal-gold' : 'text-royal-burgundy'}`} />
                      <span className="text-sm leading-tight font-semibold">{option.short}</span>
                      <span className={`mt-1 text-xs leading-4 ${active ? 'text-royal-goldLight' : 'text-gray-500'}`}>
                        {option.minGuests}–{option.capacity} guests
                      </span>
                      <span className={`mt-0.5 text-xs leading-4 font-semibold ${active ? 'text-white' : 'text-royal-burgundy'}`}>
                        From {formatUSD(fee)}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-xs text-gray-500">{venue.blurb}</p>
            </div>

            {/* Step 3: Guests */}
            <div className="border-t border-gray-100 pt-4">
              <div className="mb-3 flex items-center justify-between">
                <label htmlFor="guestSlider" className="form-step-label text-royal-burgundy">
                  3. Expected Guest Count
                </label>
                <div className="rounded-full bg-royal-burgundy px-4 py-1.5 text-sm font-bold text-royal-goldLight">
                  {safeGuests} Guests
                </div>
              </div>
              <input
                id="guestSlider"
                name="guests"
                type="range"
                min={venue.minGuests}
                max={venue.capacity}
                step="10"
                value={safeGuests}
                onChange={(e) => onGuestsChange(Number(e.target.value))}
                className="w-full"
              />
              <div className="mt-2 flex justify-between text-xs font-medium text-gray-500">
                <span>{venue.minGuests} (Minimum)</span>
                <span>{venue.capacity.toLocaleString('en-US')} (Venue Capacity)</span>
              </div>
              <p className={`mt-2 flex items-start gap-1.5 text-xs font-semibold ${NOTE_TONE[hallNote.tone]}`}>
                <i className={`fa-solid ${hallNote.icon} mt-0.5`} />
                <span>{hallNote.text}</span>
              </p>
            </div>

            {/* Step 4: Catering */}
            <div className="border-t border-gray-100 pt-4">
              <p className="form-step-label mb-3 text-royal-burgundy">
                4. Choose a catering tier (per guest)
              </p>
              <div className="grid gap-3.5 sm:grid-cols-3">
                {catalog.cateringTiers.map((tier) => {
                  const active = catering.name === tier.name;
                  return (
                    <button
                      key={tier.name}
                      type="button"
                      onClick={() => setCateringName(tier.name)}
                      className={`rounded-2xl p-4 text-left transition ${
                        active
                          ? 'border-2 border-royal-burgundy bg-royal-cream shadow-sm'
                          : 'border border-gray-200 bg-white hover:border-royal-gold'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-serif text-lg font-bold ${active ? 'text-royal-burgundy' : 'text-gray-800'}`}
                        >
                          {tier.label}
                        </span>
                        <span className="text-sm font-bold text-royal-burgundy">
                          Rs {tier.price}
                          <span className={`text-xs font-normal ${active ? 'text-gray-600' : 'text-gray-500'}`}>/guest</span>
                        </span>
                      </div>
                      <p className={`mt-1.5 text-xs ${active ? 'text-gray-600' : 'text-gray-500'}`}>{tier.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 5: Add-ons */}
            <div className="border-t border-gray-100 pt-4">
              <p className="form-step-label mb-3 text-royal-burgundy">5. Optional add-ons</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {catalog.addons.map((addon) => (
                  <label
                    key={addon.id}
                    htmlFor={`addon-${addon.id}`}
                    className="flex cursor-pointer items-start gap-3 rounded-2xl border border-gray-200 bg-royal-cream/30 p-3.5 transition hover:border-royal-gold"
                  >
                    <input
                      id={`addon-${addon.id}`}
                      name="addons"
                      value={addon.id}
                      type="checkbox"
                      checked={selectedAddonIds.has(addon.id)}
                      onChange={() => toggleAddon(addon.id)}
                      className="mt-1 h-4 w-4 rounded accent-royal-burgundy"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <span className="text-sm font-semibold text-royal-charcoal">{addon.label}</span>
                        <span className="text-xs font-bold text-royal-burgundy">+{formatUSD(addon.price)}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-gray-500">{addon.description}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Step 6: Notes */}
            <div className="border-t border-gray-100 pt-4">
              <div className="mb-3 flex items-center justify-between">
                <label htmlFor="eventNotes" className="form-step-label text-royal-burgundy">
                  6. Additional details
                </label>
                <span className={`text-xs ${form.notes.length >= NOTES_LIMIT ? 'font-bold text-rose-700' : 'text-gray-400'}`}>
                  {form.notes.length}/{NOTES_LIMIT}
                </span>
              </div>
              <div className="mb-3 flex flex-wrap gap-2">
                {REQUIREMENT_CHIPS.map((chip) => {
                  const added = form.notes.includes(chip);
                  return (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => addRequirement(chip)}
                      disabled={added}
                      className={`min-h-11 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                        added
                          ? 'border-royal-burgundy bg-royal-burgundy/10 text-royal-burgundy'
                          : 'border-royal-gold/40 bg-royal-cream/60 text-royal-charcoal hover:border-royal-burgundy'
                      }`}
                    >
                      {added ? <i className="fa-solid fa-check mr-1" /> : <i className="fa-solid fa-plus mr-1" />}
                      {chip}
                    </button>
                  );
                })}
              </div>
              <textarea
                id="eventNotes"
                name="notes"
                rows={4}
                maxLength={NOTES_LIMIT}
                value={form.notes}
                onChange={(e) => updateForm('notes', e.target.value)}
                placeholder="Tell us anything we should plan for: dietary needs, rituals or ceremony timings, seating, decor theme, accessibility, special guests…"
                className="w-full resize-y rounded-2xl border border-gray-200 bg-royal-cream/30 px-4 py-3 text-sm text-royal-charcoal placeholder:text-gray-400 focus:border-royal-burgundy"
              />
              <p className="mt-1.5 text-xs text-gray-500">
                Notes are included with your request. The team will confirm any additional costs.
              </p>
            </div>
          </div>

          {/* Right: live summary + inquiry */}
          <div className="sticky top-24 rounded-2xl border border-royal-gold/35 bg-royal-burgundyDark p-5 text-white shadow-xl sm:p-7 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <div>
                <span className="text-xs font-bold tracking-widest text-royal-gold uppercase">Estimate summary</span>
                <h3 className="card-title mt-0.5 text-white">{eventType.name}</h3>
                <p className="mt-0.5 text-xs text-royal-cream/70">
                  {venue.name} · {safeGuests} guests
                </p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-royal-gold">
                <span className="text-xl font-bold leading-none">रू</span>
              </div>
            </div>

            <div className="space-y-3 border-b border-white/15 py-5 text-sm">
              <div className="flex justify-between gap-3 text-royal-cream/85">
                <span>Venue fee ({venue.short})</span>
                <span className="font-semibold whitespace-nowrap text-white">{formatUSD(estimate.venueFee)}</span>
              </div>
              <div className="flex justify-between gap-3 text-royal-cream/85">
                <span>
                  {catering.label} ({safeGuests} guests)
                </span>
                <span className="font-semibold whitespace-nowrap text-white">{formatUSD(estimate.cateringTotal)}</span>
              </div>
              <div className="flex justify-between gap-3 text-royal-cream/85">
                <span>Selected add-ons ({estimate.addonCount})</span>
                <span className="font-semibold whitespace-nowrap text-white">{formatUSD(estimate.addonsTotal)}</span>
              </div>
            </div>

            {/* Total: price never wraps; the label column shrinks instead */}
            <div className="flex items-baseline justify-between gap-3 py-5">
              <div className="min-w-0">
                <span className="block text-xs tracking-wider text-royal-goldLight uppercase">Estimated total</span>
                <span className="text-xs leading-5 text-royal-cream/60">Final details and availability are confirmed by the team.</span>
              </div>
              <span className="shrink-0 font-serif text-3xl font-bold whitespace-nowrap text-royal-goldLight sm:text-4xl">
                {formatUSD(estimate.total)}
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5 pt-2">
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => updateForm('name', e.target.value)}
                  placeholder="Your Full Name *"
                  aria-label="Your full name"
                  autoComplete="name"
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-royal-gold"
                />
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => updateForm('phone', e.target.value)}
                  placeholder="Phone / WhatsApp *"
                  aria-label="Phone or WhatsApp number"
                  autoComplete="tel"
                  pattern="[0-9+\-\s]{7,15}"
                  title="Enter a valid phone number (digits, +, spaces or dashes)"
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-royal-gold"
                />
              </div>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={(e) => updateForm('email', e.target.value)}
                placeholder="Email (optional, for the PDF proposal)"
                aria-label="Email address (optional)"
                autoComplete="email"
                className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-royal-gold"
              />
              {/* Stacked (not side by side) so the long time-slot label fits */}
              <div className="grid items-start gap-3">
                <BSDatePicker
                  value={form.date}
                  onChange={(date) => updateForm('date', date)}
                  inputClassName="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white focus:border-royal-gold"
                  helperClassName="text-royal-cream/60"
                />
                <select
                  id="timeSlot"
                  name="timeSlot"
                  value={form.timeSlot}
                  onChange={(e) => updateForm('timeSlot', e.target.value)}
                  aria-label="Event time slot"
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white focus:border-royal-gold"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot} className="text-royal-charcoal">
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-royal-gold to-royal-goldLight py-3 text-sm font-bold text-royal-burgundyDark shadow-md transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
              >
                <i className={`fa-solid ${submitting ? 'fa-spinner fa-spin' : 'fa-paper-plane'}`} />
                <span>{submitting ? 'Sending your request…' : 'Send estimate request'}</span>
              </button>
              {submitError && (
                <p role="alert" className="rounded-xl border border-rose-300/40 bg-rose-500/15 px-4 py-3 text-xs text-rose-100">
                  <i className="fa-solid fa-circle-exclamation mr-1.5" />
                  {submitError}
                </p>
              )}
              <p className="text-center text-xs leading-5 text-royal-cream/60">
                An estimate request does not reserve a date. The team will confirm availability with you.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}