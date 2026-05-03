const { test, expect } = require('@playwright/test');
test('Validar acesso', async ({ page }) => {
  await page.goto('https://www.google.com');
  console.log('Título:', await page.title());
  await expect(page).toHaveTitle(/Google/);
});
