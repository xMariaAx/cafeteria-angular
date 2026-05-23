import { Injectable, signal, computed } from '@angular/core';

/**
 * Cada línea del carrito: un producto con su cantidad.
 */
export interface LineaCarrito {
  id: number;
  nombre: string;
  precio: number;
  cantidad: number;
}

/**
 * Servicio que gestiona el carrito de pedido de la cafetería.
 * Permite añadir productos desde la carta, cambiar cantidades,
 * eliminar líneas y calcular el total.
 *
 * Usa "signals" de Angular 17, una forma moderna y reactiva
 * de gestionar el estado: cuando cambia el signal, todos los
 * componentes que lo usan se actualizan automáticamente.
 */
@Injectable({
  providedIn: 'root'
})
export class CarritoService {

  // Estado interno: lista de líneas como signal
  private lineas = signal<LineaCarrito[]>([]);

  // Signal público de solo lectura para que los componentes lean el carrito
  readonly carrito = this.lineas.asReadonly();

  // Signal calculado: número total de productos en el carrito
  readonly numeroProductos = computed(() =>
    this.lineas().reduce((suma, linea) => suma + linea.cantidad, 0)
  );

  // Signal calculado: precio total del carrito
  readonly total = computed(() =>
    this.lineas().reduce((suma, linea) => suma + (linea.precio * linea.cantidad), 0)
  );

  /**
   * Añade un producto al carrito. Si ya existe, incrementa la cantidad.
   */
  agregar(id: number, nombre: string, precio: number): void {
    this.lineas.update(actuales => {
      const existente = actuales.find(linea => linea.id === id);
      if (existente) {
        // Si ya está, devolvemos un nuevo array con la cantidad incrementada
        return actuales.map(linea =>
          linea.id === id ? { ...linea, cantidad: linea.cantidad + 1 } : linea
        );
      }
      // Si no estaba, lo añadimos con cantidad 1
      return [...actuales, { id, nombre, precio, cantidad: 1 }];
    });
  }

  /**
   * Quita una unidad. Si la cantidad llega a 0, elimina la línea.
   */
  quitar(id: number): void {
    this.lineas.update(actuales => {
      return actuales
        .map(linea =>
          linea.id === id ? { ...linea, cantidad: linea.cantidad - 1 } : linea
        )
        .filter(linea => linea.cantidad > 0);
    });
  }

  /**
   * Elimina completamente una línea del carrito.
   */
  eliminar(id: number): void {
    this.lineas.update(actuales => actuales.filter(linea => linea.id !== id));
  }

  /**
   * Vacía el carrito por completo.
   */
  vaciar(): void {
    this.lineas.set([]);
  }
}
