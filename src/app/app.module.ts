import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Componentes
import { CatalogListComponent } from './features/catalog/pages/catalog-list/catalog-list.component';
import { ProductDetailComponent } from './features/catalog/pages/product-detail/product-detail.component';
import { LoginComponent } from './features/auth/pages/login/login.component';
import { RegisterComponent } from './features/auth/pages/register/register.component';
import { VendorDashboardComponent } from './features/vendor/pages/vendor-dashboard/vendor-dashboard.component';
import { PendingComponent } from './features/vendor/pages/pending/pending.component';
import { TicketCreateComponent } from './features/tickets/pages/ticket-create/ticket-create.component';

@NgModule({
  declarations: [
    AppComponent,
    CatalogListComponent, ProductDetailComponent,
    LoginComponent, RegisterComponent,
    VendorDashboardComponent, PendingComponent, TicketCreateComponent
  ],
  imports: [BrowserModule, AppRoutingModule, ReactiveFormsModule],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
