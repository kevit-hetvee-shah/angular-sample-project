import { HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private readonly ACCESS_TOKEN_KEY = "access_token"

  getAuthToken() {
    return localStorage.getItem(this.ACCESS_TOKEN_KEY)
  }

  setAuthToken(token: string) {
    localStorage.setItem(this.ACCESS_TOKEN_KEY, token)
  }

  removeAuthToken() {
    localStorage.removeItem(this.ACCESS_TOKEN_KEY)
  }

  isAuthenticated() {
    return !!this.getAuthToken();
  }

  getAuthHeaders(): HttpHeaders {
    const token = this.getAuthToken()
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    })
  }
}
