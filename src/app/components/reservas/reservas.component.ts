import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';

/**
 * Componente de Reservas.
 *
 * Segundo formulario reactivo más complejo que el de Contacto:
 *  - Más campos (nombre, teléfono, fecha, hora, comensales)
 *  - Validación de fecha (no puede ser anterior a hoy)
 *  - Validación de número de comensales (entre 1 y 12)
 *  - Validación de teléfono con expresión regular (regex)
 *
 * Demuestra el uso de:
 *  - Validators.pattern (regex para el teléfono)
 *  - Validadores personalizados (fecha no anterior a hoy)
 *  - Validators.min y Validators.max
 */
@Component({
  selector: 'app-reservas',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './reservas.component.html',
  styleUrl: './reservas.component.css'
})
export class ReservasComponent implements OnInit {

  formularioReserva!: FormGroup;
  reservaConfirmada = false;
  fechaMinima = '';

  // Horas disponibles para reservar
  horasDisponibles = [
    '13:00', '13:30', '14:00', '14:30', '15:00',
    '20:00', '20:30', '21:00', '21:30'
  ];

  ngOnInit(): void {
    // Calculamos la fecha de hoy en formato YYYY-MM-DD
    // para usarla como mínima en el campo de fecha
    const hoy = new Date();
    this.fechaMinima = hoy.toISOString().split('T')[0];

    // Creamos el formulario con sus validaciones
    this.formularioReserva = new FormGroup({
      nombre: new FormControl('', [
        Validators.required,
        Validators.minLength(2)
      ]),
      telefono: new FormControl('', [
        Validators.required,
        // Regex: 9 dígitos, opcionalmente con espacios o guiones
        Validators.pattern(/^[6-9][0-9\s-]{8,15}$/)
      ]),
      fecha: new FormControl('', [
        Validators.required,
        this.validarFechaNoPasada.bind(this)
      ]),
      hora: new FormControl('', [
        Validators.required
      ]),
      comensales: new FormControl(2, [
        Validators.required,
        Validators.min(1),
        Validators.max(12)
      ]),
      observaciones: new FormControl('')
    });
  }

  /**
   * Validador personalizado: comprueba que la fecha elegida
   * no sea anterior a hoy.
   */
  validarFechaNoPasada(control: FormControl): {[key: string]: any} | null {
    if (!control.value) return null;
    const fechaSeleccionada = new Date(control.value);
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    if (fechaSeleccionada < hoy) {
      return { fechaPasada: true };
    }
    return null;
  }

  // Getters para acceder fácilmente a los controles
  get nombre() { return this.formularioReserva.get('nombre') as FormControl; }
  get telefono() { return this.formularioReserva.get('telefono') as FormControl; }
  get fecha() { return this.formularioReserva.get('fecha') as FormControl; }
  get hora() { return this.formularioReserva.get('hora') as FormControl; }
  get comensales() { return this.formularioReserva.get('comensales') as FormControl; }

  /**
   * Comprueba si un campo tiene un error concreto y ha sido tocado.
   */
  tieneError(campo: string, error: string): boolean {
    const c = this.formularioReserva.get(campo);
    return !!(c && c.touched && c.hasError(error));
  }

  /**
   * Maneja el envío del formulario.
   */
  onSubmit(): void {
    if (this.formularioReserva.valid) {
      console.log('Reserva confirmada:', this.formularioReserva.value);
      this.reservaConfirmada = true;
      setTimeout(() => {
        this.formularioReserva.reset({ comensales: 2 });
        this.reservaConfirmada = false;
      }, 4000);
    } else {
      this.formularioReserva.markAllAsTouched();
    }
  }
}
