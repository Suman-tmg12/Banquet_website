import { useState } from 'react';
import { useModal } from '../../context/ModalContext';
import { submitTourRequest } from '../../api/tourRequests';
import { STATUS_STYLES } from '../../utils/calendar';
import { useAvailability } from '../../hooks/useAvailability';
import BSDatePicker, { formatBSLabel } from '../ui/BSDatePicker';
import {
  BS_MONTHS_EN,
  BS_MONTHS_NP,
  BS_WEEKDAYS_NP,
  getMonthCells,
  getTodayBS,
  toADDateStr,
  toADLabel,
  toNepaliDigits,
} from '../../utils/nepaliCalendar';

// Compares BS calendar dates only, so the time of day never affects the result.
function isBeforeToday(year, month, day, today) {
  if (year !== today.year) return year < today.year;
  if (month !== today.month) return month < today.month;
  return day < today.day;
}

function formatNepaliLabel(year, month, day) {
  return `${BS_MONTHS_NP[month]} ${toNepaliDigits(day)}, ${toNepaliDigits(year)}`;
}

function joinNames(names) {
  if (names.length <= 1) return names.join('');
  return `${names.slice(0, -1).join(', ')} & ${names[names.length - 1]}`;
}

function TourRequestReceived({ eventDateLabel, tourDateLabel, preferredTime, reference }) {
  const { close } = useModal();
  return (
    <div className="space-y-4 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-2xl text-emerald-700">
        <i className="fa-solid fa-calendar-check" />
      </div>
      <h3 className="card-title text-royal-burgundy">Tour Request Received</h3>
      <p className="text-sm leading-6 text-gray-600">
        Your preferred tour visit is <strong>{tourDateLabel}</strong> at <strong>{preferredTime}</strong>; your planned
        event date is <strong>{eventDateLabel}</strong>. Our team will contact you to confirm the visit. This request
        is not confirmed until then.
      </p>
      <p className="text-xs font-semibold text-gray-500">Reference: {reference}</p>
      <button
        type="button"
        onClick={close}
        className="w-full rounded-xl bg-royal-burgundy py-3 text-sm font-bold text-royal-goldLight"
      >
        Wonderful, Thank You
      </button>
    </div>
  );
}

function TourBookingForm({ eventDateLabel, eventDateAd, eventDateBsLabel }) {
  const { open } = useModal();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [tourDate, setTourDate] = useState(null);
  const [preferredTime, setPreferredTime] = useState('Morning (11:00 AM)');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (isSubmitting) return;

    setError('');
    if (!tourDate) {
      setError('Select your preferred tour visit date.');
      return;
    }

    const preferredTourDateAd = toADDateStr(tourDate.year, tourDate.month, tourDate.day);
    if (preferredTourDateAd === eventDateAd) {
      setError('Choose a tour visit date different from your event date.');
      return;
    }

    setIsSubmitting(true);
    let saved;
    try {
      saved = await submitTourRequest({
        name: name.trim(),
        phone: phone.trim(),
        eventDateAd,
        eventDateBsLabel,
        preferredTourDateAd,
        preferredTourDateBsLabel: formatBSLabel(tourDate),
        preferredTime,
      });
    } catch (err) {
      setError(err.message || 'Could not save your tour request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
    if (saved) {
      open(
        <TourRequestReceived
          eventDateLabel={eventDateLabel}
          tourDateLabel={`${formatBSLabel(tourDate)} (AD: ${preferredTourDateAd})`}
          preferredTime={preferredTime}
          reference={saved.reference}
        />
      );
    }
  }

  return (
    <div className="space-y-4">
      <span className="eyebrow text-royal-burgundy">Visit the venue</span>
      <h3 className="card-title text-royal-charcoal">Request a venue tour</h3>
      <p className="text-xs text-gray-600 sm:text-sm">
        Planned Event Date: <strong className="text-royal-burgundy">{eventDateLabel}</strong>
      </p>
      <form onSubmit={handleSubmit} className="space-y-3 pt-2">
        <input
          type="text"
          required
          maxLength={120}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your Full Name *"
          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm focus:border-royal-burgundy"
        />
        <input
          type="tel"
          required
          maxLength={20}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Mobile / WhatsApp Number *"
          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm focus:border-royal-burgundy"
        />
        <div>
          <p className="mb-1.5 text-xs font-semibold text-gray-700">Preferred Tour Visit Date *</p>
          <BSDatePicker
            value={tourDate}
            onChange={(date) => {
              setTourDate(date);
              setError('');
            }}
            allowToday={false}
            purposeLabel="Preferred Tour Visit Date"
            ariaLabel="Preferred tour visit date"
            excludedDate={eventDateAd}
            inputClassName="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm focus:border-royal-burgundy"
          />
          <p className="mt-1 text-xs leading-5 text-gray-500">Choose a future day other than your event date.</p>
        </div>
        <label className="block text-xs font-semibold text-gray-700">
          Preferred Tour Time *
        <select
          value={preferredTime}
          onChange={(e) => setPreferredTime(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm font-normal focus:border-royal-burgundy"
        >
          <option value="Morning (11:00 AM)">Morning (11:00 AM)</option>
          <option value="Afternoon (3:00 PM)">Afternoon (3:00 PM)</option>
          <option value="Evening Lighting Showcase (6:30 PM)">Evening Lighting Showcase (6:30 PM)</option>
        </select>
        </label>
        <p className="text-xs text-gray-500">
          Tour date and time are preferences only. Our team will confirm the visit.
        </p>
        {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-royal-burgundy py-3.5 text-sm font-bold text-royal-goldLight shadow-md transition hover:bg-royal-burgundyDark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? 'Sending request…' : 'Request a venue tour'}
        </button>
      </form>
    </div>
  );
}

export default function DateChecker() {
  const { open } = useModal();
  const [today] = useState(getTodayBS);
  const [year, setYear] = useState(today.year);
  const [month, setMonth] = useState(today.month);
  const [selectedDay, setSelectedDay] = useState(today.day);

  // Live data from the backend (bookings + blocked dates + halls)
  const availability = useAvailability(year, month);
  const hasData = !availability.loading && !availability.error;

  const isViewingCurrentMonth = year === today.year && month === today.month;
  const isPrevDisabled = year < today.year || (year === today.year && month <= today.month);

  // Status of one day of the month being viewed
  function getDay(day) {
    if (!hasData) return { status: 'unknown', blocked: false, openHalls: [] };
    if (bookableHalls.length === 0) {
      return { status: 'unavailable', blocked: false, bookingCount: 0, openHalls: [] };
    }
    const entry = availability.days[toADDateStr(year, month, day)];
    return entry ?? { status: 'available', blocked: false, openHalls: null };
  }

  const bookableHalls = availability.halls.filter((h) => h.available).map((h) => h.name);

  // Text under the date heading, built from the real hall names
  function describeDay(entry) {
    if (entry.status === 'unavailable') {
      return 'No halls are currently enabled for event bookings. Please contact the venue.';
    }
    if (entry.status === 'unknown') {
      return availability.loading
        ? 'Checking live availability...'
        : STATUS_STYLES.unknown.subtext;
    }
    if (entry.status === 'available') {
      if (bookableHalls.length === 0) return STATUS_STYLES.available.subtext;
      return `${joinNames(bookableHalls)} ${bookableHalls.length === 1 ? 'is' : 'are'} available.`;
    }
    if (entry.status === 'limited') {
      return 'Booked shifts and remaining availability by hall:';
    }
    if (entry.blocked) {
      return 'The palace is closed for event bookings on this date. Try another date; you can still request a tour.';
    }
    return STATUS_STYLES.booked.subtext;
  }

  const cells = getMonthCells(year, month);
  const isPastSelection = isBeforeToday(year, month, selectedDay, today);
  const selectedEntry = getDay(selectedDay);
  const status = selectedEntry.status;
  const style = STATUS_STYLES[status];
  const badgeText = status === 'unknown' && availability.loading ? 'Checking...' : style.badgeText;
  const dateLabel = formatNepaliLabel(year, month, selectedDay);
  const adLabel = toADLabel(year, month, selectedDay);

  function changeMonth(delta) {
    let nextMonth = month + delta;
    let nextYear = year;
    if (nextMonth > 11) {
      nextMonth = 0;
      nextYear++;
    } else if (nextMonth < 0) {
      nextMonth = 11;
      nextYear--;
    }

    // Never browse to a month before the current one.
    if (nextYear < today.year || (nextYear === today.year && nextMonth < today.month)) return;

    // Stop at the end of the converter's supported range instead of crashing.
    try {
      getMonthCells(nextYear, nextMonth);
    } catch {
      return;
    }

    setMonth(nextMonth);
    setYear(nextYear);
    const isNowCurrentMonth = nextYear === today.year && nextMonth === today.month;
    setSelectedDay(isNowCurrentMonth ? today.day : 15);
  }

  return (
    <section id="availability" className="section-shell section-space">
      <div className="overflow-hidden rounded-2xl border border-royal-gold/25 bg-white shadow-lg">
        <div className="grid lg:grid-cols-12">
          {/* Info panel */}
          <div className="flex flex-col justify-between space-y-8 bg-royal-emeraldDark p-8 text-white sm:p-10 lg:col-span-5">
            <div>
              <span className="eyebrow inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-royal-goldLight">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 motion-reduce:animate-none" />
                Venue availability
              </span>
              <h2 className="section-title mt-4 text-white">Check a date</h2>
              <p className="section-copy mt-3 text-royal-cream/80">
                Select a date to view current hall availability. You can also send a request to arrange a venue visit.
              </p>
            </div>

            <div className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm">
              <div className="flex items-center gap-3">
                <span className="h-4 w-4 rounded-md border border-emerald-400 bg-emerald-500/30" />
                <span>
                  {availability.error
                    ? 'Availability could not be loaded'
                    : availability.loading
                      ? 'Checking hall availability...'
                      : bookableHalls.length > 0
                        ? `${bookableHalls.length} hall${bookableHalls.length === 1 ? '' : 's'} enabled for bookings`
                        : 'No halls enabled for bookings'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="h-4 w-4 rounded-md border border-amber-400 bg-amber-500/30" />
                <span>Limited Availability</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="h-4 w-4 rounded-md border border-rose-400 bg-rose-500/30" />
                <span>Fully Reserved</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs leading-5 text-royal-goldLight/90">
              <i className="fa-solid fa-gift text-royal-gold" />
              <span>Contact the team to discuss your event or arrange a venue visit.</span>
            </div>
          </div>

          {/* Calendar */}
          <div className="min-w-0 p-5 sm:p-8 lg:col-span-7 lg:p-10">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="font-serif text-2xl font-bold text-royal-charcoal sm:text-3xl">
                  {BS_MONTHS_NP[month]} {toNepaliDigits(year)}
                </h3>
                <p className="text-xs tracking-wider text-gray-500 uppercase">
                  {BS_MONTHS_EN[month]} {year} BS
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => changeMonth(-1)}
                  disabled={isPrevDisabled}
                  aria-label="Previous Month"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 text-royal-charcoal transition hover:border-royal-burgundy disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-gray-200"
                >
                  <i className="fa-solid fa-chevron-left text-xs" />
                </button>
                <button
                  type="button"
                  onClick={() => changeMonth(1)}
                  aria-label="Next Month"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 text-royal-charcoal transition hover:border-royal-burgundy"
                >
                  <i className="fa-solid fa-chevron-right text-xs" />
                </button>
              </div>
            </div>

            <div className="overflow-x-auto overscroll-x-contain">
              <div className="min-w-[23rem] sm:min-w-0">
                <div className="mb-2 grid grid-cols-7 gap-2 text-center text-xs font-bold tracking-wider text-gray-400">
                  {BS_WEEKDAYS_NP.map((day) => (
                    <div key={day}>{day}</div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-2">
                  {cells.map((day, index) => {
                if (day === null) return <div key={`blank-${index}`} className="p-2" />;

                const isPast = isBeforeToday(year, month, day, today);
                const isToday = isViewingCurrentMonth && day === today.day;
                const isSelected = day === selectedDay;
                const dayEntry = getDay(day);
                const dayStatus = dayEntry.status;

                const cellClass = isPast
                  ? 'cursor-not-allowed border-gray-100 bg-gray-50 text-gray-300 line-through'
                  : STATUS_STYLES[dayStatus].cell;

                return (
                  <button
                    key={day}
                    type="button"
                    disabled={isPast}
                    onClick={() => setSelectedDay(day)}
                    aria-label={isPast ? `${BS_MONTHS_NP[month]} ${toNepaliDigits(day)} has passed` : undefined}
                    aria-current={isToday ? 'date' : undefined}
                    aria-pressed={isSelected && !isPast}
                    className={`flex min-h-11 flex-col items-center justify-center rounded-xl border p-2.5 text-xs transition sm:p-3 sm:text-sm ${cellClass} ${
                      isSelected && !isPast ? 'scale-105 font-bold ring-2 ring-royal-burgundy shadow-sm' : ''
                    }`}
                  >
                    <span>{toNepaliDigits(day)}</span>
                    {isToday && <span className="mt-0.5 h-1 w-1 rounded-full bg-royal-burgundy" />}
                    {!isPast && dayEntry.blocked && (
                      <span className="mt-1 text-[9px] leading-none font-bold tracking-tighter text-rose-700 uppercase sm:text-[10px]">
                        Closed
                      </span>
                    )}
                    {!isPast && !dayEntry.blocked && dayEntry.bookingCount > 0 && (
                      <span className="mt-1 rounded-full bg-royal-burgundy px-1.5 py-0.5 text-[9px] leading-none font-bold whitespace-nowrap text-royal-goldLight sm:text-[10px]">
                        {dayEntry.bookingCount} Event{dayEntry.bookingCount > 1 ? 's' : ''}
                      </span>
                    )}
                  </button>
                );
                  })}
                </div>
              </div>
            </div>

            {availability.error && (
              <div role="alert" className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-600">
                <p>Live availability could not be loaded. You can retry or contact us to confirm your date.</p>
                <button
                  type="button"
                  onClick={availability.retry}
                  disabled={availability.loading}
                  className="min-h-11 rounded-lg border border-gray-300 px-3 py-1.5 font-semibold text-gray-700 disabled:opacity-50"
                >
                  Retry
                </button>
              </div>
            )}

            <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-royal-gold/40 bg-royal-cream p-5 sm:flex-row sm:items-center">
              <div>
                <span className={`mb-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-bold tracking-wider uppercase ${style.badge}`}>
                  {badgeText}
                </span>
                <h4 className="font-serif text-xl font-bold text-royal-charcoal">{dateLabel}</h4>
                <p className="mt-0.5 text-xs text-gray-500">AD: {adLabel}</p>
                <p className="mt-0.5 text-xs text-gray-600">{describeDay(selectedEntry)}</p>
                {(status === 'limited' || (status === 'booked' && selectedEntry.hallAvailability?.length > 0)) && (
                  <ul className="mt-1 space-y-0.5 text-xs text-gray-600">
                    {selectedEntry.hallAvailability
                      ? selectedEntry.hallAvailability.map((hall) => (
                        <li key={hall.name}>
                          <span className="font-semibold text-royal-charcoal">{hall.name}</span>:{' '}
                          {hall.bookedShifts.length > 0 ? (
                            <span className="font-semibold text-rose-700">Booked: {joinNames(hall.bookedShifts)}</span>
                          ) : (
                            <span>No shifts booked</span>
                          )}
                          {hall.bookedShifts.length === 0 ? (
                            <span className="text-emerald-800"> · All shifts available</span>
                          ) : hall.freeShifts.length > 0 ? (
                            <span className="text-emerald-800"> · Available: {joinNames(hall.freeShifts)}</span>
                          ) : (
                            <span className="text-rose-700"> · No shifts available</span>
                          )}
                        </li>
                      ))
                      : selectedEntry.openHalls.map((hall) => (
                        <li key={hall.name}>
                          <span className="font-semibold text-royal-charcoal">{hall.name}</span>:{' '}
                          {hall.freeShifts.length === 4 ? 'fully open' : `${joinNames(hall.freeShifts)} available`}
                        </li>
                      ))}
                  </ul>
                )}
              </div>
              <button
                type="button"
                disabled={isPastSelection || status === 'unavailable'}
                onClick={() =>
                  open(
                    <TourBookingForm
                      eventDateLabel={`${dateLabel} (${adLabel})`}
                      eventDateAd={toADDateStr(year, month, selectedDay)}
                      eventDateBsLabel={dateLabel}
                    />
                  )
                }
                className="rounded-xl bg-royal-burgundy px-6 py-3 text-sm font-semibold whitespace-nowrap text-royal-goldLight shadow-md transition hover:bg-royal-burgundyDark disabled:cursor-not-allowed disabled:opacity-50"
              >
                {style.action}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}