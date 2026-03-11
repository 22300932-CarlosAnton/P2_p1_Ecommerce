import { Injectable, signal, computed } from '@angular/core';
import { Producto } from '../models/producto';

export interface CarritoItem {
  producto: Producto;
  cantidad: number;
}

@Injectable({ providedIn: 'root' })
export class CarritoService {
  // Lista reactiva del carrito con cantidades
  private productosSignal = signal<CarritoItem[]>([]);

  // Exponer como readonly
  productos = this.productosSignal.asReadonly();

  // Computed signal for total items count
  totalItems = computed(() => 
    this.productosSignal().reduce((acc, item) => acc + item.cantidad, 0)
  );

  agregar(producto: Producto) {
    this.productosSignal.update(lista => {
      const existingIndex = lista.findIndex(item => item.producto.id === producto.id);

      if (existingIndex >= 0) {
        // Ya existe, incrementar cantidad
        const updated = [...lista];
        updated[existingIndex] = {
          ...updated[existingIndex],
          cantidad: updated[existingIndex].cantidad + 1
        };
        return updated;
      } else {
        // Nuevo producto
        return [...lista, { producto, cantidad: 1 }];
      }
    });
  }

  actualizarCantidad(id: number, cantidad: number) {
    if (cantidad <= 0) {
      this.quitar(id);
      return;
    }

    this.productosSignal.update(lista => {
      const index = lista.findIndex(item => item.producto.id === id);
      if (index === -1) return lista;

      const updated = [...lista];
      updated[index] = { ...updated[index], cantidad };
      return updated;
    });
  }

  incrementar(id: number) {
    this.productosSignal.update(lista => {
      const index = lista.findIndex(item => item.producto.id === id);
      if (index === -1) return lista;

      const updated = [...lista];
      updated[index] = {
        ...updated[index],
        cantidad: updated[index].cantidad + 1
      };
      return updated;
    });
  }

  decrementar(id: number) {
    this.productosSignal.update(lista => {
      const index = lista.findIndex(item => item.producto.id === id);
      if (index === -1) return lista;

      if (lista[index].cantidad <= 1) {
        // Si cantidad es 1, remover el producto
        return lista.filter(item => item.producto.id !== id);
      }

      const updated = [...lista];
      updated[index] = {
        ...updated[index],
        cantidad: updated[index].cantidad - 1
      };
      return updated;
    });
  }

  quitar(id: number) {
    this.productosSignal.update(lista => 
      lista.filter(item => item.producto.id !== id)
    );
  }

  vaciar() {
    this.productosSignal.set([]);
  }

  total(): number {
    return this.productosSignal().reduce(
      (acc, item) => acc + (item.producto.precio * item.cantidad), 
      0
    );
  }

  exportarXML() {
    const items = this.productosSignal();

    // Estructura XML manual
    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<recibo>\n`;

    for (const item of items) {
      xml += `  <producto>\n`;
      xml += `    <id>${item.producto.id}</id>\n`;
      xml += `    <nombre>${this.escapeXml(item.producto.nombre)}</nombre>\n`;
      xml += `    <precio>${item.producto.precio}</precio>\n`;
      xml += `    <cantidad>${item.cantidad}</cantidad>\n`;
      xml += `    <subtotal>${item.producto.precio * item.cantidad}</subtotal>\n`;
      if (item.producto.descripcion) {
        xml += `    <descripcion>${this.escapeXml(item.producto.descripcion)}</descripcion>\n`;
      }
      xml += `  </producto>\n`;
    }

    xml += `  <total>${this.total()}</total>\n`;
    xml += `</recibo>`;

    const blob = new Blob([xml], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'recibo.xml';
    a.click();

    URL.revokeObjectURL(url);
  }

  private escapeXml(text: string): string {
    return text
      .split('&').join('[AND]')
      .split('<').join('[LT]')
      .split('>').join('[GT]')
      .split('"').join('[QUOTE]')
      .split('[AND]').join('&')
      .split('[LT]').join('<')
      .split('[GT]').join('>')
      .split('[QUOTE]').join('"');
  }
}
