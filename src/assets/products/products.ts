import { Product } from '../../app/models/product.model';

export const PRODUCTS: Product[] = Array.from({ length: 60 }).map((_, i) => {
  const brand = ['Nike', 'Adidas', 'Puma', 'Apple', 'Samsung', 'Boat', 'Woodland'][i % 7];

  // Brand-specific images
  const brandImages: Record<string, string[]> = {
    Nike: [
      'puma/puma-1.jpg', // Using Puma images as placeholders for Nike Adidas and others
      'puma/puma-2.jpg',
      'puma/puma-3.jpg',
      'puma/puma-4.jpg',
      'puma/puma-5.jpg',
      'puma/puma-6.jpg',
      'puma/puma-7.jpg',
    ],
    Adidas: [
      'puma/puma-1.jpg',
      'puma/puma-2.jpg',
      'puma/puma-3.jpg',
      'puma/puma-4.jpg',
      'puma/puma-5.jpg',
      'puma/puma-6.jpg',
      'puma/puma-7.jpg',
    ],
    Puma: [
      'puma/puma-1.jpg',
      'puma/puma-2.jpg',
      'puma/puma-3.jpg',
      'puma/puma-4.jpg',
      'puma/puma-5.jpg',
      'puma/puma-6.jpg',
      'puma/puma-7.jpg',
    ],
    Apple: [
      'iphone/iphone-1-1.jpg',
      'iphone/iphone-2.jpg',
      'iphone/iphone-3.jpg',
      'iphone/iphone-4.jpg',
      'iphone/iphone-5.jpg',
      'iphone/iphone-6.jpg',
    ],
    Samsung: [
      'iphone/iphone-1-1.jpg',
      'iphone/iphone-2.jpg',
      'iphone/iphone-3.jpg',
      'iphone/iphone-4.jpg',
      'iphone/iphone-5.jpg',
      'iphone/iphone-6.jpg',
    ],
    Boat: [
      'iphone/iphone-1-1.jpg',
      'iphone/iphone-2.jpg',
      'iphone/iphone-3.jpg',
      'iphone/iphone-4.jpg',
      'iphone/iphone-5.jpg',
      'iphone/iphone-6.jpg',
    ],
    Woodland: [
      'puma/puma-1.jpg',
      'puma/puma-2.jpg',
      'puma/puma-3.jpg',
      'puma/puma-4.jpg',
      'puma/puma-5.jpg',
      'puma/puma-6.jpg',
      'puma/puma-7.jpg',
    ]
  };

  const basePrice = 1000 + i * 50;

  return {
    id: i + 1,
    name: `${brand} Product ${i + 1}`,
    brand,
    price: 1000 + i * 50,
    inStock: i % 5 !== 0,
    createdAt: new Date(Date.now() - i * 86400000).toISOString(),
    images: brandImages[brand],
    variants: [
      {
        id: i * 10 + 1,
        name: 'White & Black / M',
        color: 'White & Black',
        size: 'M',
        price: basePrice - 200,
        inStock: true,
        offer: '20% off',
        images: brandImages[brand],
      },
      {
        id: i * 10 + 1,
        name: 'White & Black / L',
        color: 'White & Black',
        size: 'L',
        price: basePrice - 100,
        inStock: true,
        offer: '10% off',
        images: brandImages[brand],
      },
      {
        id: i * 10 + 1,
        name: 'White & Black / S',
        color: 'White & Black',
        size: 'S',
        price: basePrice - 300,
        inStock: true,
        offer: '30% off',
        images: brandImages[brand],
      },
      {
        id: i * 10 + 2,
        name: 'White & Red / L',
        color: 'White & Red',
        size: 'L',
        price: basePrice - 100,
        inStock: i % 3 !== 0,
        offer: '10% off',
        images: brandImages[brand],
      },
      {
        id: i * 10 + 1,
        name: 'White & Red / S',
        color: 'White & Red',
        size: 'S',
        price: basePrice - 300,
        inStock: true,
        offer: '30% off',
        images: brandImages[brand],
      },
      {
        id: i * 10 + 1,
        name: 'White & Red / M',
        color: 'White & Red',
        size: 'M',
        price: basePrice - 200,
        inStock: true,
        offer: '20% off',
        images: brandImages[brand],
      },
    ],
  };
});
