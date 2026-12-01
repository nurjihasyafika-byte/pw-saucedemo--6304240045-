import { test, expect } from './fixtures.js';

test.describe('Belanja & checkout', () => {
  test('tambah 2 produk ke keranjang', async ({ loggedIn, inventoryPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('2');
  });

  test('hapus produk dari keranjang memperbarui dan menyembunyikan badge', async ({ loggedIn, inventoryPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.removeFromCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.removeFromCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  test('checkout end-to-end sampai selesai', async ({
    page, loggedIn, inventoryPage, cartPage, checkoutPage,
  }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await expect(cartPage.cartItems).toHaveCount(1);

    await cartPage.proceedToCheckout();
    await checkoutPage.fillInfo('Budi', 'Santoso', '28711');
    await checkoutPage.finish();

    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('checkout gagal jika kode pos kosong', async ({
    loggedIn, inventoryPage, cartPage, checkoutPage,
  }) => {
    await inventoryPage.addToCart('Sauce Labs Onesie');
    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.fillInfo('Budi', 'Santoso', '');
    await expect(checkoutPage.errorMessage).toContainText('Postal Code is required');
  });

  test('urutkan harga dari termurah', async ({ loggedIn, inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    const teks = await inventoryPage.itemPrices.allTextContents();
    const harga = teks.map((t) => parseFloat(t.replace('$', '')));
    const urut = [...harga].sort((a, b) => a - b);
    expect(harga).toEqual(urut);
  });

  test('urutkan nama produk Z ke A', async ({ loggedIn, inventoryPage }) => {
    await inventoryPage.sortBy('za');
    const nama = await inventoryPage.itemNames.allTextContents();
    const urutZA = [...nama].sort().reverse();
    expect(nama).toEqual(urutZA);
  });

  test('urutkan harga tertinggi ke terendah', async ({ loggedIn, inventoryPage }) => {
    await inventoryPage.sortBy('hilo');
    const teks = await inventoryPage.itemPrices.allTextContents();
    const harga = teks.map((t) => parseFloat(t.replace('$', '')));
    const urutHiLo = [...harga].sort((a, b) => b - a);
    expect(harga).toEqual(urutHiLo);
  });
});
