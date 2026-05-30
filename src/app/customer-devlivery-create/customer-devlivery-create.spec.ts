import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerDevliveryCreate } from './customer-devlivery-create';

describe('CustomerDevliveryCreate', () => {
  let component: CustomerDevliveryCreate;
  let fixture: ComponentFixture<CustomerDevliveryCreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomerDevliveryCreate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomerDevliveryCreate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
