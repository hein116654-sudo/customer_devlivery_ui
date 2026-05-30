import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerDevliveryList } from './customer-devlivery-list';

describe('CustomerDevliveryList', () => {
  let component: CustomerDevliveryList;
  let fixture: ComponentFixture<CustomerDevliveryList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomerDevliveryList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomerDevliveryList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
