import { Component, OnInit } from '@angular/core';
import { ProductsFetch, Product } from '../../../../core/services/products.fetch';

@Component({
  selector: 'app-catalog-list',
  templateUrl: './catalog-list.component.html',
  styleUrls: ['./catalog-list.component.scss']
})
export class CatalogListComponent implements OnInit {
  loading = false;
  items: Product[] = [];
  constructor(private products: ProductsFetch) {}
  async ngOnInit() {
    this.loading = true;
    try { this.items = await this.products.list(); }
    finally { this.loading = false; }
  }
}
