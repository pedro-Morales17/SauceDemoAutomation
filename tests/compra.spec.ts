import { test, expect } from '@playwright/test';
import { crearCarpeta } from '../utils/screenshot';
import { generarPDF } from '../utils/pdfReport';

test('Compra completa', async ({ page }) => {

const carpeta=crearCarpeta();

await page.goto("https://www.saucedemo.com");

await page.screenshot({
path:`${carpeta}/01-login.png`
});

await page.locator("#user-name").fill("standard_user");

await page.locator("#password").fill("secret_sauce");

await page.locator("#login-button").click();

await expect(page).toHaveURL(/inventory/);

await page.screenshot({
path:`${carpeta}/02-home.png`
});

await page.locator("#add-to-cart-sauce-labs-backpack").click();

await page.locator("#add-to-cart-sauce-labs-bike-light").click();

await page.screenshot({
path:`${carpeta}/03-productos.png`
});

await page.locator(".shopping_cart_link").click();

await page.screenshot({
path:`${carpeta}/04-carrito.png`
});

await page.locator("#checkout").click();

await page.screenshot({
path:`${carpeta}/05-checkout.png`
});

await page.locator("#first-name").fill("Gabriel");

await page.locator("#last-name").fill("Perez");

await page.locator("#postal-code").fill("110111");

await page.screenshot({
path:`${carpeta}/06-datos.png`
});

await page.locator("#continue").click();

await page.screenshot({
path:`${carpeta}/07-overview.png`
});

await page.locator("#finish").click();

await page.screenshot({
path:`${carpeta}/08-finish.png`
});

await expect(page.locator(".complete-header"))
.toContainText("Thank you for your order!");

await expect(page.locator(".complete-header"))
    .toContainText("Thank you for your order!");

generarPDF(carpeta);

});