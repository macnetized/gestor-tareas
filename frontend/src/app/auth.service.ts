import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

interface LoginResponse {
  token: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8080/api/auth';
  private readonly clave = 'token';

  token = signal<string | null>(localStorage.getItem(this.clave));

  login(usuario: string, clave: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, { usuario, clave }).pipe(
      tap((respuesta) => {
        localStorage.setItem(this.clave, respuesta.token);
        this.token.set(respuesta.token);
      }),
    );
  }

  logout(): void {
    localStorage.removeItem(this.clave);
    this.token.set(null);
  }
}