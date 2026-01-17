import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { switchMap } from 'rxjs/operators';
import { Observable } from 'rxjs';

import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { Product, ProductVariant } from '../../models/product.model';

@Component({
  selector: 'app-product-detailing-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-detailing-page.html',
  styleUrls: ['./product-detailing-page.css'],
})
export class ProductDetailingPage implements OnInit {

  product$!: Observable<Product | undefined>;

  product?: Product;

  selectedColor?: string;
  selectedSize?: string;
  selectedVariant?: ProductVariant;

  selectedImage?: string;
  loading = false;
  added = false;


  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    public cartService: CartService
  ) { }

  ngOnInit() {
    this.product$ = this.route.params.pipe(
      switchMap(params =>
        this.productService.getProductById(+params['id'])
      )
    );

    this.product$.subscribe(p => {
      if (!p) return;

      this.product = p;
      this.selectedImage = p.images[0];

      const firstVariant = p.variants?.find(v => v.inStock);
      if (firstVariant?.color) {
        this.selectColor(firstVariant.color);
      }
    });
  }

  get colors(): ProductVariant[] {
    if (!this.product?.variants) return [];

    const map = new Map<string, ProductVariant>();
    this.product.variants.forEach(v => {
      if (v.color && !map.has(v.color)) {
        map.set(v.color, v);
      }
    });

    return Array.from(map.values());
  }

  get sizes(): ProductVariant[] {
    if (!this.product?.variants || !this.selectedColor) return [];

    return this.product.variants.filter(
      v => v.color === this.selectedColor
    );
  }

  selectColor(color: string) {
    this.selectedColor = color;
    this.selectedSize = undefined;
    this.selectedVariant = undefined;

    const variantWithImages = this.product?.variants?.find(
      v => v.color === color && v.images?.length
    );

    if (variantWithImages?.images?.length) {
      this.selectedImage = variantWithImages.images[0];
    }
  }

  selectSize(size: string) {
    this.selectedSize = size;

    this.selectedVariant = this.product?.variants?.find(
      v => v.color === this.selectedColor && v.size === size
    );
  }

  addToCart() {
    if (!this.selectedVariant || !this.product) return;

    this.cartService.addToCart({
      id: this.product.id,
      productName: this.product.name,
      variantId: this.selectedVariant.id,
      variantName: `${this.selectedVariant.color} / ${this.selectedVariant.size}`,
      price: this.selectedVariant.price,
      quantity: 1
      
    });

    this.added = true;


  }
}