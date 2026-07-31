import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpErrorResponse,
} from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class JwtInterceptorService implements HttpInterceptor {
  constructor(private cookieService: CookieService, private router: Router
  ) {}

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    // get the current user's JWT token from localStorage
    const currentUserStr = localStorage.getItem('currentUser');

    // Clone the request to modify it
    let modifiedRequest = request;

    // Add the JWT token as a cookie if it exists
    if (currentUserStr) {
      // Set the cookie using ngx-cookie-service
      this.cookieService.set('jwt', currentUserStr, { path: '/' });

      // Clone the request with credentials and proper headers
      modifiedRequest = request.clone({
        withCredentials: true,
      });
    }

    return next.handle(modifiedRequest).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401) {
          // Remove token from localStorage
          localStorage.removeItem('currentUser');
          localStorage.removeItem('userType');
          localStorage.removeItem('userId');

          // Optionally navigate to the login page
          this.router.navigate(['/login/employee']);
        }
        return throwError(error);
      })
    );
  }
}