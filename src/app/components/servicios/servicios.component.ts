import { Component } from '@angular/core';
import { GaleriaComponent } from '../galeria/galeria.component';
import { BlogComponent } from '../blog/blog.component';
import { CartaComponent } from '../carta/carta.component';
import { AparecerScrollDirective } from '../../directives/aparecer-scroll.directive';

@Component({
  selector: 'app-servicios',
  standalone: true,
  imports: [GaleriaComponent, BlogComponent, CartaComponent, AparecerScrollDirective],
  templateUrl: './servicios.component.html',
  styleUrl: './servicios.component.css'
})
export class ServiciosComponent { }
