import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from '../../models/product.model';
import { PRODUCTS } from '../../../assets/products/products';

export interface ProductFilters {
  page: number;
  pageSize: number;
  search?: string;
  sort?: 'low' | 'high' | 'newest';
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  brands?: string[];
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  getProducts(
    filters: ProductFilters
  ): Observable<{ items: Product[]; total: number }> {

    let list = [...PRODUCTS];

    /* Search */
    if (filters.search) {
      list = list.filter(p =>
        p.name.toLowerCase().includes(filters.search!.toLowerCase())
      );
    }

    /* In stock */
    if (filters.inStock) {
      list = list.filter(p => p.inStock);
    }

    /* Brand filter */
    if (filters.brands?.length) {
      list = list.filter(p =>
        filters.brands!.includes(p.brand)
      );
    }

    /* Price range */
    if (filters.minPrice != null) {
      list = list.filter(p => p.price >= filters.minPrice!);
    }

    if (filters.maxPrice != null) {
      list = list.filter(p => p.price <= filters.maxPrice!);
    }

    /* Sorting */
    if (filters.sort === 'low') {
      list.sort((a, b) => a.price - b.price);
    } else if (filters.sort === 'high') {
      list.sort((a, b) => b.price - a.price);
    } else {
      list.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
      );
    }

    /* Pagination */
    const start = (filters.page - 1) * filters.pageSize;
    const end = start + filters.pageSize;

    return of({
      items: list.slice(start, end),
      total: list.length
    });
  }

  getProductById(id: number): Observable<Product | undefined> {
    return of(PRODUCTS.find(p => p.id === id));
  }

}


