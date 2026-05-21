import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private apiUrl = 'http://localhost:3000/auth'; // Change this to your backend API URL

  constructor(private http: HttpClient) {}

  login(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, data);
  }

  register(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, data);
  }

  guardarToken(token: string) {
    localStorage.setItem('token', token);
  }

  obtenerToken(): string | null {
    return localStorage.getItem('token');
  }

  logout() {
    localStorage.removeItem('token');
  }

  estaLogueado(): boolean {
    return !!localStorage.getItem('token');
  }
  obtenerPerfil() {
    const token=this.obtenerToken();
    const headers=new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

  return this.http.get(
    'http://localhost:3000/perfil',
    { headers }
  );

}

}
