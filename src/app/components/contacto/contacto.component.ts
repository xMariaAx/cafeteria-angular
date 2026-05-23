import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';
import { ReservasComponent } from '../reservas/reservas.component';

/**
 * Componente del formulario de Contacto (Ejercicio 2).
 *
 * Implementa un formulario REACTIVO con Angular usando FormGroup
 * y FormControl. Aplica las validaciones que pide el enunciado:
 *  - Todos los campos son obligatorios (Validators.required)
 *  - Email con formato correcto (Validators.email)
 *  - Mensaje con longitud mínima (Validators.minLength)
 *
 * Gestiona eventos:
 *  - valueChanges (cambios en los valores en tiempo real)
 *  - blur (pérdida de foco en los campos)
 *  - submit (envío del formulario)
 *
 * Los errores se muestran en tiempo real sin recargar la página.
 */
@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ReservasComponent],
  templateUrl: './contacto.component.html',
  styleUrl: './contacto.component.css'
})
export class ContactoComponent implements OnInit {

  // FormGroup que agrupa todos los controles del formulario
  formularioContacto!: FormGroup;

  // Indica si el formulario ha sido enviado correctamente
  enviado = false;

  ngOnInit(): void {
    // Creamos el formulario con sus controles y validaciones.
    // Cada FormControl recibe: valor inicial y array de validadores.
    this.formularioContacto = new FormGroup({
      nombre: new FormControl('', [
        Validators.required,
        Validators.minLength(2)
      ]),
      email: new FormControl('', [
        Validators.required,
        Validators.email
      ]),
      mensaje: new FormControl('', [
        Validators.required,
        Validators.minLength(10)
      ])
    });

    // Suscripción al evento valueChanges:
    // se dispara CADA VEZ que el usuario cambia algo en el formulario.
    // Se puede usar para validaciones en tiempo real o autoguardado.
    this.formularioContacto.valueChanges.subscribe(valor => {
      // En esta práctica solo lo dejamos preparado, sin acciones.
      // En un proyecto real aquí se podría guardar un borrador del mensaje.
    });
  }

  /**
   * Getter para acceder cómodamente al control "nombre" desde la plantilla.
   * Permite hacer formularioContacto.controls.nombre más corto.
   */
  get nombre(): FormControl {
    return this.formularioContacto.get('nombre') as FormControl;
  }

  get email(): FormControl {
    return this.formularioContacto.get('email') as FormControl;
  }

  get mensaje(): FormControl {
    return this.formularioContacto.get('mensaje') as FormControl;
  }

  /**
   * Se ejecuta al pulsar el botón de enviar (submit).
   * Si el formulario es válido, simulamos el envío.
   * Si no, marcamos todos los campos como "tocados" para mostrar los errores.
   */
  onSubmit(): void {
    if (this.formularioContacto.valid) {
      // En un proyecto real aquí se enviaría a un backend (API)
      // Para esta práctica solo mostramos el mensaje de éxito.
      console.log('Datos enviados:', this.formularioContacto.value);
      this.enviado = true;

      // Reiniciamos el formulario después de 3 segundos
      setTimeout(() => {
        this.formularioContacto.reset();
        this.enviado = false;
      }, 3000);
    } else {
      // Marcamos todos los campos como "tocados" para que aparezcan los errores
      this.formularioContacto.markAllAsTouched();
    }
  }

  /**
   * Se ejecuta cuando el usuario sale de un campo (pérdida de foco).
   * Lo usamos para forzar la validación en ese momento.
   * @param nombreCampo Nombre del campo (nombre, email o mensaje)
   */
  onBlur(nombreCampo: string): void {
    const control = this.formularioContacto.get(nombreCampo);
    if (control) {
      control.markAsTouched();
    }
  }

  /**
   * Devuelve true si un campo concreto tiene un error de un tipo concreto
   * y además ha sido tocado (para no mostrar errores antes de que el usuario
   * haya interactuado con el campo).
   */
  tieneError(nombreCampo: string, tipoError: string): boolean {
    const control = this.formularioContacto.get(nombreCampo);
    return !!(control && control.touched && control.hasError(tipoError));
  }
}
