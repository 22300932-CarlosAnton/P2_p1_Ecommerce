import { Component, computed, signal } from '@angular/core';
import { Producto } from '../../models/producto';
import { ProductosService } from '../../services/productos';
import { CarritoService } from '../../services/carrito';
import { ProductCardComponent } from '../product-card/product-card';
import { CarritoComponent } from '../carrito/carrito';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [ProductCardComponent, CarritoComponent],
  templateUrl: './catalogo.html',
  styleUrls: ['./catalogo.css'],
})
export class CatalogoComponent {
  products = signal<Producto[]>([]);
  inStockCount = computed(() => this.products().filter(p => p.enStock).length);

  constructor(
    private productsService: ProductosService,
    private carritoService: CarritoService
  ) {
    this.productsService.getAll().subscribe({
      next: (data) => this.products.set(data),
      error: (err) => console.error('Error cargando XML:', err),
    });
  }

  agregar(producto: Producto) {
    this.carritoService.agregar(producto);
  }
}
