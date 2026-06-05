import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    HttpClientModule
  ],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})

export class Registro {

  registroForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient
  ) {

    this.registroForm = this.fb.group({

      nombre: ['', Validators.required],

      correo: [
        '',
        [Validators.required, Validators.email]
      ],

      password: [
        '',
        [Validators.required, Validators.minLength(6)]
      ]

    });

  }


  submitRegistro() {

    if (this.registroForm.invalid) {
      alert('Por favor, completa el formulario correctamente');
      return;
    }

    const datos = {
      name: this.registroForm.value.nombre,
      email: this.registroForm.value.correo,
      password: this.registroForm.value.password
    };

    this.http.post(
      'http://localhost:3000/auth/register',
      datos
    ).subscribe({

      next: (respuesta) => {
        console.log('Usuario guardado', respuesta);
        alert('Registro exitoso');
        this.registroForm.reset();
      },

      error: (error) => {
        console.log('Error', error);
        alert(error);
      }

    });

  }

}