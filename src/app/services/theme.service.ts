import { Injectable } from '@angular/core';

/**
 * Servicio que gestiona el tema visual de la aplicación.
 *
 * Por defecto la app es oscura (estilo Linear/GitHub).
 * El usuario puede alternar al modo claro pulsando el botón del navbar.
 * La preferencia se guarda en localStorage.
 */
@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  // Indica si está activo el modo claro (oscuro es el por defecto)
  private modoClaro = false;

  aplicarTemaInicial(): void {
    const guardado = localStorage.getItem('tema');
    if (guardado === 'claro') {
      this.activarClaro();
    } else {
      this.activarOscuro();
    }
  }

  alternar(): void {
    if (this.modoClaro) {
      this.activarOscuro();
    } else {
      this.activarClaro();
    }
  }

  /** Devuelve true si está activo el modo claro. */
  esModoClaro(): boolean {
    return this.modoClaro;
  }

  /** Devuelve true si está activo el modo oscuro (es el por defecto). */
  esModoOscuro(): boolean {
    return !this.modoClaro;
  }

  private activarClaro(): void {
    document.body.classList.add('light-theme');
    localStorage.setItem('tema', 'claro');
    this.modoClaro = true;
  }

  private activarOscuro(): void {
    document.body.classList.remove('light-theme');
    localStorage.setItem('tema', 'oscuro');
    this.modoClaro = false;
  }
}
