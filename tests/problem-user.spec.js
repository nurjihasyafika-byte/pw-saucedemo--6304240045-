import { test, expect } from './fixtures.js';

const users = ['standard_user', 'problem_user'];

test.describe('Pengujian lintas akun: standard_user vs problem_user', () => {
  for (const user of users) {
    test(`alur urutkan harga dan checkout sampai Overview untuk ${user}`, async ({
      page, loginPage, inventoryPage, cartPage, checkoutPage,
    }) => {
      // Bug diketahui pada problem_user:
      // 1. Fitur sorting harga (lohi) tidak mengubah urutan produk.
      // 2. Input pada field Last Name menimpa field First Name sehingga memicu error "Error: Last Name is required".
      if (user === 'problem_user') {
        test.fail();
      }

      await loginPage.goto();
      await loginPage.login(user, 'secret_sauce');

      // 1. Urutkan harga dari termurah (lohi)
      await inventoryPage.sortBy('lohi');
      const teks = await inventoryPage.itemPrices.allTextContents();
      const harga = teks.map((t) => parseFloat(t.replace('$', '')));
      const urut = [...harga].sort((a, b) => a - b);
      expect(harga).toEqual(urut);

      // 2. Tambah produk & isi form checkout sampai halaman Overview
      await inventoryPage.addToCart('Sauce Labs Backpack');
      await inventoryPage.openCart();
      await cartPage.proceedToCheckout();
      await checkoutPage.fillInfo('Budi', 'Santoso', '28711');

      await expect(page).toHaveURL(/checkout-step-two\.html/);
    });
  }
});
