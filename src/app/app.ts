import { Component } from '@angular/core';
import { TaskListComponent } from './task-list/task-list';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TaskListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {}
