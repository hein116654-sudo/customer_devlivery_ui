import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Customer } from '../model/customer';

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
   private baseUrl = 'http://localhost:8090/api/customers';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Customer[]> {
    return this.http.get<Customer[]>(`${this.baseUrl}/list`);
  }

  getById(id: number): Observable<Customer> {
    return this.http.get<Customer>(`${this.baseUrl}/detail/${id}`);
  }

 create(data: Customer): Observable<Customer> {
  return this.http.post<Customer>(`${this.baseUrl}/save`, data);
}

  update(id: number, data: Customer): Observable<Customer> {
    return this.http.put<Customer>(`${this.baseUrl}/update/${id}`, data);
  }

  delete(id: number): Observable<boolean> {
    return this.http.delete<boolean>(`${this.baseUrl}/deleteByCustomer/${id}`);
  }
  deleteAddress(addressId: number): Observable<boolean> {
  return this.http.delete<boolean>(`${this.baseUrl}/deleteByDelivery/${addressId}`);
}
}
