# Automatización de Login - SauceDemo con Playwright

Inicio de sesión de https://www.saucedemo.com/.

## Requisitos
- Node.js 18 o superior.
- npm.

## Instalación
en ruta del proyecto C:\saucedemo-playwright>
ejecutar:
npm install
npx playwright install chromium


## Ejecución
en ruta del proyecto C:\saucedemo-playwright> npm test


Para observar el navegador durante la ejecución:
en ruta del proyecto  C:\saucedemo-playwright> npm run test:headed


Para abrir el reporte HTML
en ruta del proyecto C:\saucedemo-playwright> npm run test:report


## Cobertura
Las pruebas están en la carpeta tests/login.spec.js

| Prueba | Datos | Resultado esperado |
|---|---|---|
| Login exitoso | standard_user / secret_sauce | Navega a `/inventory.html` y muestra `Products`. |
| Login fallido | standard_user / clave_incorrecta | Permanece en login y muestra el mensaje de credenciales incorrectas. |


## Evidencias
Las capturas se guardan en la carpeta evidencias
-evidencias/login-exitoso.png
-evidencias/login-fallido.png




