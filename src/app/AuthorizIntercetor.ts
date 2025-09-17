// authorization.interceptor.ts (for functional interceptors in Angular 15+)
import { HttpInterceptorFn } from '@angular/common/http';
 // Assuming your token is in environment

export const authorizationInterceptor: HttpInterceptorFn = (req, next) => {
  const authToken = localStorage.getItem("token"); // Get your authentication token

  // Clone the request and add the Authorization header
  const authReq = req.clone({
    headers: req.headers.set('Authorization', `Bearer ${authToken}`)
  });

  // Pass the cloned request to the next handler
  return next(authReq);
};