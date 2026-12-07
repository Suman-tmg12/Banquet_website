const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5000';

// Sends a quote request to the backend. Resolves with { id, reference, createdAt }.
export async function submitQuote(payload) {
  let res;
  try {
    res = await fetch(`${API_URL}/api/quotes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error("We can't reach the server right now. Check your connection and try again.");
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
  return data;
}