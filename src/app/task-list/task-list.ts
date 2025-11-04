import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskItemComponent } from '../task-item/task-item';
import { TaskService, Task } from '../task/task';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule, TaskItemComponent],
  templateUrl: './task-list.html',
  styleUrls: ['./task-list.css']
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  newTitle = '';
  newDescription = '';
  showOnlyUndone = false;

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.refreshTasks();
  }

  addTask() {
    const title = this.newTitle.trim();
    if (title) {
      this.taskService.addTask({ title, description: this.newDescription, done: false });
      this.newTitle = '';
      this.newDescription = '';
      this.refreshTasks();
    }
  }

  onRemoveTask(index: number) {
    this.taskService.removeTask(index);
    this.refreshTasks();
  }

  onToggleDone(index: number) {
    this.taskService.toggleDone(index);
    this.refreshTasks();
  }

  refreshTasks() {
    this.tasks = this.showOnlyUndone
      ? this.taskService.getTasks().filter(t => !t.done)
      : this.taskService.getTasks();
  }
}
