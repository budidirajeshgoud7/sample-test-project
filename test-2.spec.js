import { test , expect } from '@playwright/test';
import { ShoppingPOM } from './shoppingPOM';

test('sample test', async ({ page }) => {
  const shopping= new ShoppingPOM(page);

 await shopping.loadMenBeardProducts();

const products = await page.$$("div.grid-item.no-tap-highlight");
console.log(`🧴 Found ${products.length} products:`);

for (let i = 0; i < products.length; i++) {
  const productName = await products[i].innerText();
  console.log(`🔹 Product ${i + 1}: ${productName}`);
}


});