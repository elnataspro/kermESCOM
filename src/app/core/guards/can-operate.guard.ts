import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthStore } from '../auth/auth.store';

@Injectable({ providedIn: 'root' })
export class CanOperateGuard implements CanActivate {
  constructor(private auth: AuthStore, private router: Router) {}
  canActivate(): boolean {
    if (!this.auth.user$.value) { this.router.navigate(['/auth/login']); return false; }
    if (this.auth.canOperate) return true;
    this.router.navigate(['/vendor/pending']); return false;
  }
}
