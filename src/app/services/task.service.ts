import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private storageKey = 'todo_tasks_v1';

  constructor() {}

  // Load tasks from localStorage
  private loadTasks(): Task[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  // Save tasks to localStorage
  private saveTasks(tasks: Task[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(tasks));
  }

  // GET all tasks
  getAllTasks(): Task[] {
    return this.loadTasks();
  }

  // GET single task by ID
  getTaskById(id: string): Task | undefined {
    return this.loadTasks().find(t => t.id === id);
  }

  // CREATE new task
  createTask(task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Task {
    const tasks = this.loadTasks();
    
    const newTask: Task = {
      id: crypto.randomUUID(), // generates unique id
      name: task.name,
      description: task.description,
      status: task.status,
      priority: task.priority,
      createdAt: new Date().toISOString()
    };

    tasks.unshift(newTask); // add on top
    this.saveTasks(tasks);

    return newTask;
  }

  // UPDATE existing task
  updateTask(id: string, updates: Partial<Task>): Task | undefined {
    const tasks = this.loadTasks();
    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) return undefined;

    tasks[index] = {
      ...tasks[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    this.saveTasks(tasks);
    return tasks[index];
  }

  // DELETE task
  deleteTask(id: string) {
    const tasks = this.loadTasks().filter(t => t.id !== id);
    this.saveTasks(tasks);
  }
}
