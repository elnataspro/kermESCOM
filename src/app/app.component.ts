import { Component } from '@angular/core';
import { AuthStore } from './core/auth/auth.store';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  constructor(public auth: AuthStore) {}
  logout() { this.auth.logout(); }
}
