import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms'
import { environment } from '../../../environments/environment'
import { LoginRequestInterface, LoginResponse } from '../../../app/interfaces/login'
import { Observable, throwError } from 'rxjs';
import { Http } from '../../../app/services/http'
import { HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router'
import { Auth } from '../../services/auth'


@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginForm = new FormGroup({
    username: new FormControl(''),
    password: new FormControl('')
  })
  request = inject(Http)
  router = inject(Router)
  auth = inject(Auth)
  headers = new HttpHeaders().set('Content-Type',
    'application/json'
  )

  private readonly apiUrl: string = `${environment.apiUrl}/auth/login`;

  loginRequest(): Observable<LoginResponse> {
    return this.request.post<LoginResponse>(
      this.apiUrl,
      this.loginForm.value as LoginRequestInterface,
      this.headers
    )
  }

  redirectToRegister() {
    this.router.navigate(['/register'])
  }

  onSubmit(): void {
    this.loginRequest().subscribe({
      next: (response) => {
        if (response.success) {
          console.log("SUCCESS", response)
          this.auth.setAuthToken(response.data.access_token)
          this.router.navigate([""])
        }
      },
      error: (error) => {
        console.log("ERROR")
      }
    })
  }
}
