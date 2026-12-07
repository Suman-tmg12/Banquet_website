const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5000';

export async function submitTourRequest(payload) {
  let res;
  try {
    res = await fetch(`${API_URL}/api/tour-requests`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error("We can't reach the server right now. Check your connection and try again.");
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Could not save your tour request. Please try again.');
  return data;
}
