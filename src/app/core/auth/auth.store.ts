import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ApiFetch } from '../http/api-fetch.service';
import {
  LoginPayload, LoginResponse, MeResponse, RegisterPayload, User
} from '../../shared/models/user';
import { SignupPayload, SignupResponse } from '../../shared/models/user';

const TOKEN_KEY = 'auth_token';
const USER_KEY  = 'auth_user';

@Injectable({ providedIn: 'root' })
export class AuthStore {
  token$ = new BehaviorSubject<string | null>(null);
  user$  = new BehaviorSubject<User | null>(null);

  constructor(private api: ApiFetch) {
    const t = localStorage.getItem(TOKEN_KEY);
    const u = localStorage.getItem(USER_KEY);
    if (t) { this.token$.next(t); this.api.setToken(t); }
    if (u) { this.user$.next(JSON.parse(u)); }
  }

  get canOperate(): boolean {
    const u = this.user$.value;
    return !!u && (u.can_operate === 1 || u.can_operate === true);
  }

  private setSession(token: string, user: User) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    this.token$.next(token);
    this.user$.next(user);
    this.api.setToken(token);
  }

  clear() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.token$.next(null);
    this.user$.next(null);
    this.api.setToken(null);
  }

  async register(payload: RegisterPayload) {
    const res = await this.api.post<LoginResponse>('/auth/register', payload);
    this.setSession(res.token, res.user);
  }

  async login(payload: LoginPayload) {
    const res = await this.api.post<LoginResponse>('/auth/login', payload);
    this.setSession(res.token, res.user);
  }

  async me() {
    const res = await this.api.get<MeResponse>('/auth/me');
    this.setSession(this.token$.value!, res.user);
  }

  async signup(payload: SignupPayload): Promise<string> {
    // fuerza números (por si el form devuelve string)
    payload.phone = Number(payload.phone);
    const res = await this.api.post<SignupResponse>('/signup', payload);
    return res.message; // "Signup successful"
  }
  
  logout() { this.clear(); }
}

