export function getApiBase() {
  const raw = (process.env.REACT_APP_API_URL && process.env.REACT_APP_API_URL.trim()) ||
    (process.env.NODE_ENV === 'development' ? 'http://localhost:5000' : '');

  if (!raw) return '';

  let base = raw;
  // If protocol is missing, default to https for production safety
  if (!/^https?:\/\//i.test(base)) {
    base = `https://${base}`;
  }
  // Remove any trailing slashes
  base = base.replace(/\/+$/, '');
  return base;
}
