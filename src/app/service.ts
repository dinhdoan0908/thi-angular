import { UpdateCategory } from './update-category/update-category';
import { ListCategory } from './list-category/list-category';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Service {
  constructor(private http: HttpClient) {}
  Register(values: any) {
    return this.http.post(`http://localhost:3000/register`, values);
  }
  Login(values: any) {
    return this.http.post(`http://localhost:3000/login`, values);
  }
  getAll() {
    return this.http.get(`http://localhost:3000/event`);
  }
  getDetail(id: any) {
    return this.http.get(`http://localhost:3000/event/${id}`);
  }
  add(values: any) {
    return this.http.post(`http://localhost:3000/event`, values);
  }
  update(id: any, values: any) {
    return this.http.put(`http://localhost:3000/event/${id}`, values);
  }
  delete(id: any) {
    return this.http.delete(`http://localhost:3000/event/${id}`);
  }
  listAllCategory() {
    return this.http.get(`http://localhost:3000/category/`);
  }
  deleteCategory(id: any) {
    return this.http.delete(`http://localhost:3000/category/${id}`);
  }
  addCategory(values: any) {
    return this.http.post(`http://localhost:3000/category`, values);
  }
  UpdateCategory(id: any, values: any) {
    return this.http.put(`http://localhost:3000/category/${id}`, values);
  }
  getDetailCategory(id: any) {
    return this.http.get(`http://localhost:3000/category/${id}`);
  }
}
