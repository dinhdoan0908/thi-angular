import { Component, OnInit } from '@angular/core';
import { Service } from '../service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
  imports: [],
})
export class Dashboard implements OnInit {
  productCount = 0;
  categoryCount = 0;

  constructor(private service: Service) {}

  ngOnInit() {
    this.service.getAll().subscribe((products: any) => {
      if (Array.isArray(products)) {
        this.productCount = products.length;
      } else if (products && typeof products === 'object') {
        this.productCount = Object.keys(products).length;
      }
    });

    this.service.listAllCategory().subscribe((categories: any) => {
      if (Array.isArray(categories)) {
        this.categoryCount = categories.length;
      } else if (categories && typeof categories === 'object') {
        this.categoryCount = Object.keys(categories).length;
      }
    });
  }
}
