import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task, TaskPriority, TaskStatus } from '../../models/task.model';


@Component({
  selector: 'app-add-task',
  templateUrl: './add-task.component.html',
})
export class AddTaskComponent implements OnInit {

  taskForm!: FormGroup;
  isEdit = false;
  taskId: string | null = null;

  statusOptions: TaskStatus[] = ['pending', 'in-progress', 'completed'];
  priorityOptions: TaskPriority[] = ['High', 'Medium', 'Low'];

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    public router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Create Form
    this.taskForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      status: ['pending', Validators.required],
      priority: ['Medium', Validators.required],
    });

    // Check if edit
    this.taskId = this.route.snapshot.paramMap.get('id');
    if (this.taskId) {
      this.isEdit = true;
      const existingTask = this.taskService.getTaskById(this.taskId);
      if (existingTask) {
        this.taskForm.patchValue(existingTask);
      }
    }
  }

  submitForm() {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    if (this.isEdit && this.taskId) {
      this.taskService.updateTask(this.taskId, this.taskForm.value);
    } else {
      this.taskService.createTask(this.taskForm.value);
    }

    this.router.navigate(['/tasks']);
  }
}
