import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { LightboxComponent } from '../lightbox/lightbox.component';

interface ImagenGaleria {
  id: number;
  url: string;
  alt: string;
  titulo: string;
}

/**
 * Componente de la galería de imágenes (Ejercicio 3).
 * Muestra varias miniaturas y una imagen principal grande.
 * Al hacer clic en la imagen principal se abre el lightbox.
 */
@Component({
  selector: 'app-galeria',
  standalone: true,
  imports: [CommonModule, LightboxComponent],
  templateUrl: './galeria.component.html',
  styleUrl: './galeria.component.css',
  animations: [
    trigger('fundido', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.95)' }),
        animate('300ms ease-out',
          style({ opacity: 1, transform: 'scale(1)' }))
      ])
    ])
  ]
})
export class GaleriaComponent {

  imagenes: ImagenGaleria[] = [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200',
      alt: 'Taza de café latte con dibujo de corazón',
      titulo: 'Café de especialidad'
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1200',
      alt: 'Granos de café tostados',
      titulo: 'Granos seleccionados'
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=1200',
      alt: 'Variedad de pasteles y bollería',
      titulo: 'Repostería artesana'
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200',
      alt: 'Interior acogedor de cafetería',
      titulo: 'Nuestro local'
    },
    {
      id: 5,
      url: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1200',
      alt: 'Persona trabajando con portátil',
      titulo: 'Zona de coworking'
    }
  ];

  imagenSeleccionada: ImagenGaleria = this.imagenes[0];
  lightboxAbierto = false;

  seleccionarImagen(imagen: ImagenGaleria): void {
    this.imagenSeleccionada = imagen;
  }

  esActiva(imagen: ImagenGaleria): boolean {
    return imagen.id === this.imagenSeleccionada.id;
  }

  /**
   * Abre el lightbox con la imagen seleccionada actualmente.
   */
  abrirLightbox(): void {
    this.lightboxAbierto = true;
  }

  cerrarLightbox(): void {
    this.lightboxAbierto = false;
  }

  /**
   * Avanza a la siguiente imagen de la galería.
   * Útil cuando el usuario navega con el botón "siguiente".
   */
  siguienteImagen(): void {
    const indiceActual = this.imagenes.findIndex(img => img.id === this.imagenSeleccionada.id);
    const siguienteIndice = (indiceActual + 1) % this.imagenes.length;
    this.imagenSeleccionada = this.imagenes[siguienteIndice];
  }

  /**
   * Retrocede a la imagen anterior de la galería.
   */
  imagenAnterior(): void {
    const indiceActual = this.imagenes.findIndex(img => img.id === this.imagenSeleccionada.id);
    const anteriorIndice = (indiceActual - 1 + this.imagenes.length) % this.imagenes.length;
    this.imagenSeleccionada = this.imagenes[anteriorIndice];
  }
}
