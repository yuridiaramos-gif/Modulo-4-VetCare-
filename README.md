
# Módulo 4 — Vet Care (NativeScript)

Aplicación móvil de cuidado veterinario desarrollada con NativeScript para el Módulo 4, con manejo de estado tipo Redux, captura de foto de mascota, compartir plan de cuidado, notificaciones/toast, integración con Firebase Messaging, marcador en Google Maps y pruebas unitarias con Jasmine/Karma.

## Estructura del repositorio

- `app/app.ts` — Punto de entrada de la aplicación.
- `app/main-page.xml` — Vista principal con catálogo de servicios, switches, acciones y contenedor de mapa.
- `app/main-page.ts` — Lógica de interfaz, cámara, `social-share`, toast, Redux y mapa.
- `app/store/vet-care-store.ts` — Estado, acciones, reducer y store de Redux.
- `app/services/firebase-vet-service.ts` — Servicio de inicialización y escucha de Firebase Messaging.
- `app/tests/vet-care-store.spec.ts` — Pruebas unitarias con Jasmine.
- `package.json` — Dependencias y scripts del proyecto.
- `karma.conf.js` — Configuración de Karma + Jasmine.
- `App_Resources/Android/src/main/AndroidManifest.xml` — Permisos, `API_KEY` de Google Maps y servicio de Firebase.
- `App_Resources/Android/google-services.json` — Configuración de Firebase para Android (`org.nativescript.vetcare`).

## Funcionalidades incluidas

- Selección de servicios veterinarios (Consulta General, Vacuna Refuerzo, Desparasitación, Limpieza Dental) con Redux.
- Captura de fotografía de mascota (`@nativescript/camera`).
- Compartir plan o cita (`@nativescript/social-share`).
- Alertas visuales (`@triniwiz/nativescript-
