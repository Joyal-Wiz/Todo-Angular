import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { TaskListComponent } from './components/task-list/task-list.component';
import { AddTaskComponent } from './components/add-task/add-task.component';
import { TaskViewComponent } from './components/task-view/task-view.component';

const routes: Routes = [
  { path: '', redirectTo: 'tasks', pathMatch: 'full' },

  { path: 'tasks', component: TaskListComponent },

  { path: 'tasks/add', component: AddTaskComponent },

  { path: 'tasks/edit/:id', component: AddTaskComponent },

  { path: 'tasks/view/:id', component: TaskViewComponent },

  { path: '**', redirectTo: 'tasks' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
