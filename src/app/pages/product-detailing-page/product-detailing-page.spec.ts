import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductDetailingPage } from './product-detailing-page';

describe('ProductDetailingPage', () => {
  let component: ProductDetailingPage;
  let fixture: ComponentFixture<ProductDetailingPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductDetailingPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductDetailingPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
