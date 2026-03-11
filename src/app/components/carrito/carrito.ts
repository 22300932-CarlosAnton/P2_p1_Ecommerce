import { Component, Signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { CarritoService, CarritoItem } from '../../services/carrito';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './carrito.html',
  styleUrls: ['./carrito.css'],
})
export class CarritoComponent {
  carrito: Signal<CarritoItem[]>;

  constructor(private carritoService: CarritoService) {
    this.carrito = this.carritoService.productos;
  }

  get total() {
    return this.carritoService.total();
  }

  incrementar(id: number) {
    this.carritoService.incrementar(id);
  }

  decrementar(id: number) {
    this.carritoService.decrementar(id);
  }

  quitar(id: number) {
    this.carritoService.quitar(id);
  }

  vaciar() {
    this.carritoService.vaciar();
  }

  exportarXML() {
    this.carritoService.exportarXML();
  }
}
