import { Component, Input, Output, EventEmitter, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Componente Lightbox: muestra una imagen a pantalla completa
 * cuando el usuario hace clic en una imagen de la galería.
 *
 * Demuestra el uso de:
 *  - @Input para recibir datos del componente padre
 *  - @Output con EventEmitter para enviar eventos al padre
 *  - @HostListener para escuchar eventos del documento (tecla Escape)
 */
@Component({
  selector: 'app-lightbox',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lightbox.component.html',
  styleUrl: './lightbox.component.css'
})
export class LightboxComponent {

  // El padre nos pasa la URL y el texto alternativo de la imagen
  @Input() imagenUrl = '';
  @Input() imagenAlt = '';
  @Input() titulo = '';
  @Input() abierto = false;

  // Evento que disparamos cuando el usuario cierra el lightbox
  @Output() cerrar = new EventEmitter<void>();

  /**
   * Cierra el lightbox al pulsar la tecla Escape.
   * @HostListener escucha eventos en el documento entero.
   */
  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.abierto) {
      this.cerrar.emit();
    }
  }

  cerrarLightbox(): void {
    this.cerrar.emit();
  }
}
