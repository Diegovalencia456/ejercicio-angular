import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Producto } from '../app.component';

@Component({
  selector: 'app-formulario-producto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './formulario-producto.component.html'
})
export class FormularioProductoComponent {

  nombre = '';
  precio = 0;

  @Output() productoCreado = new EventEmitter<Producto>();

  agregar() {
    if (!this.nombre || this.precio <= 0) return;

    const nuevoProducto: Producto = {
      id: 0,
      nombre: this.nombre,
      precio: this.precio
    };

    this.productoCreado.emit(nuevoProducto);

    this.nombre = '';
    this.precio = 0;
  }
}
