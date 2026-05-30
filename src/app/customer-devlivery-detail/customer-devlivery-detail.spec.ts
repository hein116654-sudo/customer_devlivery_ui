import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerDevliveryDetail } from './customer-devlivery-detail';

describe('CustomerDevliveryDetail', () => {
  let component: CustomerDevliveryDetail;
  let fixture: ComponentFixture<CustomerDevliveryDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomerDevliveryDetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomerDevliveryDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
