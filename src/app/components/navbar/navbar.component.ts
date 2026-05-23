import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '../../services/theme.service';

/**
 * Componente de la barra de navegación superior.
 * Muestra los enlaces a las tres secciones de la web y un botón
 * para alternar entre modo claro y oscuro.
 *
 * Usa routerLinkActive para resaltar la sección activa según la URL,
 * cumpliendo el requisito del Ejercicio 1.
 */
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

  constructor(public themeService: ThemeService) {}

  /**
   * Cambia entre modo claro y oscuro al pulsar el botón.
   */
  cambiarTema(): void {
    this.themeService.alternar();
  }
}
