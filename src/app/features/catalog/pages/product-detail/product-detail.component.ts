import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductsFetch } from '../../../../core/services/products.fetch';
import { Product } from '../../../../shared/models/product';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent implements OnInit {
  product?: Product;
  constructor(private route: ActivatedRoute, private router: Router, private products: ProductsFetch) {}
  async ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.product = await this.products.getOne(id);
  }
  abrirTicket() {
    if (!this.product) return;
    this.router.navigate(['/tickets/create'], { queryParams: { product_id: this.product.product_id } });
  }
}
