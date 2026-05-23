import { Routes } from '@angular/router';

// Importamos los componentes de cada sección
import { InicioComponent } from './components/inicio/inicio.component';
import { ServiciosComponent } from './components/servicios/servicios.component';
import { ContactoComponent } from './components/contacto/contacto.component';

// Definición de las rutas de la aplicación.
// Cada ruta tiene una URL (path) y un componente asociado.
// Cuando el usuario navega, Angular Router carga el componente correspondiente
// SIN recargar la página entera (es lo que llamamos Single Page Application, SPA).
export const routes: Routes = [
  {
    path: '',                       // URL raíz "/"
    redirectTo: 'inicio',           // Redirige a /inicio por defecto
    pathMatch: 'full'
  },
  {
    path: 'inicio',
    component: InicioComponent      // Componente de bienvenida
  },
  {
    path: 'servicios',
    component: ServiciosComponent   // Galería + Blog
  },
  {
    path: 'contacto',
    component: ContactoComponent    // Formulario
  },
  {
    path: '**',                     // Cualquier otra URL
    redirectTo: 'inicio'            // Redirige al inicio
  }
];
