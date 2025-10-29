import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthStore } from '../../../../core/auth/auth.store';

@Component({ selector: 'app-login', templateUrl: './login.component.html' })
export class LoginComponent {
  loading = false;
  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });
  constructor(private fb: FormBuilder, private auth: AuthStore, private router: Router) {}

  async submit() {
    if (this.form.invalid) return;
    this.loading = true;
    try {
      await this.auth.login(this.form.value as any);
      this.router.navigate([ this.auth.canOperate ? '/vendor/dashboard' : '/vendor/pending' ]);
    } catch (e:any) {
      alert(e?.payload?.error?.message || 'Credenciales inválidas');
    } finally { this.loading = false; }
  }
}
