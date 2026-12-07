import { useCallback, useEffect, useState } from 'react';
import { getDaysInBSMonth, toADDateStr } from '../utils/nepaliCalendar';

// Server origin only, without /api (e.g. http://localhost:5000, set in frontend/.env)
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5000';

const EMPTY = { key: '', requestId: -1, halls: [], days: {}, error: false };

// Loads live hall availability for one BS month.
// days is keyed by AD date string (YYYY-MM-DD); a date that is missing has no bookings.
export function useAvailability(year, month) {
  const [state, setState] = useState(EMPTY);
  const [retryCount, setRetryCount] = useState(0);
  const key = `${year}-${month}`;
  const retry = useCallback(() => setRetryCount((count) => count + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    const from = toADDateStr(year, month, 1);
    const to = toADDateStr(year, month, getDaysInBSMonth(year, month));

    fetch(`${API_URL}/api/availability?from=${from}&to=${to}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`request failed (${res.status})`);
        return res.json();
      })
      .then((data) => {
        if (!Array.isArray(data?.halls) || !data.days || typeof data.days !== 'object') {
          throw new Error('The availability response is invalid.');
        }
        if (controller.signal.aborted) return;
        setState({ key, requestId: retryCount, halls: data.halls, days: data.days, error: false });
      })
      .catch((err) => {
        if (err.name === 'AbortError' || controller.signal.aborted) return;
        setState({ key, requestId: retryCount, halls: [], days: {}, error: true });
      });

    return () => controller.abort();
  }, [year, month, key, retryCount]);

  return { ...state, loading: state.key !== key || state.requestId !== retryCount, retry };
}