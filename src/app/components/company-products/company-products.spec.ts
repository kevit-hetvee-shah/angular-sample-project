import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompanyProducts } from './company-products';

describe('CompanyProducts', () => {
  let component: CompanyProducts;
  let fixture: ComponentFixture<CompanyProducts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompanyProducts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompanyProducts);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
