import { Component, EventEmitter,Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import {Form, FormBuilder, FormGroup, Validators} from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { User } from '../../services/user';
import {TaskService} from '../../services/task.service';
import { SocketService } from '../../services/socket.service';
import { TaskList } from "../task-list/task-list";
@Component({
  selector: 'app-user-form',
  standalone:true,
  imports: [ReactiveFormsModule, CommonModule, TaskList],
  templateUrl: './user-form.html',
  styleUrls: ['./user-form.css'],
})
export class UserForm {
  @Output() onSubmit= new EventEmitter<any>();
  UserForm: FormGroup;
  constructor (private fb:FormBuilder,
    private userService: User,
    private socketService: SocketService
    
    
  ){
    this.UserForm=this.fb.group({
      nombre:['', [Validators.required, Validators.minLength(3)] ],
      descripcion: ['', [Validators.required, Validators.minLength(3)]],
      fecha: ['', [Validators.required]],
    

    });
  }
  async submitCita(){
    console.log("boton apretado");
    if (this.UserForm.valid){
      try {
        const formValue=this.UserForm.value;
        const response=await this.userService.createUser({
          name: formValue.nombre,
          descripcion: formValue.descripcion,
          fecha: formValue.fecha
        });
        //socket
        this.socketService.emit('userCreated', response);
        this.onSubmit.emit(response);
        this.UserForm.reset();

        console.log('usuario creado', response);
    


      }catch(error){
        console.error('error al crear usuario:', error)
      }
      
    }
  }
  campoInvalido(campo: string):boolean {

    const control=this.UserForm.get(campo);
    return !!control && control.invalid && (control.touched||control.dirty);
  }



}
