import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { Customer } from '../model/customer';
import { CustomerService } from '../service/customer-service';

@Component({
  selector: 'app-customer-devlivery-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './customer-devlivery-detail.html',
  styleUrl: './customer-devlivery-detail.css',
})
export class CustomerDevliveryDetail implements OnInit {

  customer = signal<Customer | null>(null);

  loading = signal(true);

  error = signal(false);

  private route = inject(ActivatedRoute);

  private router = inject(Router);

  private customerService = inject(CustomerService);

  ngOnInit(): void {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    if (!id) {
      this.error.set(true);
      this.loading.set(false);
      return;
    }

    this.customerService.getById(id).subscribe({

      next: (res) => {
        this.customer.set(res);
        this.loading.set(false);
      },

      error: (err) => {
        console.error(err);
        this.error.set(true);
        this.loading.set(false);
      }

    });

  }

  backToList() {
    this.router.navigate(['/list']);
  }

}