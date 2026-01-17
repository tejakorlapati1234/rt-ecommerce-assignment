import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { Observable } from 'rxjs';
import { debounceTime, switchMap } from 'rxjs/operators';

import { ProductService } from '../../core/services/product.service';
import { Product } from '../../models/product.model';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-product-listing-page',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './product-listing-page.html',
  styleUrls: ['./product-listing-page.css']
})
export class ProductListingPage implements OnInit {

  products$!: Observable<{ items: Product[]; total: number }>;

  search = new FormControl('');
  minPrice = new FormControl('');
  maxPrice = new FormControl('');
  inStock = new FormControl(false);
  sort = new FormControl('newest');
  pageSize = 12;
  currentPage = 1;
  brands: string[] = ['Nike', 'Adidas', 'Puma', 'Apple', 'Samsung', 'Boat', 'Woodland', 'onePlus', 'Realme', 'Vivo'];
  selectedBrands: string[] = [];
  showDropdown = false;
  cartItemCount$!: Observable<number>;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService
  ) { }

  ngOnInit() {

    this.route.queryParams.subscribe(params => {
      this.search.setValue(params['search'] || '', { emitEvent: false });
      this.minPrice.setValue(params['minPrice'] || '', { emitEvent: false });
      this.maxPrice.setValue(params['maxPrice'] || '', { emitEvent: false });
      this.inStock.setValue(params['inStock'] === 'true', { emitEvent: false });
      this.sort.setValue(params['sort'] || 'newest', { emitEvent: false });
    });

    this.products$ = this.route.queryParams.pipe(
      switchMap(params =>
        this.productService.getProducts({
          page: +params['page'] || 1,
          pageSize: this.pageSize,
          search: params['search'] || '',
          sort: params['sort'] || 'newest',
          minPrice: params['minPrice'] ? +params['minPrice'] : undefined,
          maxPrice: params['maxPrice'] ? +params['maxPrice'] : undefined,
          inStock: params['inStock'] === 'true',
          brands: params['brands']?.split(',') || []


        })
      )
    );

    this.search.valueChanges
      .pipe(debounceTime(300))
      .subscribe(value => {
        this.updateQueryParams({ search: value, page: 1 });
      });

    this.route.queryParams.subscribe(params => {
      this.currentPage = +params['page'] || 1;
    });

    this.cartItemCount$ = this.cartService.cartItemCount$;
  }


  updateQueryParams(newParams: any) {
    const currentParams = { ...this.route.snapshot.queryParams };
    const merged = { ...currentParams, ...newParams };

    Object.keys(merged).forEach(key => {
      const value = merged[key];
      if (
        value === null ||
        value === undefined ||
        value === '' ||
        (Array.isArray(value) && value.length === 0)
      ) {
        delete merged[key];
      }
    });

    this.router.navigate([], { queryParams: merged });
  }

  toggleDropdown() {
    this.showDropdown = !this.showDropdown;
  }

  onBrandToggle(brand: string, checked: boolean) {
    if (checked) {
      this.selectedBrands.push(brand);
    } else {
      this.selectedBrands = this.selectedBrands.filter(b => b !== brand);
    }

    this.updateQueryParams({
      page: 1, // always reset to first page
      brands: this.selectedBrands.length ? this.selectedBrands.join(',') : null
    });
  }

  onPageChange(page: number) {
    this.updateQueryParams({ page });
  } 

  goToCart() {
  this.router.navigate(['/cart']);
  }


}
