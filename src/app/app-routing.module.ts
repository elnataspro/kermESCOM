import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CatalogListComponent } from './features/catalog/pages/catalog-list/catalog-list.component';
import { ProductDetailComponent } from './features/catalog/pages/product-detail/product-detail.component';
import { TicketCreateComponent } from './features/tickets/pages/ticket-create/ticket-create.component';
import { LoginComponent } from './features/auth/pages/login/login.component';
import { RegisterComponent } from './features/auth/pages/register/register.component';
import { VendorDashboardComponent } from './features/vendor/pages/vendor-dashboard/vendor-dashboard.component';
import { PendingComponent } from './features/vendor/pages/pending/pending.component';
import { AuthGuard } from './core/guards/auth.guard';
import { CanOperateGuard } from './core/guards/can-operate.guard';

const routes: Routes = [
  { path: '', redirectTo: 'catalog', pathMatch: 'full' },

  // Público
  { path: 'catalog', component: CatalogListComponent },
  { path: 'catalog/:id', component: ProductDetailComponent },
  { path: 'tickets/create', component: TicketCreateComponent },

  // Auth
  { path: 'auth/login', component: LoginComponent },
  { path: 'auth/register', component: RegisterComponent },

  // Vendedor
  { path: 'vendor', canActivate: [AuthGuard], children: [
    { path: 'dashboard', component: VendorDashboardComponent },
    { path: 'pending', component: PendingComponent },
    // Ejemplos de rutas que exigen can_operate=1:
    // { path: 'products/new', canActivate: [CanOperateGuard], component: ... }
  ]},

  { path: '**', redirectTo: 'catalog' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
