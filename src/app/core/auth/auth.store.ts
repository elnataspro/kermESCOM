import { SignupPayload, SignupResponse, LoginPayload, LoginResponse } from '../../shared/models/auth';
import { setCookie, deleteCookie, getCookie } from '../utils/cookies';
import { ApiFetch } from '../http/api-fetch.service';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthStore {
  userId$ = new BehaviorSubject<number|null>(null);

  constructor(private api: ApiFetch) {
    const uid = getCookie('user_id'); if (uid) this.userId$.next(Number(uid));
  }

  async signup(payload: SignupPayload): Promise<string> {
    payload.phone = Number(payload.phone);
    const res = await this.api.post<SignupResponse>('/signup', payload);
    return res.message;
  }

  async login(payload: LoginPayload): Promise<void> {
    const res = await this.api.post<LoginResponse>('/login', payload);
    setCookie('session_token', res.token, 7);
    setCookie('user_id', String(res.user_id), 7);
    this.userId$.next(res.user_id);
  }

  logout() {
    deleteCookie('session_token');
    deleteCookie('user_id');
    this.userId$.next(null);
  }

  get isLoggedIn() { return !!getCookie('session_token') && !!getCookie('user_id'); }


async generateToken(): Promise<{token:string}> {
  return this.api.get<{token:string}>('/generate_token');
}

}