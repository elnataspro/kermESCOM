import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthStore } from '../../../../core/auth/auth.store';
import { SignupPayload } from '../../../../shared/models/user';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  loading = false;

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(4)]], // tu backend acepta "1234"
    name: ['', [Validators.required, Validators.minLength(2)]],
    paternal: ['', [Validators.required]],
    maternal: ['', [Validators.required]],
    phone: ['', [Validators.required, Validators.pattern(/^\d{7,15}$/)]], // 7–15 dígitos
  });

  constructor(private fb: FormBuilder, private auth: AuthStore, private router: Router) {}

  async submit() {
    if (this.form.invalid) return;
    this.loading = true;
    try {
      const payload: SignupPayload = {
        email: this.form.value.email!,
        password: this.form.value.password!,
        name: this.form.value.name!,
        paternal: this.form.value.paternal!,
        maternal: this.form.value.maternal!,
        phone: Number(this.form.value.phone)
      };
      const msg = await this.auth.signup(payload);
      alert(msg || 'Registro exitoso');
      // Redirige al login para que inicie sesión
      this.router.navigate(['/auth/login']);
    } catch (e: any) {
      const apiMsg = e?.payload?.error?.message || e?.message || 'No se pudo registrar';
      alert(apiMsg);
    } finally {
      this.loading = false;
    }
  }
}
