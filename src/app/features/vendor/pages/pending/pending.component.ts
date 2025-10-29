import { Component } from '@angular/core';
import { AuthStore } from '../../../../core/auth/auth.store';

@Component({
  selector: 'app-pending',
  template: `
    <h2>Cuenta en revisión</h2>
    <p>Para publicar productos debes realizar tu donativo ($20) y esperar la aprobación.</p>
    <a routerLink="/vendor/dashboard">Ir al panel</a>
  `
})
export class PendingComponent {
  constructor(public auth: AuthStore) {}
}
