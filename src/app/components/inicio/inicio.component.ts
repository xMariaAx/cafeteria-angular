import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AparecerScrollDirective } from '../../directives/aparecer-scroll.directive';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [RouterLink, AparecerScrollDirective],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent { }
