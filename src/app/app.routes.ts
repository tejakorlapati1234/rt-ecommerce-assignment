import { Routes } from '@angular/router';
import { ProductListingPage } from './pages/product-listing-page/product-listing-page';
import { CartComponent } from './pages/cart/cart';
import { ProductDetailingPage } from './pages/product-detailing-page/product-detailing-page';


export const routes: Routes = [
  { path: '', component: ProductListingPage },
  { path: 'product/:id', component: ProductDetailingPage },
  { path: 'cart', component: CartComponent }
];


