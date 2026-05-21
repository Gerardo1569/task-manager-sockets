import { Component, OnInit } from '@angular/core';
import { User } from '../../services/user';
import { CommonModule } from '@angular/common';
import {Auth} from '../../services/auth';
@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css',
})
export class Perfil implements OnInit {

  usuario:any;
  constructor(private user: User) {}

 ngOnInit(): void {
  this.user.obtenerPerfil().subscribe({
    next: (res: any) => {

      console.log(res);

      this.usuario = {
        email: res.user.email,
        uid: res.user.uid
      };

      console.log(this.usuario);

    },
    error: (err) => {
      console.error(err);
    }
  });
}
}