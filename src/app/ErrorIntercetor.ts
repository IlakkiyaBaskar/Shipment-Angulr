import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { HttpInterceptorFn } from '@angular/common/http';


export const ErrorInterceptor:  HttpInterceptorFn =  (req, next) => { 

    return next(req).pipe(
      catchError((error: HttpErrorResponse) => {
        
        console.error('HTTP Error:', error);

        if (error.status === 401) {
            throwError(() => new Error('Unuthorized error; please try again later.'));
        } else if (error.status === 404) {
            throwError(() => new Error('Not found error; please try again later.'));
        } else {
            throwError(() => new Error('Something bad happened; please try again later.'));
        }

        return throwError(() => new Error('Something bad happened; please try again later.'));
      })
    );
  
}