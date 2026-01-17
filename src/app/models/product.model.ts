export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  inStock: boolean;
  createdAt: string;
  images: string[]; 
  variants?: ProductVariant[];
  offer?: string;
}

export interface ProductVariant {
  id: number;
  name: string; 
  price: number; 
  inStock: boolean;  
  images?: string[];  
  offer?: string; 
   color?: string;
  size?: string;
}

