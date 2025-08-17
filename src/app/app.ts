import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { LayoutAdmin } from './layout-admin/layout-admin';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, RouterOutlet, LayoutAdmin],

  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  title = 'web2081-angular-base';
}
