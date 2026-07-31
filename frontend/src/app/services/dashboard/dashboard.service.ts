import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

const httpOptions = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  }),
};

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private baseUrl = 'http://localhost:3000/dashboard';  // URL da sua API

  constructor(private http: HttpClient) { }

  show(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}`, httpOptions).pipe(
      catchError((error) => {
        console.error('Error fetching dashboard data:', error);
        return throwError(error);
      })
    );
  }
}
