import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import axios from 'axios';
@Injectable({
  providedIn: 'root',
})
export class TaskService {

//TODO:implementar el servicio de tareas para el CRUD de tareas
//TODO: implementar JWT 
private apiUrl = 'http://localhost:3000';

constructor(private http: HttpClient) {}
obtenerTareas(){
  return this.http.get(`${this.apiUrl}/tareas`);
}
//post
async createTarea(tarea:any):Promise<any>{
  const res=await axios.post(this.apiUrl+'/tareas',tarea);
  return res.data;
}
//get
async getTareas(): Promise<any[]> {
  try{
    const res=await axios.get(`${this.apiUrl}/tareas`);
    return res.data;
  }
  catch(error){
    console.error('Error en getTareas', error);
    throw error;
  }


}


}


