import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';

// Arranque de la aplicación Angular.
// Usamos el enfoque "standalone components" introducido en Angular 17,
// que evita tener que crear AppModule.
bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),       // Configuración del enrutador (Ejercicio 1)
    provideAnimations()           // Habilita las animaciones (Ejercicio 3)
  ]
}).catch(err => console.error(err));
