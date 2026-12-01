import { test, expect } from './fixtures.js';

const skenarioLogin = [
  { nama: 'berhasil dengan standard_user', user: 'standard_user', pass: 'secret_sauce', valid: true },
  { nama: 'gagal karena locked_out_user',  user: 'locked_out_user', pass: 'secret_sauce', valid: false, pesan: 'locked out' },
  { nama: 'gagal karena password salah',   user: 'standard_user', pass: 'ngasal',       valid: false, pesan: 'do not match' },
  { nama: 'gagal karena username kosong',  user: '',              pass: 'secret_sauce', valid: false, pesan: 'Username is required' },
  { nama: 'gagal karena password kosong',  user: 'standard_user', pass: '',             valid: false, pesan: 'Password is required' },
];

test.describe('Login', () => {
  for (const s of skenarioLogin) {
    test(s.nama, async ({ page, loginPage }) => {
      await loginPage.goto();
      await loginPage.login(s.user, s.pass);

      if (s.valid) {
        await expect(page).toHaveURL(/inventory\.html/);
      } else {
        await expect(loginPage.errorMessage).toContainText(s.pesan);
      }
    });
  }
});
