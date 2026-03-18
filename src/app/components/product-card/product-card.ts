import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { Producto } from '../../models/producto';
import { CurrencyPipe } from '@angular/common';
import { NotificacionService } from '../../services/notificacion';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './product-card.html',
  styleUrls: ['./product-card.css']
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Producto;
  @Output() add = new EventEmitter<Producto>();

  private notificacionService = inject(NotificacionService);

  onAdd() {
    this.add.emit(this.product);
    this.notificacionService.mostrar('Producto añadido al carrito exitosamente');
  }
}