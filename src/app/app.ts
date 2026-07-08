import { Component, signal, WritableSignal } from '@angular/core';
@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  tasks=signal([{id:0,title:"team Lunch",completed:true}])
  title=signal(" ")
 
  
}
