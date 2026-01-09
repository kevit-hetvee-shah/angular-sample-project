import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, Validator, Validators } from '@angular/forms'
import { Router } from '@angular/router';
import { Http } from '../../../app/services/http'
import { Auth } from '../../services/auth'
import { RegisterRequestInterface, RegisterUserResponse } from '../../interfaces/register'
import { HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment'
import { Refresh } from '../../services/refresh';
import { Observable, throwError } from 'rxjs';



@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  router = inject(Router)
  request = inject(Http)
  auth = inject(Auth)
  refresh = inject(Refresh)
  headers = new HttpHeaders().set('Content-Type',
    'application/json'
  )
  stateList = [
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttarakhand",
    "Uttar Pradesh",
    "West Bengal"
  ]
  private readonly apiUrl: string = `${environment.apiUrl}/auth/register`;


  registerForm = new FormGroup({
    username: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(8), Validators.maxLength(16)]),
    confirmPassword: new FormControl('', [Validators.required, Validators.minLength(8), Validators.maxLength(16)]),
    address: new FormGroup({
      state: new FormControl('', [Validators.required]),
      city: new FormControl('', [Validators.required]),
      landmark: new FormControl('')
    })

  })

  redirectToLogin() {
    this.router.navigate(["/login"])
  }

  registerRequest(): Observable<RegisterUserResponse> {
    return this.request.post(this.apiUrl, this.registerForm.value as RegisterRequestInterface,
      this.headers
    )
  }

  onSubmit() {
    this.registerRequest().subscribe({
      next: (response) => {
        if (response.success) {
          console.log("Registration Successful")
          this.router.navigate(["/login"])
        }
      },
      error: (error) => {
        console.log(error)
      }
    })
  }

  loadUsers() {
    this.refresh.triggerOnRefresh();

  }

}
