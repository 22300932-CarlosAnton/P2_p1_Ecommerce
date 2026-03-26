import { Component, OnInit, inject, signal, computed } from '@angular/core'; // ← OnInit e inject agregados
import { Producto } from '../../models/producto';
import { ProductosService } from '../../services/productos';
import { CarritoService } from '../../services/carrito';
import { ProductCardComponent } from '../product-card/product-card';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [ProductCardComponent],
  templateUrl: './catalogo.html',
  styleUrls: ['./catalogo.css'],
})
export class CatalogoComponent implements OnInit {
  private productsService = inject(ProductosService); // ← patrón nuevo
  private carritoService = inject(CarritoService);    // ← migrado desde constructor

  products = signal<Producto[]>([]);
  inStockCount = computed(() => this.products().filter(p => p.enStock).length);

  ngOnInit(): void {
    this.productsService.getAll().subscribe({        // ← getAll() según el servicio
      next: (data) => {
        this.products.set(data);
        console.log('Productos recibidos:', data);   // ← dentro del callback next
      },
      error: (err) => console.error('Error al obtener productos:', err),
    });
  }

  agregar(producto: Producto) {
    this.carritoService.agregar(producto);
  }
}