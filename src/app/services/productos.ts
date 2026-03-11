import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { Producto } from '../models/producto';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class ProductosService {

  private platformId = inject(PLATFORM_ID);

  constructor(private http: HttpClient) {}

  getAll(): Observable<Producto[]> {
    return this.http.get('/productos.xml', { responseType: 'text' }).pipe(
      map((xmlText) => this.parseProductsXml(xmlText))
    );
  }

  private parseProductsXml(xml: string): Producto[] {

    // Evita ejecutar DOMParser en SSR
    if (!isPlatformBrowser(this.platformId)) {
      return [];
    }

    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xml, 'text/xml');

    // Validación de XML mal formado
    if (xmlDoc.getElementsByTagName('parsererror').length > 0) {
      console.error('XML mal formado');
      return [];
    }

    // XML es case-sensitive
    const nodes = Array.from(xmlDoc.getElementsByTagName('Producto'));

    return nodes.map((node) => ({
      id: this.getNumber(node, 'id'),
      nombre: this.getText(node, 'nombre'),
      precio: this.getNumber(node, 'precio'),
      imagenUrl: this.getText(node, 'imagenUrl'),
      categoria: this.getText(node, 'categoria'),
      descripcion: this.getText(node, 'descripcion'),
      enStock: this.getBoolean(node, 'enStock'),
    }));
  }

  private getText(parent: Element, tag: string): string {
    return parent.getElementsByTagName(tag)[0]?.textContent?.trim() ?? '';
  }

  private getNumber(parent: Element, tag: string): number {
    const value = this.getText(parent, tag);
    const n = Number(value);
    return Number.isFinite(n) ? n : 0;
  }

  private getBoolean(parent: Element, tag: string): boolean {
    const value = this.getText(parent, tag).toLowerCase();
    return value === 'true' || value === '1' || value === 'yes';
  }
}