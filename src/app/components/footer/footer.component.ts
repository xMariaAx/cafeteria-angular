import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Componente del pie de página.
 * Contiene información de la empresa, mapa del sitio, redes sociales
 * y aviso legal. Aparece en todas las páginas.
 */
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  // Año actual para el copyright (se calcula dinámicamente)
  anioActual = new Date().getFullYear();
}
