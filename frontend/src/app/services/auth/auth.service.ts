import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

const httpOptions = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  }),
};

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'http://localhost:3000/auth';  // URL da sua API

  constructor(private http: HttpClient) { }

  loginEmployee(email: string, password: string): Observable<any> {
    return this.http.post<any>(
      `${this.baseUrl}/login/employee`,
      { email, password },
      httpOptions
    ).pipe(
      map((response) => {
        // Store token and user type in localStorage
        localStorage.setItem('currentUser', response.token);
        localStorage.setItem('userType', response.userType);
        localStorage.setItem('userId', response.userId);
        return response;
      }),
      catchError((error) => {
        // Handle error
        console.error('Error during login:', error);
        return throwError(error);
      })
    );
  }

  registerEmployee(data: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/register/employee`, data, httpOptions).pipe(
      catchError((error) => {
        console.error('Error during registration:', error);
        return throwError(error);
      })
    );
  }
  registerEmployeeLoggedIn(data: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/register/employee/loggedIn`, data, httpOptions).pipe(
      catchError((error) => {
        console.error('Error during registration:', error);
        return throwError(error);
      })
    );
  }

  registerClientStaff(data: any): Observable<any>{
    return this.http.post<any>(`${this.baseUrl}/register/client/staff`, data, httpOptions).pipe(
      catchError((error) => {
        console.error('Error during registration:', error);
        return throwError(error);
      })
    );
  }
  
  logoutEmployee(): Observable<any> {
    return this.http.get(`${this.baseUrl}/logout/employee`, { withCredentials: true }).pipe(
      catchError((error) => {
        console.error('Error during logout:', error);
        return throwError(error);
      })
    );
  }

  isLoggedIn(): Observable<boolean> {
    const currentUser = localStorage.getItem('currentUser');
    const isLoggedIn = currentUser !== null;
    return of(isLoggedIn);
  }

  getUserType(email: string): Observable<string> {
    const userType = localStorage.getItem('userType');
    if (userType !== null) {
      return of(userType);
    } else {
      // if 'userType' not defined, throw error
      return throwError('User type not found in localStorage');
    }
  }

  loggedIn() {
    return localStorage.getItem('currentUser') != null;
  }

  logoutClient(): Observable<any> {
    return this.http.get(`${this.baseUrl}/logout/client`, { withCredentials: true }).pipe(
      catchError((error) => {
        console.error('Error during logout:', error);
        return throwError(error);
      })
    );
  }

  loginClient(email: string, password: string): Observable<any> {
    return this.http.post<any>(
      `${this.baseUrl}/login/client`,
      { email, password },
      httpOptions
    ).pipe(
      map((response) => {
        // Store token and user type in localStorage
        localStorage.setItem('currentUser', response.token);
        localStorage.setItem('userType', response.userType);
        localStorage.setItem('userId', response.userId);
        return response;
      }),
      catchError((error) => {
        // Handle error
        console.error('Error during login:', error);
        return throwError(error);
      })
    );
  }

  registerClient(data: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/register/client`, data, httpOptions).pipe(
      catchError((error) => {
        console.error('Error during registration:', error);
        return throwError(error);
      })
    );
  }
}
