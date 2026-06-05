import { Component } from '@angular/core';
import { Auth } from '../../services/auth';
import {Router} from '@angular/router';

import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import {
  HttpClientModule
} from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    HttpClientModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})

export class Login {

  loginForm: FormGroup;

  constructor(
    private auth: Auth,
    private fb: FormBuilder,
    private router: Router
  
  ) {

    this.loginForm = this.fb.group({

      email: [
        '',
        [Validators.required, Validators.email]
      ],

      password: [
        '',
        [Validators.required, Validators.minLength(6)]
      ]

    });

  }


  login() {

    if (this.loginForm.invalid) {
      return;
    }

    const data = this.loginForm.value;

    this.auth.login(data).subscribe({

      next: (res: any) => {

        console.log(res);

        this.auth.guardarToken(res.token);

        this.router.navigate(['/user-form']);

      },

      error: (err) => {

        console.error(err);

      }

    });

  }

}