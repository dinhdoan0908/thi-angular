import { Routes } from '@angular/router';
import { List } from './list/list';
import { Add } from './add/add';
import { Update } from './update/update';
import { Register } from './register/register';
import { Login } from './login/login';
import { ListCategory } from './list-category/list-category';
import { AddCategory } from './add-category/add-category';
import { UpdateCategory } from './update-category/update-category';
import { Dashboard } from './dashboard/dashboard';

export const routes: Routes = [
  { path: 'event', component: List },
  { path: 'event/add', component: Add },
  { path: 'event/edit/:id', component: Update },
  { path: 'register', component: Register },
  { path: 'login', component: Login },
  { path: 'category', component: ListCategory },
  { path: 'category/add', component: AddCategory },
  { path: 'category/edit/:id', component: UpdateCategory },
  { path: 'dashboard', component: Dashboard },
];
