import { Component, inject, signal, viewChild } from '@angular/core';
import { Tarea } from './tarea.model';
import { TareaForm } from './tarea-form/tarea-form';
import { TareaList } from './tarea-list/tarea-list';
import { Login } from './login/login';
import { AuthService } from './auth.service';

@Component({
  imports: [TareaForm, TareaList, Login],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly auth = inject(AuthService);
  protected readonly title = signal('frontend');
  protected readonly lista = viewChild.required(TareaList);
  protected readonly tareaEditando = signal<Tarea | null>(null);
  protected readonly mostrarFormulario = signal(false);

  protected nuevaTarea(): void {
    this.tareaEditando.set(null);
    this.mostrarFormulario.set(true);
  }

  protected editar(tarea: Tarea): void {
    this.tareaEditando.set(tarea);
    this.mostrarFormulario.set(true);
  }

  protected alGuardar(): void {
    this.tareaEditando.set(null);
    this.mostrarFormulario.set(false);
    this.lista().cargar();
  }

  protected alCancelar(): void {
    this.tareaEditando.set(null);
    this.mostrarFormulario.set(false);
  }

  protected alBorrar(id: number): void {
    if (this.tareaEditando()?.id === id) {
      this.alCancelar();
    }
  }
  protected cerrarSesion(): void {
  this.auth.logout();
  }
}