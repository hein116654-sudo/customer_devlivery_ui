import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CustomerService } from '../service/customer-service';
import { Customer } from '../model/customer';

@Component({
  selector: 'app-customer-delivery-create',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './customer-devlivery-create.html',
  styleUrl: './customer-devlivery-create.css',
})
export class CustomerDevliveryCreate implements OnInit {

  private customerService = inject(CustomerService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  
  customerId: number | null = null;
  isEditMode = false;

  nestedForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(2)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl('', [Validators.required]),
    deliveryAddresses: new FormArray([])
  });

  get deliveryAddresses(): FormArray {
    return this.nestedForm.get('deliveryAddresses') as FormArray;
  }

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.customerId = +idParam;
      this.isEditMode = true;
      this.loadCustomerData(this.customerId);
    } else {
      this.addAddress();
    }
  }

  loadCustomerData(id: number) {
    this.customerService.getById(id).subscribe({
      next: (customer) => {
        this.nestedForm.patchValue({
          name: customer.name,
          email: customer.email,
          phone: customer.phone
        });

        if (customer.deliveryAddresses && customer.deliveryAddresses.length > 0) {
          customer.deliveryAddresses.forEach(addr => {
            this.deliveryAddresses.push(this.createAddressGroup(addr));
          });
        } else {
          this.addAddress(); 
        }
      },
      error: (err) => {
        console.error('Error fetching customer data', err);
        alert('Customer data could not be loaded. Please try again later.');
      }
    });
  }

  createAddressGroup(addr?: any): FormGroup {
    return new FormGroup({
      id: new FormControl(addr ? addr.id : null), 
      name: new FormControl(addr ? addr.name : '', Validators.required),
      buildingNo: new FormControl(addr ? addr.buildingNo : '', Validators.required),
      street: new FormControl(addr ? addr.street : '', Validators.required)
    });
  }

  addAddress() {
    this.deliveryAddresses.push(this.createAddressGroup());
  }

  removeAddress(index: number) {
    if (this.deliveryAddresses.length <= 1) {
      alert('At least one delivery address is required');
      return;
    }

    const addressGroup = this.deliveryAddresses.at(index) as FormGroup;
    const addressId = addressGroup.value.id; 
    if (addressId) {
      const ok = confirm('Are you sure you want to delete this address from the database?');
      if (!ok) return;

      this.customerService.deleteAddress(addressId).subscribe({
        next: (success) => {
          if (success) {
            this.deliveryAddresses.removeAt(index);
            alert('Address deleted successfully from database');
          } else {
            alert('Delete failed');
          }
        },
        error: (err) => {
          console.error(err);
          alert('Error deleting address');
        }
      });
    } else {
      this.deliveryAddresses.removeAt(index);
    }
  }

  onSubmit() {
    if (this.nestedForm.invalid) {
      this.nestedForm.markAllAsTouched();
      return;
    }

    const payload = this.nestedForm.getRawValue() as Customer;

    if (this.isEditMode && this.customerId) {
      // UPDATE MODE
      this.customerService.update(this.customerId, payload).subscribe({
        next: (res) => {
          console.log('Updated successfully', res);
          alert('Customer updated successfully');
          this.router.navigate(['/customers']);
        },
        error: (err) => {
          console.error('Update failed', err);
          alert('Update failed');
        }
      });
    } else {
      // CREATE MODE
      this.customerService.create(payload).subscribe({
        next: (res) => {
          console.log('Saved successfully', res);
          alert('Customer saved successfully');
          this.nestedForm.reset();
          this.deliveryAddresses.clear();
          this.addAddress();
        },
        error: (err) => {
          console.error('Save failed', err);
          alert('Save failed');
        }
      });
    }
  }
}