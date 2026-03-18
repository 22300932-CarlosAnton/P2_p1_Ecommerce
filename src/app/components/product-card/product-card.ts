import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Producto } from '../../models/producto';
import { CurrencyPipe } from '@angular/common';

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

  onAdd() {
    this.add.emit(this.product);
  }
}