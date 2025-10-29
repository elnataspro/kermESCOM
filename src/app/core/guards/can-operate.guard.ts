import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthStore } from '../auth/auth.store';

@Injectable({ providedIn: 'root' })
export class CanOperateGuard implements CanActivate {
  constructor(private auth: AuthStore, private router: Router) {}

  canActivate(): boolean {
    if (!this.auth.isLoggedIn) { this.router.navigate(['/auth/login']); return false; }
    return true; // cuando el backend exponga can_operate, aquí se valida
  }
}
