import { Routes } from '@angular/router';
import { Home } from './home/home';
import { AboutUs } from './about-us/about-us';
import { CustomerDevliveryList } from './customer-devlivery-list/customer-devlivery-list';
import { CustomerDevliveryCreate } from './customer-devlivery-create/customer-devlivery-create';
import { CustomerDevliveryDetail } from './customer-devlivery-detail/customer-devlivery-detail';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'about', component: AboutUs },
  { path: 'list', component: CustomerDevliveryList },
  { path: 'create', component: CustomerDevliveryCreate },
  { path: 'customers/detail/:id',component: CustomerDevliveryDetail },
  { path: 'customers/edit/:id', component: CustomerDevliveryCreate },
];
