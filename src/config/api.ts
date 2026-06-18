function resolveBaseUrl(envValue?: string) {
  if (typeof window === 'undefined') {
    return (envValue || 'http://localhost:3001').replace(/\/$/, '');
  }

  const fallbackBase = `${window.location.protocol}//${window.location.hostname}:3001`;
  const candidate = envValue || fallbackBase;

  try {
    const url = new URL(candidate, window.location.origin);
    const isLocalHost = url.hostname === 'localhost' || url.hostname === '127.0.0.1';
    const pageIsRemoteHost =
      window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1';

    if (isLocalHost && pageIsRemoteHost) {
      url.hostname = window.location.hostname;
    }

    return url.toString().replace(/\/$/, '');
  } catch {
    return fallbackBase.replace(/\/$/, '');
  }
}

export const API_BASE_URL = resolveBaseUrl(import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL);
export const SERVER_URL = resolveBaseUrl(import.meta.env.VITE_SERVER_URL || import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL);
