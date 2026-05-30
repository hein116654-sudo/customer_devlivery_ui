import { Component, signal, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Customer } from '../model/customer';
import { CustomerService } from '../service/customer-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-customer-devlivery-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './customer-devlivery-list.html',
  styleUrl: './customer-devlivery-list.css',
})
export class CustomerDevliveryList implements OnInit {

  customerDelivery = signal<Customer[]>([]);
  loading = signal(true);
  error = signal(false);

  private customerService = inject(CustomerService);
  private router = inject(Router);

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers() {
    this.loading.set(true);
    this.error.set(false);

    this.customerService.getAll().subscribe({
      next: (res) => {
        console.log(res); 
        this.customerDelivery.set(res);
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.error.set(true);
        this.loading.set(false);
      }
    });
  }

  trackByCustomerId(_index: number, customer: Customer) {
    return customer.id;
  }

  deleteCustomer(id: number) {
    const ok = confirm('Are you sure to delete this customer?');
    if (!ok) return;

    this.customerService.delete(id).subscribe({
      next: (isDeleted) => {
        if (isDeleted) {
          alert('Deleted successfully');
          this.loadCustomers();
        } else {
          alert('Delete failed: Server rejected the action');
        }
      },
      error: (err) => {
        console.error(err);
        alert('Delete failed');
      }
    });
  }

  viewDetail(id: number) {
    this.router.navigate(['/customers/detail', id]);
  }

  editCustomer(id: number) {
    this.router.navigate(['/customers/edit', id]);
  }
}