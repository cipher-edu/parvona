import { ApiError } from './types';

// Dev: VITE_API_URL o'rnatilmasa, so'rovlar Vite proxy orqali o'tadi ('/api/...')
// Prod: VITE_API_URL = 'https://api.parvona.uz' yoki shunga o'xshash
const API_BASE = import.meta.env.VITE_API_URL || '';

// ─── Token storage ────────────────────────────────────────────────────────────

const TOKEN_KEY  = 'parvona_access';
const REFRESH_KEY = 'parvona_refresh';

export const tokenStorage = {
  getAccess:    ()       => localStorage.getItem(TOKEN_KEY),
  getRefresh:   ()       => localStorage.getItem(REFRESH_KEY),
  setTokens:    (access: string, refresh: string) => {
    localStorage.setItem(TOKEN_KEY, access);
    localStorage.setItem(REFRESH_KEY, refresh);
  },
  clearTokens:  () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_KEY);
  },
};

// ─── HTTP client ──────────────────────────────────────────────────────────────

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?:   unknown;
  params?: Record<string, string | number | boolean | undefined | null>;
  auth?:   boolean;  // default true
  signal?: AbortSignal;
};

/** Sessiya tugaganda (refresh token yaroqsiz) store va UI shu hodisa orqali tozalanadi */
export const SESSION_EXPIRED_EVENT = 'parvona:session-expired';

// Bir vaqtda kelgan bir nechta 401 uchun bitta refresh so'rovi.
// Backendda ROTATE_REFRESH_TOKENS + BLACKLIST_AFTER_ROTATION yoqilgan, shuning uchun
// ikkinchi parallel so'rov eski (blacklist qilingan) tokenni yuborib, sessiyani uzib qo'yardi.
let refreshInFlight: Promise<string | null> | null = null;

function refreshAccessToken(): Promise<string | null> {
  if (refreshInFlight) return refreshInFlight;

  refreshInFlight = (async () => {
    const refresh = tokenStorage.getRefresh();
    if (!refresh) return null;

    try {
      const res = await fetch(`${API_BASE}/api/auth/token/refresh/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh }),
      });

      if (res.status === 401 || res.status === 400) {
        // Refresh token haqiqatan yaroqsiz — sessiya tugadi
        tokenStorage.clearTokens();
        window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
        return null;
      }
      if (!res.ok) return null; // vaqtinchalik server xatosi: tokenlarni saqlab qolamiz

      const json = await res.json();
      const payload = json.data ?? json;
      const access: string | undefined = payload.access;
      // Rotatsiya: server yangi refresh token ham qaytaradi, eskisi bekor bo'ladi
      const nextRefresh: string = payload.refresh || refresh;
      if (!access) return null;

      tokenStorage.setTokens(access, nextRefresh);
      return access;
    } catch {
      return null; // tarmoq xatosi: tokenlar saqlanadi, keyingi urinishda qaytadan
    }
  })().finally(() => { refreshInFlight = null; });

  return refreshInFlight;
}

export async function apiRequest<T = unknown>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { method = 'GET', body, params, auth = true, signal } = options;

  // Query params
  let url = `${API_BASE}${path}`;
  if (params) {
    const search = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) {
      if (v !== undefined && v !== null && v !== '') {
        search.set(k, String(v));
      }
    }
    const qs = search.toString();
    if (qs) url += `?${qs}`;
  }

  const isFormData = body instanceof FormData;
  const headers: Record<string, string> = {};
  if (!isFormData) headers['Content-Type'] = 'application/json';

  if (auth) {
    let token = tokenStorage.getAccess();
    if (token) headers['Authorization'] = `Bearer ${token}`;
  }

  const init: RequestInit = {
    method,
    headers,
    body: body !== undefined ? (isFormData ? body : JSON.stringify(body)) : undefined,
    signal,
  };

  let res = await fetch(url, init);

  // JWT muddati o'tgan bo'lsa — refresh qilib qayta urinish
  if (res.status === 401 && auth) {
    const newToken = await refreshAccessToken();
    if (newToken) {
      headers['Authorization'] = `Bearer ${newToken}`;
      res = await fetch(url, { ...init, headers });
    }
  }

  if (!res.ok) {
    let errBody: ApiError = {};
    try { errBody = await res.json(); } catch { /* ignore */ }

    // errors dict ichidan birinchi mazmunli xabarni olish
    let msg = errBody.detail || '';
    if (!msg && errBody.errors && typeof errBody.errors === 'object') {
      const firstField = Object.values(errBody.errors).flat().find(v => typeof v === 'string');
      if (firstField) msg = firstField as string;
    }
    if (!msg) msg = errBody.message || `HTTP ${res.status}`;
    throw new Error(msg);
  }

  if (res.status === 204) return undefined as T;

  const json = await res.json();
  // Backend UnifiedJSONRenderer { data: ..., ... } formatida qaytaradi
  return (json.data !== undefined ? json.data : json) as T;
}

export const api = {
  get:    <T>(path: string, params?: RequestOptions['params'], signal?: AbortSignal) =>
            apiRequest<T>(path, { method: 'GET', params, signal }),
  post:   <T>(path: string, body?: unknown, signal?: AbortSignal) =>
            apiRequest<T>(path, { method: 'POST', body, signal }),
  patch:  <T>(path: string, body?: unknown) =>
            apiRequest<T>(path, { method: 'PATCH', body }),
  put:    <T>(path: string, body?: unknown) =>
            apiRequest<T>(path, { method: 'PUT', body }),
  delete: <T>(path: string) =>
            apiRequest<T>(path, { method: 'DELETE' }),
  publicGet:  <T>(path: string, params?: RequestOptions['params'], signal?: AbortSignal) =>
            apiRequest<T>(path, { method: 'GET', params, auth: false, signal }),
  publicPost: <T>(path: string, body?: unknown) =>
            apiRequest<T>(path, { method: 'POST', body, auth: false }),
};
