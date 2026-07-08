import { Component, signal, WritableSignal } from '@angular/core';

interface Task {
  id: number;
  title: string;
  completed: boolean;
}
@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  tasks=signal<Task[]>([])
  title=signal('')

  addTask(){
    if (this.title().trim()) {
      this.tasks.update((task)=>[...task,{id:this.tasks().length,title:this.title(),completed:false}])
    }
    this.title.set('')
  }
 
  
}
