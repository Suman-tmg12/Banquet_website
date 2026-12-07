import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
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
import { useAvailability } from '../../hooks/useAvailability';
import { STATUS_STYLES } from '../../utils/calendar';

// Compares BS calendar dates only, so the time of day never matters
function isBeforeToday(year, month, day, today) {
  if (year !== today.year) return year < today.year;
  if (month !== today.month) return month < today.month;
  return day < today.day;
}

// e.g. "पुस ३, २०८३"
export function formatBSLabel(date) {
  return `${BS_MONTHS_NP[date.month]} ${toNepaliDigits(date.day)}, ${toNepaliDigits(date.year)}`;
}

// value / onChange use a BS date object: { year, month, day } (month is 0-based).
// The calendar opens as a centered pop-up; the date is applied when "Confirm date" is pressed.
// Past dates cannot be picked unless allowPast is set.
export default function BSDatePicker({
  value,
  onChange,
  inputClassName = '',
  helperClassName = 'text-gray-500',
  allowPast = false,
  allowToday = true,
  purposeLabel = 'Event Date',
  ariaLabel = 'Select event date',
  excludedDate,
}) {
  const today = getTodayBS();
  const selected = value ?? null;
  const [open, setOpen] = useState(false);
  const [view, setView] = useState({ year: today.year, month: today.month });
  const [draft, setDraft] = useState(selected);
  const availability = useAvailability(view.year, view.month);
  const hasAvailability = !availability.loading && !availability.error;
  const bookableHalls = availability.halls.filter((hall) => hall.available);

  // Escape closes the pop-up; page scroll is locked while it is open
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpen(false);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown, true);
    };
  }, [open]);

  const isPrevDisabled =
    !allowPast && (view.year < today.year || (view.year === today.year && view.month <= today.month));

  const openPicker = () => {
    // Keep an unselectable date from becoming the calendar's draft value.
    const selectedIsPast = selected && isBeforeToday(selected.year, selected.month, selected.day, today);
    const selectedIsToday =
      selected && selected.year === today.year && selected.month === today.month && selected.day === today.day;
    const selectedMatchesExcludedDate =
      selected && toADDateStr(selected.year, selected.month, selected.day) === excludedDate;
    const selectedIsSelectable =
      selected && !selectedMatchesExcludedDate &&
      (allowPast || (!selectedIsPast && (allowToday || !selectedIsToday)));
    const base = selectedIsSelectable ? selected : today;
    setView({ year: base.year, month: base.month });
    setDraft(selectedIsSelectable ? selected : null);
    setOpen(true);
  };

  const changeMonth = (delta) => {
    let m = view.month + delta;
    let y = view.year;
    if (m > 11) { m = 0; y += 1; }
    if (m < 0) { m = 11; y -= 1; }

    // Never browse to a month before the current one
    if (!allowPast && (y < today.year || (y === today.year && m < today.month))) return;

    setView({ year: y, month: m });
  };

  const jumpToToday = () => {
    setView({ year: today.year, month: today.month });
    setDraft(allowToday ? { year: today.year, month: today.month, day: today.day } : null);
  };

  const confirm = () => {
    if (!draft) return;
    onChange(draft);
    setOpen(false);
  };

  const label = selected ? formatBSLabel(selected) : 'मिति छान्नुहोस् (Select date)';
  const cells = getMonthCells(view.year, view.month);

  function getDayAvailability(day) {
    if (!hasAvailability) return { status: 'unknown', blocked: false, bookingCount: 0 };
    if (bookableHalls.length === 0) return { status: 'unavailable', blocked: false, bookingCount: 0 };

    const date = toADDateStr(view.year, view.month, day);
    return availability.days[date] ?? { status: 'available', blocked: false, bookingCount: 0 };
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={openPicker}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={selected ? `${ariaLabel}: ${label}` : ariaLabel}
        className={`${inputClassName} flex items-center justify-between text-left`}
      >
        <span>{label}</span>
        <i className="fa-solid fa-calendar-days text-xs text-gray-400"></i>
      </button>
      {selected && (
        <p className={`mt-1 text-xs ${helperClassName}`}>
          AD: {toADLabel(selected.year, selected.month, selected.day)}
        </p>
      )}

      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setOpen(false);
            }}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`Choose ${purposeLabel.toLowerCase()}`}
              className="animate-fade-in max-h-[95vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-royal-gold/60 bg-royal-cream p-5 shadow-xl sm:p-7 [@media(max-height:800px)]:sm:p-6"
            >
              <div className="mb-5 flex items-start justify-between gap-3">
                <div>
                  <span className="eyebrow text-royal-burgundy">{purposeLabel}</span>
                  <h3 className="card-title mt-1 text-royal-charcoal">Select Your Date</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close calendar"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-royal-creamDark text-royal-charcoal transition hover:bg-royal-burgundy hover:text-white"
                >
                  <i className="fa-solid fa-xmark"></i>
                </button>
              </div>

              <div className="rounded-2xl border border-royal-gold/30 bg-white p-4 sm:p-5 [@media(max-height:800px)]:sm:p-4">
                <div className="mb-4 flex items-center justify-between">
                  <button
                    type="button"
                    aria-label="Previous month"
                    disabled={isPrevDisabled}
                    onClick={() => changeMonth(-1)}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gray-200 text-royal-charcoal transition hover:border-royal-burgundy disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-gray-200"
                  >
                    <i className="fa-solid fa-chevron-left text-xs"></i>
                  </button>
                  <div className="text-center">
                    <p className="font-serif text-2xl font-semibold leading-tight text-royal-charcoal">
                      {BS_MONTHS_NP[view.month]} {toNepaliDigits(view.year)}
                    </p>
                    <p className="text-xs tracking-wider text-gray-500 uppercase">
                      {BS_MONTHS_EN[view.month]} {view.year} BS
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Next month"
                    onClick={() => changeMonth(1)}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gray-200 text-royal-charcoal transition hover:border-royal-burgundy"
                  >
                    <i className="fa-solid fa-chevron-right text-xs"></i>
                  </button>
                </div>

                <div className="overflow-x-auto overscroll-x-contain">
                  <div className="min-w-[23rem] sm:min-w-0">
                    <div className="mb-2 grid grid-cols-7 gap-1.5 text-center text-xs font-bold tracking-wider text-gray-400 sm:gap-2">
                      {BS_WEEKDAYS_NP.map((d) => <div key={d}>{d}</div>)}
                    </div>

                    <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
                      {cells.map((day, i) => {
                    if (day === null) return <div key={`b-${i}`}></div>;

                    const dayLabel = `${BS_MONTHS_EN[view.month]} ${day}, ${view.year} BS`;
                    const dayAvailability = getDayAvailability(day);
                    const isSelected =
                      draft && draft.year === view.year && draft.month === view.month && draft.day === day;
                    const isToday = today.year === view.year && today.month === view.month && today.day === day;
                    const isExcludedDate = toADDateStr(view.year, view.month, day) === excludedDate;
                    const isDisabledDate =
                      isExcludedDate ||
                      (!allowPast && (isBeforeToday(view.year, view.month, day, today) || (!allowToday && isToday)));
                    const disabledReason = isExcludedDate
                      ? 'is your event date; choose a different tour date'
                      : isToday
                        ? 'is today; choose a future date'
                        : 'has passed';
                    const availabilityLabel = dayAvailability.blocked
                      ? ', closed for events'
                      : dayAvailability.bookingCount > 0
                        ? `, ${dayAvailability.bookingCount} existing event${dayAvailability.bookingCount === 1 ? '' : 's'}`
                        : dayAvailability.status === 'booked'
                          ? ', fully reserved'
                          : '';

                    if (isDisabledDate) {
                      return (
                        <button
                          key={day}
                          type="button"
                          disabled
                          aria-label={`${dayLabel} ${disabledReason}`}
                          className="h-11 cursor-not-allowed rounded-xl border border-gray-100 bg-gray-50 text-sm text-gray-300 line-through sm:h-12 [@media(max-height:800px)]:sm:h-11"
                        >
                          {toNepaliDigits(day)}
                        </button>
                      );
                    }

                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => setDraft({ year: view.year, month: view.month, day })}
                        aria-label={`${dayLabel}${availabilityLabel}`}
                        aria-current={isToday ? 'date' : undefined}
                        aria-pressed={isSelected}
                        className={`flex min-h-14 flex-col items-center justify-center rounded-xl border px-1 py-1 text-sm transition sm:text-base ${
                          dayAvailability.blocked
                            ? 'border-rose-300 bg-rose-100 text-rose-900'
                            : STATUS_STYLES[dayAvailability.status].cell
                        } ${
                          isSelected
                            ? 'scale-105 border-royal-burgundy bg-royal-burgundy font-bold text-royal-goldLight shadow-md ring-2 ring-royal-burgundy'
                            : isToday
                              ? 'font-bold ring-1 ring-royal-burgundy'
                              : ''
                        }`}
                      >
                        {day}
                        {!dayAvailability.blocked && dayAvailability.bookingCount > 0 && (
                          <span className="mt-1 rounded-full bg-royal-burgundy px-1.5 py-0.5 text-[9px] leading-none font-bold whitespace-nowrap text-royal-goldLight sm:text-[10px]">
                            {dayAvailability.bookingCount} Event{dayAvailability.bookingCount === 1 ? '' : 's'}
                          </span>
                        )}
                        {dayAvailability.blocked && (
                          <span className="mt-1 rounded-full bg-rose-100 px-1.5 py-0.5 text-[9px] leading-none font-bold text-rose-800 sm:text-[10px]">
                            Closed
                          </span>
                        )}
                      </button>
                    );
                      })}
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-600" aria-label="Availability legend">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded border border-emerald-200 bg-emerald-50" />
                    Available
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded border border-amber-200 bg-amber-50" />
                    Limited
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded border border-rose-200 bg-rose-50" />
                    Fully reserved
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded border border-rose-300 bg-rose-100" />
                    Closed
                  </span>
                </div>
              </div>

              {availability.loading && (
                <p className="mt-3 text-xs text-gray-500" aria-live="polite">Checking live event availability...</p>
              )}
              {availability.error && (
                <div role="alert" className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-600">
                  <p>Live event availability could not be loaded. You can still select a date.</p>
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
              {!availability.loading && !availability.error && bookableHalls.length === 0 && (
                <p className="mt-3 text-xs text-gray-600">No halls are currently enabled for event bookings.</p>
              )}

              <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-h-[2.75rem]">
                  {draft ? (
                    <>
                      <p className="font-serif text-lg font-bold text-royal-charcoal">{formatBSLabel(draft)}</p>
                      <p className="text-xs text-gray-500">AD: {toADLabel(draft.year, draft.month, draft.day)}</p>
                    </>
                  ) : (
                    <p className="text-sm text-gray-500">Tap a date to select it.</p>
                  )}
                </div>
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={jumpToToday}
                    className="rounded-xl border border-royal-gold/40 bg-white px-4 py-3 text-sm font-semibold text-royal-charcoal transition hover:border-royal-burgundy"
                  >
                    {allowToday ? 'Today' : 'This month'}
                  </button>
                  <button
                    type="button"
                    onClick={confirm}
                    disabled={!draft}
                    className="rounded-xl bg-royal-burgundy px-6 py-3 text-sm font-bold text-royal-goldLight shadow-md transition hover:bg-royal-burgundyDark disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Confirm date
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}