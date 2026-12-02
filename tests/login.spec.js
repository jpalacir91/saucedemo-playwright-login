const { test, expect } = require('@playwright/test');

const URL_LOGIN = '/';
const USUARIO_VALIDO = 'standard_user';
const CLAVE_VALIDA = 'secret_sauce';

// Caso a: inicio de sesión exitoso.
test('Login exitoso con credenciales válidas', async ({ page }) => {
  await page.goto(URL_LOGIN);
  await page.locator('[data-test="username"]').fill(USUARIO_VALIDO);
  await page.locator('[data-test="password"]').fill(CLAVE_VALIDA);
  await page.locator('[data-test="login-button"]').click();

  await expect(page).toHaveURL(/inventory\.html$/);
  await expect(page.locator('.title')).toHaveText('Products');
  await expect(page.locator('.inventory_list')).toBeVisible();

  // Evidencia visual del login exitoso.
  await page.screenshot({
    path: 'evidencias/login-exitoso.png',
    fullPage: true
  });
});

// Casos b y c: login fallido y validación del mensaje.
test('Login fallido muestra mensaje de credenciales incorrectas', async ({ page }) => {
  await page.goto(URL_LOGIN);
  await page.locator('[data-test="username"]').fill(USUARIO_VALIDO);
  await page.locator('[data-test="password"]').fill('clave_incorrecta');
  await page.locator('[data-test="login-button"]').click();

  const mensajeError = page.locator('[data-test="error"]');
  await expect(mensajeError).toBeVisible();
  await expect(mensajeError).toContainText(
    'Username and password do not match any user in this service'
  );
  await expect(page).toHaveURL(/saucedemo\.com\/?$/);

  // Evidencia visual del login fallido y su mensaje.
  await page.screenshot({
    path: 'evidencias/login-fallido.png',
    fullPage: true
  });
});
