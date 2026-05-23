import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarritoService } from '../../services/carrito.service';

/**
 * Componente del carrito flotante de pedido.
 * Aparece como botón en la esquina inferior derecha mostrando
 * el número de productos. Al pulsarlo, se despliega un panel
 * con todas las líneas del carrito.
 *
 * Lee del CarritoService que es un signal, por lo que se
 * actualiza automáticamente cuando cambia el contenido.
 */
@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carrito.component.html',
  styleUrl: './carrito.component.css'
})
export class CarritoComponent {

  carritoService = inject(CarritoService);

  // Estado local: si el panel está abierto o cerrado
  abierto = signal(false);

  // Mensaje al confirmar el pedido
  mensajePedido = signal('');

  alternarPanel(): void {
    this.abierto.update(v => !v);
  }

  cerrarPanel(): void {
    this.abierto.set(false);
  }

  confirmarPedido(): void {
    const total = this.carritoService.total();
    this.mensajePedido.set(`¡Pedido de ${total.toFixed(2)}€ confirmado! Pasa a recogerlo.`);
    this.carritoService.vaciar();
    setTimeout(() => {
      this.mensajePedido.set('');
      this.cerrarPanel();
    }, 3000);
  }
}
