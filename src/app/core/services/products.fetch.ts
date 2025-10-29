import { Injectable } from '@angular/core';
import { ApiFetch } from '../http/api-fetch.service';
import { CatalogResponse, Product } from '../../shared/models/product';

@Injectable({ providedIn: 'root' })
export class ProductsFetch {
  constructor(private api: ApiFetch) {}

  async list(params?: { search?: string; page?: number; pageSize?: number }): Promise<Product[]> {
    const res = await this.api.get<CatalogResponse>('/catalog', params);
    return res.items;
  }

  async getOne(id: number): Promise<Product> {
    return this.api.get<Product>(`/products/${id}`);
  }
}
