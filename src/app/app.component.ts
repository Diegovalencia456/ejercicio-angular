import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormularioProductoComponent } from './formulario-producto/formulario-producto.component';
import { ListaProductosComponent } from './lista-productos/lista-productos.component';

export interface Producto {
  id: number;
  nombre: string;
  precio: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormularioProductoComponent, ListaProductosComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {

  productos: Producto[] = [];
  siguienteId = 1;

  agregarProducto(producto: Producto) {
    producto.id = this.siguienteId++;
    this.productos.push(producto);
  }

  eliminarProducto(id: number) {
    this.productos = this.productos.filter(p => p.id !== id);
  }

  get total(): number {
    return this.productos.reduce((suma, p) => suma + p.precio, 0);
  }
}
