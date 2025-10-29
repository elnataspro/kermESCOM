import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { VendorRoutingModule } from './vendor-routing.module';
import { VendorComponent } from './vendor.component';
import { VendorProductsComponent } from './pages/vendor-products/vendor-products.component';
import { VendorTicketsComponent } from './pages/vendor-tickets/vendor-tickets.component';


@NgModule({
  declarations: [
    VendorComponent,
    VendorProductsComponent,
    VendorTicketsComponent,
  ],
  imports: [
    CommonModule,
    VendorRoutingModule
  ]
})
export class VendorModule { }
