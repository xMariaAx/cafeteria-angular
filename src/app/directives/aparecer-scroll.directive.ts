import { Directive, ElementRef, OnInit, OnDestroy, inject } from '@angular/core';

/**
 * Directiva personalizada que detecta cuando un elemento HTML
 * entra en la zona visible del navegador (viewport) y le añade
 * la clase CSS "visible".
 *
 * Permite hacer animaciones de aparición al hacer scroll.
 *
 * Uso en una plantilla:
 *   <div appAparecerScroll>Contenido</div>
 *
 * Y en el CSS:
 *   div { opacity: 0; transform: translateY(20px); }
 *   div.visible { opacity: 1; transform: translateY(0); }
 *
 * Usa la API moderna IntersectionObserver del navegador,
 * mucho más eficiente que escuchar el evento de scroll.
 */
@Directive({
  selector: '[appAparecerScroll]',
  standalone: true
})
export class AparecerScrollDirective implements OnInit, OnDestroy {

  private elemento = inject(ElementRef);
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    // Configuramos el observer: el elemento se considera visible
    // cuando al menos un 15% de su área entra en el viewport.
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Una vez visible, dejamos de observar (animación de una sola vez)
            this.observer?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    // Empezamos a observar el elemento
    this.observer.observe(this.elemento.nativeElement);
  }

  ngOnDestroy(): void {
    // Limpieza: importante para evitar fugas de memoria
    this.observer?.disconnect();
  }
}
