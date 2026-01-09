import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, throwError, catchError } from 'rxjs';
import { ApiErrorResponse } from '../interfaces/common';

@Injectable({
  providedIn: 'root',
})
export class Http {

  constructor(private http: HttpClient) { }

  handleError(error: any): Observable<never> {
    const errorResponse: ApiErrorResponse = {
      success: error.success || false,
      status_code: error.status_code || 500,
      message: error.message || "An error Occurred",
      details: error.details
    };
    return throwError(() => errorResponse);

  }
  get<T>(url: string, headers?: HttpHeaders, params?: HttpParams): Observable<T> {
    return this.http.get<T>(url, { headers, params }).pipe(catchError(this.handleError));
  }

  post<T>(url: string, body: any, headers?: HttpHeaders, params?: HttpParams): Observable<T> {
    return this.http.post<T>(url, body, { headers, params }).pipe(catchError(this.handleError));
  }
}
