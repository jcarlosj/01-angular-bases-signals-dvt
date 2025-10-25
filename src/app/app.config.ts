import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    // HashStrategy (netlify): Agrega el # a la ruta, asi ---> http://localhost:4200/#/
    //                         No olvidar hacer 'ng build' y subir el directorio browser a Netlify
    {
      provide: LocationStrategy,
      useClass: HashLocationStrategy
    }
  ]
};
