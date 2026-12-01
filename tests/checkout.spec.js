import { test, expect } from './fixtures.js';

test.describe('Belanja & checkout', () => {
  test('tambah 2 produk memperbarui badge keranjang', async ({ loggedIn, inventoryPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('2');
  });

  test('sortir harga terendah ke tertinggi', async ({ loggedIn, inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    const teksHarga = await inventoryPage.itemPrices.allTextContents();
    const angkaHarga = teksHarga.map((t) => parseFloat(t.replace('$', '')));
    const terurut = [...angkaHarga].sort((a, b) => a - b);
    expect(angkaHarga).toEqual(terurut);
  });

  test('checkout end-to-end berhasil', async ({ page, loggedIn, inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await expect(cartPage.cartItems).toHaveCount(1);

    await cartPage.proceedToCheckout();
    await checkoutPage.fillInfo('Budi', 'Santoso', '28711');
    await checkoutPage.finish();

    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('checkout gagal jika kode pos kosong', async ({ loggedIn, inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.fillInfo('Budi', 'Santoso', '');

    await expect(checkoutPage.errorMessage).toContainText('Postal Code is required');
  });
});
