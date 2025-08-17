import { Component } from '@angular/core';
import { Service } from '../service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-list',

  imports: [RouterLink],
  templateUrl: './list.html',
  styleUrl: './list.scss',
})
export class List {
  events: any = [];
  constructor(private service: Service) {}
  ngOnInit() {
    // ...call api
    this.service.getAll().subscribe({
      next: (data: any) => {
        this.events = data;
      },
    });
  }
  onDelete(id: any) {
    if (window.confirm('Are you sure you want to delete this event?')) {
      this.service.delete(id).subscribe({
        next: () => {
          this.events = this.events.filter((event: any) => event.id !== id);
          alert('Event deleted successfully');
        },
      });
    }
  }
}
