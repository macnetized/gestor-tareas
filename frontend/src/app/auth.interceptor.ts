import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from './auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const token = auth.token();

  // Solo añadimos el token a las peticiones de tareas, no al login
  const peticion =
    token && req.url.includes('/api/tareas')
      ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
      : req;

  return next(peticion).pipe(
    catchError((error: HttpErrorResponse) => {
      // Si el backend responde 401, el token no vale: se cierra la sesión
      if (error.status === 401) {
        auth.logout();
      }
      return throwError(() => error);
    }),
  );
};