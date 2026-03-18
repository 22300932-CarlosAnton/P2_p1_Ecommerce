import { Injectable, signal } from '@angular/core';

export interface Notificacion {
  id: number;
  mensaje: string;
}

@Injectable({ providedIn: 'root' })
export class NotificacionService {
  private notificacionesSignal = signal<Notificacion[]>([]);
  notificaciones = this.notificacionesSignal.asReadonly();

  private idCounter = 0;

  mostrar(mensaje: string, duracion = 1500) {
    const id = ++this.idCounter;
    
    this.notificacionesSignal.update(lista => [
      ...lista,
      { id, mensaje }
    ]);

    setTimeout(() => {
      this.notificacionesSignal.update(lista => 
        lista.filter(n => n.id !== id)
      );
    }, duracion);
  }
}
