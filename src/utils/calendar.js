export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// Leading nulls for blank weekday offsets, then day numbers
export function getCalendarCells(year, month) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = Array(firstDay).fill(null);
  for (let day = 1; day <= daysInMonth; day++) cells.push(day);
  return cells;
}

// Day status now comes from the live API (see hooks/useAvailability.js).
// "unknown" is shown while loading, or if the API cannot be reached.
// The subtext here is only a generic fallback; DateChecker builds the real one
// from the hall names returned by the server.
export const STATUS_STYLES = {
  available: {
    cell: 'border-emerald-200 bg-emerald-50 text-emerald-900 hover:border-royal-burgundy',
    badge: 'bg-emerald-100 text-emerald-800',
    badgeText: 'All Halls Open',
    subtext: 'Every hall is open on this date.',
    action: 'Request a Venue Tour',
  },
  limited: {
    cell: 'border-amber-200 bg-amber-50 text-amber-900 hover:border-royal-burgundy',
    badge: 'bg-amber-100 text-amber-800',
    badgeText: 'Limited Availability',
    subtext: 'Some halls are still open on this date.',
    action: 'Request a Venue Tour',
  },
  booked: {
    cell: 'border-rose-200 bg-rose-50 text-rose-800 opacity-75 hover:opacity-100',
    badge: 'bg-rose-100 text-rose-800',
    badgeText: 'Fully Reserved',
    subtext: 'All halls are booked on this date. Try another event date; you can still request a tour.',
    action: 'Request a Venue Tour',
  },
  unknown: {
    cell: 'border-gray-200 bg-gray-50 text-gray-500 hover:border-royal-burgundy',
    badge: 'bg-gray-100 text-gray-600',
    badgeText: 'Availability Unknown',
    subtext: 'Live availability is not available right now. You can still request a venue tour.',
    action: 'Request a Venue Tour',
  },
  unavailable: {
    cell: 'border-gray-200 bg-gray-100 text-gray-500',
    badge: 'bg-gray-200 text-gray-700',
    badgeText: 'No Bookable Halls',
    subtext: 'No halls are currently enabled for event bookings. Please contact the venue.',
    action: 'Unavailable',
  },
};