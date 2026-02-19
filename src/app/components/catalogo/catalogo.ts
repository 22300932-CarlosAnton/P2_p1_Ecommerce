import { Component, inject } from '@angular/core';
import { ProductCardComponent } from '../product-card/product-card';
import { Producto } from '../../models/producto.model';
import { ProductosService } from '../../services/productos.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-catalogo',
  imports: [ProductCardComponent],
  standalone: true,
  templateUrl: './catalogo.html',
  styleUrls: ['./catalogo.css'],
})
export class CatalogoComponent {
  private productosService = inject(ProductosService)
  productos = toSignal(this.productosService.getAll(), { initialValue: [] });

}
