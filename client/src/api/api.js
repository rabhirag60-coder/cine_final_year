// Use origin only (no path). Strips trailing /api so VITE_API_URL can be origin or origin/api.
const raw = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const BASE_URL = raw.replace(/\/api\/?$/, '');

export function getAuthHeader() {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function request(endpoint, options = {}) {
  const url = endpoint.startsWith('http') ? endpoint : `${BASE_URL}${endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    ...getAuthHeader(),
    ...options.headers,
  };
  const res = await fetch(url, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || res.statusText || 'Request failed');
  return data;
}

export default { BASE_URL, getAuthHeader, request };
