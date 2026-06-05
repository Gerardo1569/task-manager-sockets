import { Routes } from '@angular/router';
import { Perfil } from './components/perfil/perfil';
import { Home } from './components/home/home';
import { Registro } from './components/registro-form/registro/registro';
import { Login } from './components/login/login';
import {UserForm} from './components/user-form/user-form';
export const routes: Routes = [
    {
  path: 'perfil',
  component: Perfil
}
,
    {
  path: 'home',
  component: Home
}
,
{
  path: 'registro',
  component: Registro
},
{
  path: 'login',
  component: Login
},
{
  path: 'user-form',
  component: UserForm
}
];
