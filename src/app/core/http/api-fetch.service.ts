import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';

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
  private base = environment.apiBas;
  private token: string | null = null;
  constructor(private router: Router) {}

  setToken(token: string | null) { this.token = token; }

  headers(withJson = false): HeadersInit {
    const h: Record<string,string> = {};
    if (withJson) h['Content-Type'] = 'application/json';
    if (this.token) h['Authorization'] = `Bearer ${this.token}`;
    return h;
  }

  async get<T>(url: string, params?: Record<string,any>): Promise<T> {
    const res = await fetch(`${this.base}${url}${toQuery(params)}`, { method:'GET', headers: this.headers() });
    return this.handle<T>(res);
  }

  async post<T>(url: string, body?: unknown): Promise<T> {
    const res = await fetch(`${this.base}${url}`, { method:'POST', headers: this.headers(true), body: body==undefined?null:JSON.stringify(body) });
    return this.handle<T>(res);
  }

  async patch<T>(url: string, body?: unknown): Promise<T> {
    const res = await fetch(`${this.base}${url}`, { method:'PATCH', headers: this.headers(true), body: body==undefined?null:JSON.stringify(body) });
    return this.handle<T>(res);
  }

  private async handle<T>(res: Response): Promise<T> {
    const isJson = res.headers.get('content-type')?.includes('application/json');
    const payload = isJson ? await res.json().catch(() => undefined) : undefined;

    if (!res.ok) {
      const code = (payload as any)?.error?.code;
      if (res.status === 401) this.router.navigate(['/auth/login']);
      if (res.status === 403 && code === 'CANNOT_OPERATE') this.router.navigate(['/vendor/pending']);
      throw new ApiError(res.status, code, payload);
    }
    if (res.status === 204) return undefined as unknown as T;
    return payload as T;
  }
}
