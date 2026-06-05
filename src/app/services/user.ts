import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import axios from 'axios';
@Injectable({
  providedIn: 'root',
})
export class User {

  private apiUrl = 'http://localhost:3000/tareas';

  constructor(private http: HttpClient) {}
  obtenerPerfil(){
    return this.http.get(`${this.apiUrl}/perfil`);
  }


  

  async getUsers(): Promise<any[]> {
    try {
      const res = await axios.get(this.apiUrl);
      const data = res.data;
      console.log('Response data estructura:', data);
      console.log('Response data tipo:', typeof data);
      
      if (Array.isArray(data)) {
        return data;
      }
      
      // Buscar arreglo en propiedades comunes
      if (data && typeof data === 'object') {
        const arrayProps = ['data', 'usuarios', 'users', 'tareas', 'items', 'results'];
        for (const prop of arrayProps) {
          if (Array.isArray(data[prop])) {
            console.log(`Arreglo encontrado en data.${prop}`);
            return data[prop];
          }
        }
        
        // Si no hay propiedades conocidas, buscar la primera propiedad que sea arreglo
        for (const key in data) {
          if (Array.isArray(data[key])) {
            console.log(`Arreglo encontrado en data.${key}`);
            return data[key];
          }
        }
      }
      
      console.warn('getUsers no devolvió un arreglo:', data);
      return [];
    } catch (error) {
      console.error('Error en getUsers', error);
      throw error;
    }
  }

  async createUser(user: any): Promise<any> {
    const res = await axios.post(this.apiUrl, user);
    return res.data;
  }

  async updateUser(id: string, user: any): Promise<any> {
    const res = await axios.put(`${this.apiUrl}/${id}`, user);
    return res.data;
  }

  async deleteUser(id: string): Promise<void> {
    await axios.delete(`${this.apiUrl}/${id}`);
  }
}