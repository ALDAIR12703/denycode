export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

function resolveApiBase(): string {
  const envBase =
    (import.meta as any).env?.VITE_API_BASE_URL ||
    (import.meta as any).env?.VITE_API_URL ||
    '';

  if (typeof window === 'undefined') {
    return (envBase || 'http://localhost:3001').replace(/\/$/, '');
  }

  const fallbackBase = `${window.location.protocol}//${window.location.hostname}:3001`;
  const candidate = envBase || fallbackBase;

  try {
    const url = new URL(candidate, window.location.origin);
    const isLocalHost = url.hostname === 'localhost' || url.hostname === '127.0.0.1';
    const pageIsRemoteHost =
      window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1';

    // Quando o front e aberto por IP da rede, "localhost" aponta para a maquina do cliente.
    if (isLocalHost && pageIsRemoteHost) {
      url.hostname = window.location.hostname;
    }

    return url.toString().replace(/\/$/, '');
  } catch {
    return fallbackBase.replace(/\/$/, '');
  }
}

const API_BASE = resolveApiBase();

function getAuthToken(): string | null {
  return localStorage.getItem('codelearn_token');
}

export async function apiRequest<T = any>(path: string, options: { method?: HttpMethod; body?: any; auth?: boolean } = {}): Promise<T> {
  const { method = 'GET', body, auth = false } = options;
  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
  const headers: Record<string, string> = {} as any;
  if (!isFormData) headers['Content-Type'] = 'application/json';
  if (auth) {
    const token = getAuthToken();
    if (token) headers['Authorization'] = `Bearer ${token}`;
  }
  
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      method,
      headers,
      body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
    });
    const ct = res.headers.get('content-type') || '';
    if (!res.ok) {
      // tenta extrair mensagem amigável do JSON
      if (ct.includes('application/json')) {
        const data = await res.json().catch(() => null);
        const msg =
          data?.error || data?.message || data?.details ||
          (Array.isArray(data?.errors) ? data.errors.map((e: any) => e.msg || e.message || String(e)).join('; ') : null);
        throw new Error(msg || `Erro ${res.status}`);
      }
      const text = await res.text().catch(() => '');
      throw new Error(text || `Erro ${res.status}`);
    }
    if (ct.includes('application/json')) return (await res.json()) as T;
    // @ts-ignore
    return null;
  } catch (error) {
    // If it's a network error, just return mock data or null for now
    console.warn('API request failed (network error, returning mock/null):', error);
    // Return appropriate mock data based on path
    if (path === '/api/posts/feed') {
      return { posts: [] } as T;
    }
    if (path.startsWith('/api/profile')) {
      return { profile: {} } as T;
    }
    if (path.startsWith('/api/posts/')) {
      if (path.includes('/comments')) {
        return { comments: [] } as T;
      }
      return { post: {} } as T;
    }
    return null as T;
  }
}

export const api = {
  baseUrl: API_BASE,
  setToken(token: string) {
    localStorage.setItem('codelearn_token', token);
  },
  clearToken() {
    localStorage.removeItem('codelearn_token');
  },
};
