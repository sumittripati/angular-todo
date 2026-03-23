import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
// export class App {
//     protected readonly title = signal('to-do');
//     task = ""
//     status = "initial"
//     mytask: any[] = []

//   addTask(e:Event){
//     e.preventDefault()

//     const newTask={
//       id: Date.now(),
//       task: this.task, 
//       status: this.status
//     }
//     console.log("newtask", newTask)

//     this.mytask.push(newTask)
//     this.task = ""
//     this.status = "initial"
//   }
//   trackByfn(index:number, item:any){
//      return item.id
//   }
//   deletBtn(id:number){
//     console.log("click", id)
//     this.mytask.splice(id, 1);
//   }
//   updateTask(item:any){
//     console.log("update", item)
//     this.task = item.task
//   }
// }


export class App {
    protected readonly title = signal('to-do');
    task = ""
    status = "initial"
    mytask: any[] = []
    editId:number | null = null 
    searchText = "";
    filterStatus = "all"; // all | initial | pending | done

    ngOnInit() {
    const data = localStorage.getItem('tasks');
    if (data) {
      this.mytask = JSON.parse(data);
    }
  }
  addTask(e:Event){
    e.preventDefault()
   
    if (!this.task.trim()) return;

    if(this.editId !== null){
      this.mytask = this.mytask.map((item)=> item.id === this.editId ? {...item, task: this.task , status:this.status} : item)
      this.editId = null
      this.saveToLocalStorage();
      this.task = ""
      this.status = "initial"
    }else{
      const newTask={
      id: Date.now(),
      task: this.task, 
      status: this.status
    }
    console.log("newtask", newTask)

    this.mytask.push(newTask)
    this.saveToLocalStorage();
    this.task = ""
    this.status = "initial"
    }
   
  }
  trackByfn(index:number, item:any){
     return item.id
  }
  deletBtn(id: number) {
    this.mytask = this.mytask.filter(item => item.id !== id);
    this.saveToLocalStorage();
  }
  updateTask(item:any){
    console.log("heyy",item)
    this.task = item.task;
    this.status = item.status;
    this.editId = item.id;
    console.log("update",item.task, item.status, item.id)
  }
  searchItem(){
    return this.mytask.filter((item)=>{
      if (this.filterStatus === 'initial') return item.status === 'initial';
      if (this.filterStatus === 'pending') return item.status === 'pending';
      if (this.filterStatus === 'done') return item.status === 'done';
      return true
    }).filter(item =>
      item.task.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
  saveToLocalStorage() {
  localStorage.setItem('tasks', JSON.stringify(this.mytask));
  }

}
