import NepaliDate from 'nepali-date-converter';

// Month index 0 = Baisakh ... 11 = Chaitra
export const BS_MONTHS_EN = [
  'Baisakh', 'Jestha', 'Asar', 'Shrawan', 'Bhadra', 'Aswin',
  'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra',
];

export const BS_MONTHS_NP = [
  'बैशाख', 'जेठ', 'असार', 'साउन', 'भदौ', 'असोज',
  'कार्तिक', 'मंसिर', 'पुष', 'माघ', 'फागुन', 'चैत',
];

// Sunday = index 0
export const BS_WEEKDAYS_NP = ['आइत', 'सोम', 'मंगल', 'बुध', 'बिही', 'शुक्र', 'शनि'];

const NP_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

export function toNepaliDigits(value) {
  return String(value).replace(/\d/g, (digit) => NP_DIGITS[Number(digit)]);
}

// Today's date in BS, based on the visitor's local clock
export function getTodayBS() {
  const today = new NepaliDate();
  return { year: today.getYear(), month: today.getMonth(), day: today.getDate() };
}

// Number of days in a BS month. Measured from the 1st of this month to the 1st of the next,
// which avoids relying on the library's overflow behaviour.
export function getDaysInBSMonth(year, month) {
  const start = new NepaliDate(year, month, 1).toJsDate();
  const nextYear = month === 11 ? year + 1 : year;
  const nextMonth = (month + 1) % 12;
  const next = new NepaliDate(nextYear, nextMonth, 1).toJsDate();
  return Math.round((next - start) / 86400000);
}

// Leading nulls for the weekday offset, then the day numbers
export function getMonthCells(year, month) {
  const firstWeekday = new NepaliDate(year, month, 1).getDay();
  const count = getDaysInBSMonth(year, month);
  const cells = Array(firstWeekday).fill(null);
  for (let day = 1; day <= count; day++) cells.push(day);
  return cells;
}

// Gregorian (AD) equivalent, e.g. "Dec 18, 2026"
export function toADLabel(year, month, day) {
  return new NepaliDate(year, month, day)
    .toJsDate()
    .toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// AD ISO date string (YYYY-MM-DD) for a BS date, e.g. "2026-12-18".
// This is the format the database and the availability API use.
export function toADDateStr(year, month, day) {
  const d = new NepaliDate(year, month, day).toJsDate();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
}

// BS date for an AD ISO string, e.g. "2026-11-18" -> { year, month, day }
export function fromADDateStr(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const np = new NepaliDate(new Date(y, m - 1, d));
  return { year: np.getYear(), month: np.getMonth(), day: np.getDate() };
}