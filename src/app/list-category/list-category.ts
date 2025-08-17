import { Component } from '@angular/core';
import { Service } from '../service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-list-category',
  imports: [RouterLink],
  templateUrl: './list-category.html',
  styleUrl: './list-category.scss',
})
export class ListCategory {
  category: any = [];
  constructor(private service: Service) {}
  ngOnInit() {
    // ...call api
    this.service.listAllCategory().subscribe({
      next: (data: any) => {
        this.category = data;
      },
    });
  }
  onDelete(id: any) {
    if (window.confirm('Are you sure you want to delete this event?')) {
      this.service.deleteCategory(id).subscribe({
        next: () => {
          this.category = this.category.filter((event: any) => event.id !== id);
          alert('Event deleted successfully');
        },
      });
    }
  }
}
