import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Producto } from '../app.component';

@Component({
  selector: 'app-lista-productos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-productos.component.html'
})
export class ListaProductosComponent {

  @Input() productos: Producto[] = [];
  @Output() productoEliminado = new EventEmitter<number>();

  eliminar(id: number) {
    this.productoEliminado.emit(id);
  }
}
