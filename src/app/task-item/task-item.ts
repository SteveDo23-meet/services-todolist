import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../task/task';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-item.html',
  styleUrls: ['./task-item.css']
})
export class TaskItemComponent {
  @Input() task!: Task;
  @Input() index!: number;
  @Output() remove = new EventEmitter<number>();
  @Output() toggleDone = new EventEmitter<number>();

  deleteTask() {
    this.remove.emit(this.index);
  }

  toggleTask() {
    this.toggleDone.emit(this.index);
  }
}
