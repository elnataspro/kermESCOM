/** Imagen asociada a un producto */
export interface ProductImage {
  image_id?: number;
  product_id?: number;
  url: string;
  sort_order?: number;
}

/** Producto del catálogo */
export interface Product {
  product_id: number;
  user_id?: number;
  name: string;
  description?: string;
  price: number | string;
  available: number;
  pay_cash?: boolean;
  pay_transfer?: boolean;
  altruist_instructions?: string | null;
  images?: ProductImage[];
}

/** Respuesta paginada del catálogo */
export interface CatalogResponse {
  items: Product[];
  meta: { page: number; pageSize: number; total: number };
}
