import { bootstrapApplication } from '@angular/platform-browser';

import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';

bootstrapApplication(AppComponent, appConfig).catch((error: unknown) => {
  // Si el bootstrap falla, al menos queda rastro en consola para depurar el demo.
  console.error('Error al arrancar la aplicación Interbienes:', error);
});
