import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CarritoService } from '../../services/carrito.service';

interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: 'cafe' | 'dulce' | 'salado' | 'bebida' | 'desayuno';
  vegano: boolean;
  destacado: boolean;
  ingredientes: string[];
  alergenos: string[];
  calorias: number;
}

/**
 * Componente de la Carta de la cafetería.
 * Muestra 24 productos con filtros, buscador y un modal de detalle
 * con los ingredientes, alérgenos y calorías.
 */
@Component({
  selector: 'app-carta',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './carta.component.html',
  styleUrl: './carta.component.css'
})
export class CartaComponent {

  carritoService = inject(CarritoService);

  categoriaActiva: 'todos' | 'cafe' | 'dulce' | 'salado' | 'bebida' | 'desayuno' = 'todos';
  soloVeganos = false;

  // Producto que se muestra en el modal de detalle (null si está cerrado)
  productoSeleccionado = signal<Producto | null>(null);

  productos: Producto[] = [
    // CAFÉ
    { id: 1, nombre: 'Espresso', descripcion: 'Café puro 100% arábica, tostado de la semana.', precio: 1.60, categoria: 'cafe', vegano: true, destacado: false, calorias: 5,
      ingredientes: ['Café arábica de Etiopía'], alergenos: [] },
    { id: 2, nombre: 'Flat White', descripcion: 'Doble ristretto con leche texturizada.', precio: 2.80, categoria: 'cafe', vegano: false, destacado: true, calorias: 120,
      ingredientes: ['Café arábica', 'Leche entera de vaca'], alergenos: ['Lactosa'] },
    { id: 3, nombre: 'Cappuccino', descripcion: 'Espresso, leche y espuma cremosa con cacao.', precio: 2.50, categoria: 'cafe', vegano: false, destacado: false, calorias: 110,
      ingredientes: ['Café arábica', 'Leche entera', 'Cacao puro'], alergenos: ['Lactosa'] },
    { id: 4, nombre: 'Latte de avena', descripcion: 'Café con leche de avena sin azúcares añadidos.', precio: 3.20, categoria: 'cafe', vegano: true, destacado: true, calorias: 95,
      ingredientes: ['Café arábica', 'Leche de avena (sin azúcares añadidos)'], alergenos: ['Gluten (avena)'] },
    { id: 5, nombre: 'Cortado', descripcion: 'Espresso suavizado con un toque de leche caliente.', precio: 1.80, categoria: 'cafe', vegano: false, destacado: false, calorias: 45,
      ingredientes: ['Café arábica', 'Leche entera'], alergenos: ['Lactosa'] },
    { id: 6, nombre: 'Cold brew', descripcion: 'Café extraído en frío durante 18 horas. Suave y dulce.', precio: 3.50, categoria: 'cafe', vegano: true, destacado: true, calorias: 15,
      ingredientes: ['Café arábica de Colombia', 'Agua filtrada', 'Hielo'], alergenos: [] },

    // DESAYUNO
    { id: 7, nombre: 'Tostada de mantequilla', descripcion: 'Pan de masa madre con mantequilla francesa.', precio: 3.20, categoria: 'desayuno', vegano: false, destacado: false, calorias: 280,
      ingredientes: ['Pan de masa madre', 'Mantequilla francesa Échiré', 'Sal en escamas'], alergenos: ['Gluten', 'Lactosa'] },
    { id: 8, nombre: 'Yogur con granola', descripcion: 'Yogur griego con granola casera y miel.', precio: 4.80, categoria: 'desayuno', vegano: false, destacado: true, calorias: 320,
      ingredientes: ['Yogur griego', 'Granola casera', 'Miel de azahar', 'Frutos rojos'], alergenos: ['Lactosa', 'Frutos secos'] },
    { id: 9, nombre: 'Porridge de avena', descripcion: 'Avena cocida con bebida vegetal y plátano caramelizado.', precio: 5.20, categoria: 'desayuno', vegano: true, destacado: false, calorias: 380,
      ingredientes: ['Avena', 'Bebida de almendra', 'Plátano', 'Canela', 'Azúcar moreno'], alergenos: ['Gluten', 'Frutos secos'] },
    { id: 10, nombre: 'Pan con tomate', descripcion: 'Pan tostado con tomate rallado y AOVE.', precio: 3.80, categoria: 'desayuno', vegano: true, destacado: false, calorias: 220,
      ingredientes: ['Pan rústico', 'Tomate fresco', 'Aceite de oliva virgen extra', 'Sal'], alergenos: ['Gluten'] },

    // DULCE
    { id: 11, nombre: 'Croissant clásico', descripcion: 'Hojaldre de mantequilla francesa, hecho cada mañana.', precio: 2.20, categoria: 'dulce', vegano: false, destacado: false, calorias: 290,
      ingredientes: ['Harina de trigo', 'Mantequilla francesa', 'Levadura madre', 'Huevo', 'Azúcar'], alergenos: ['Gluten', 'Lactosa', 'Huevo'] },
    { id: 12, nombre: 'Tarta de zanahoria', descripcion: 'Receta vegana con frosting de anacardos.', precio: 4.50, categoria: 'dulce', vegano: true, destacado: true, calorias: 340,
      ingredientes: ['Zanahoria', 'Harina integral', 'Aceite de coco', 'Anacardos', 'Sirope de arce', 'Canela'], alergenos: ['Gluten', 'Frutos secos'] },
    { id: 13, nombre: 'Cookie de avena', descripcion: 'Cookie casera con chocolate negro 70%.', precio: 2.00, categoria: 'dulce', vegano: true, destacado: false, calorias: 180,
      ingredientes: ['Avena', 'Chocolate negro 70%', 'Aceite de coco', 'Azúcar moreno'], alergenos: ['Gluten', 'Soja'] },
    { id: 14, nombre: 'Cheesecake', descripcion: 'Tarta de queso al horno estilo neoyorquino.', precio: 4.80, categoria: 'dulce', vegano: false, destacado: true, calorias: 410,
      ingredientes: ['Queso crema', 'Galletas', 'Mantequilla', 'Huevo', 'Azúcar', 'Vainilla'], alergenos: ['Gluten', 'Lactosa', 'Huevo'] },
    { id: 15, nombre: 'Brownie de chocolate', descripcion: 'Brownie casero con nueces y chocolate negro.', precio: 3.50, categoria: 'dulce', vegano: false, destacado: false, calorias: 380,
      ingredientes: ['Chocolate negro', 'Mantequilla', 'Harina', 'Huevo', 'Nueces', 'Azúcar'], alergenos: ['Gluten', 'Lactosa', 'Huevo', 'Frutos secos'] },
    { id: 16, nombre: 'Muffin de arándanos', descripcion: 'Bizcocho esponjoso con arándanos frescos.', precio: 3.20, categoria: 'dulce', vegano: false, destacado: false, calorias: 290,
      ingredientes: ['Harina', 'Arándanos frescos', 'Mantequilla', 'Huevo', 'Azúcar', 'Limón'], alergenos: ['Gluten', 'Lactosa', 'Huevo'] },

    // SALADO
    { id: 17, nombre: 'Tostada de aguacate', descripcion: 'Pan de masa madre, aguacate, tomate y semillas.', precio: 6.50, categoria: 'salado', vegano: true, destacado: true, calorias: 380,
      ingredientes: ['Pan de masa madre', 'Aguacate', 'Tomate cherry', 'Semillas de sésamo', 'Lima', 'Sal'], alergenos: ['Gluten', 'Sésamo'] },
    { id: 18, nombre: 'Bagel de salmón', descripcion: 'Bagel artesano con salmón ahumado y queso crema.', precio: 7.90, categoria: 'salado', vegano: false, destacado: false, calorias: 480,
      ingredientes: ['Bagel artesano', 'Salmón ahumado', 'Queso crema', 'Eneldo', 'Alcaparras', 'Cebolla roja'], alergenos: ['Gluten', 'Lactosa', 'Pescado'] },
    { id: 19, nombre: 'Quiche de espinacas', descripcion: 'Quiche vegetariana con espinacas y queso de cabra.', precio: 5.80, categoria: 'salado', vegano: false, destacado: true, calorias: 420,
      ingredientes: ['Masa quebrada', 'Espinacas', 'Queso de cabra', 'Huevo', 'Nata'], alergenos: ['Gluten', 'Lactosa', 'Huevo'] },
    { id: 20, nombre: 'Sándwich club', descripcion: 'Sándwich de pollo, bacon, tomate y mostaza casera.', precio: 7.20, categoria: 'salado', vegano: false, destacado: false, calorias: 540,
      ingredientes: ['Pan de molde', 'Pollo', 'Bacon', 'Tomate', 'Lechuga', 'Mostaza casera'], alergenos: ['Gluten', 'Mostaza'] },

    // BEBIDA
    { id: 21, nombre: 'Limonada artesana', descripcion: 'Limón fresco prensado, jengibre y menta.', precio: 3.50, categoria: 'bebida', vegano: true, destacado: false, calorias: 80,
      ingredientes: ['Limón', 'Jengibre fresco', 'Menta', 'Agua con gas', 'Azúcar moreno'], alergenos: [] },
    { id: 22, nombre: 'Chai latte', descripcion: 'Té negro especiado con leche al vapor.', precio: 3.20, categoria: 'bebida', vegano: false, destacado: false, calorias: 180,
      ingredientes: ['Té negro Assam', 'Canela', 'Cardamomo', 'Jengibre', 'Leche entera', 'Miel'], alergenos: ['Lactosa'] },
    { id: 23, nombre: 'Matcha latte', descripcion: 'Matcha ceremonial japonés con leche de avena.', precio: 3.80, categoria: 'bebida', vegano: true, destacado: true, calorias: 90,
      ingredientes: ['Matcha ceremonial', 'Leche de avena', 'Sirope de agave'], alergenos: ['Gluten (avena)'] },
    { id: 24, nombre: 'Kombucha', descripcion: 'Té fermentado artesano sabor frutos rojos.', precio: 4.20, categoria: 'bebida', vegano: true, destacado: false, calorias: 35,
      ingredientes: ['Kombucha base', 'Frutos rojos', 'Hibisco'], alergenos: [] }
  ];

  // Buscador
  busqueda = '';

  get productosFiltrados(): Producto[] {
    const texto = this.busqueda.trim().toLowerCase();
    return this.productos.filter(producto => {
      const cumpleCategoria = this.categoriaActiva === 'todos' ||
                             producto.categoria === this.categoriaActiva;
      const cumpleVegano = !this.soloVeganos || producto.vegano;
      const cumpleBusqueda = !texto ||
                            producto.nombre.toLowerCase().includes(texto) ||
                            producto.descripcion.toLowerCase().includes(texto);
      return cumpleCategoria && cumpleVegano && cumpleBusqueda;
    });
  }

  filtrarPorCategoria(categoria: typeof this.categoriaActiva): void {
    this.categoriaActiva = categoria;
  }

  alternarVeganos(): void {
    this.soloVeganos = !this.soloVeganos;
  }

  agregarAlCarrito(producto: Producto, event: Event): void {
    event.stopPropagation();
    this.carritoService.agregar(producto.id, producto.nombre, producto.precio);
  }

  cantidadEnCarrito(productoId: number): number {
    const linea = this.carritoService.carrito().find(l => l.id === productoId);
    return linea ? linea.cantidad : 0;
  }

  /**
   * Abre el modal de detalle con los ingredientes del producto.
   */
  verDetalle(producto: Producto): void {
    this.productoSeleccionado.set(producto);
    document.body.style.overflow = 'hidden';
  }

  cerrarDetalle(): void {
    this.productoSeleccionado.set(null);
    document.body.style.overflow = '';
  }
}
