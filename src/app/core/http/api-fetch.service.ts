import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';
import { getCookie } from '../utils/cookies';

export class ApiError extends Error {
  constructor(public status: number, public code?: string, public payload?: unknown) {
    super(code || `HTTP ${status}`);
  }
}

function toQuery(params?: Record<string, any>): string {
  if (!params) return '';
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v === undefined || v === null) return;
    qs.set(k, String(v));
  });
  const s = qs.toString();
  return s ? `?${s}` : '';
}

@Injectable({ providedIn: 'root' })
export class ApiFetch {
  private base = environment.apiBase;

  constructor(private router: Router) {}

  private sessionHeaders(): Record<string,string> {
    // leemos SIEMPRE de cookies para que refleje cambios al vuelo
    const token = getCookie('session_token');
    const uid   = getCookie('user_id');
    const h: Record<string,string> = {};
    if (token) h['Session-Token'] = token;
    if (uid)   h['User-Id']       = uid;
    return h;
  }

  private headers(withJson = false): HeadersInit {
    const h: Record<string,string> = { ...this.sessionHeaders() };
    if (withJson) h['Content-Type'] = 'application/json';
    return h;
  }

  async get<T>(url: string, params?: Record<string,any>): Promise<T> {
    const res = await fetch(`${this.base}${url}${toQuery(params)}`, {
      method: 'GET',
      headers: this.headers(),
      credentials: 'omit',
    });
    return this.handle<T>(res);
  }

  async post<T>(url: string, body?: unknown): Promise<T> {
    const res = await fetch(`${this.base}${url}`, {
      method: 'POST',
      headers: this.headers(true),
      body: body === undefined ? null : JSON.stringify(body),
      credentials: 'omit',
    });
    return this.handle<T>(res);
  }

  async patch<T>(url: string, body?: unknown): Promise<T> {
    const res = await fetch(`${this.base}${url}`, {
      method: 'PATCH',
      headers: this.headers(true),
      body: body === undefined ? null : JSON.stringify(body),
      credentials: 'omit',
    });
    return this.handle<T>(res);
  }

  private async handle<T>(res: Response): Promise<T> {
    const isJson = res.headers.get('content-type')?.includes('application/json');
    const payload = isJson ? await res.json().catch(() => undefined) : undefined;

    if (!res.ok) {
      const code = (payload as any)?.error?.code;
      if (res.status === 401) this.router.navigate(['/auth/login']);
      throw new ApiError(res.status, code, payload);
    }
    if (res.status === 204) return undefined as unknown as T;
    return payload as T;
  }
}
