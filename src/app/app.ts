import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserForm } from './components/user-form/user-form';
import { UserList } from './components/user-list/user-list';
import { Perfil } from "./components/perfil/perfil";
import { CommonModule } from '@angular/common';
import { Home } from './components/home/home';
@Component({
  
  selector: 'app-root',
  imports: [RouterOutlet,Home],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('user-manager-app');

}

