import { Component, inject, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly auth = inject(AuthService);

  usuario = 'admin';
  clave = '';
  error = signal('');
  cargando = signal(false);

  conectado = output<void>();

  entrar(): void {
    this.error.set('');

    if (!this.usuario.trim() || !this.clave) {
      this.error.set('Introduce el usuario y la contraseña.');
      return;
    }

    this.cargando.set(true);

    this.auth.login(this.usuario, this.clave).subscribe({
      next: () => {
        this.cargando.set(false);
        this.conectado.emit();
      },
      error: () => {
        this.cargando.set(false);
        this.error.set('Usuario o contraseña incorrectos.');
      },
    });
  }
}