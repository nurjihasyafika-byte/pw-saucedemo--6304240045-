# Otomasi Pengujian E2E Swag Labs (Playwright + GitHub Actions)

![Playwright Tests](https://github.com)

Repository ini berisi implementasi pengujian End-to-End (E2E) otomatis pada aplikasi demo [Swag Labs](https://saucedemo.com) menggunakan framework **Playwright** dengan pola **Page Object Model (POM)**, custom fixtures, data-driven testing, serta integrasi CI/CD lintas browser melalui **GitHub Actions**.

## Struktur Folder
- `.github/workflows/playwright.yml` — Konfigurasi pipeline CI/CD matrix lintas browser (Chromium, Firefox, WebKit).
- `pages/` — Kelas Page Object (`LoginPage.js`, `InventoryPage.js`, `CartPage.js`, `CheckoutPage.js`).
- `tests/` — Kumpulan test suite (`01-login-pertama.spec.js`, `fixtures.js`, `login.spec.js`, `checkout.spec.js`, `problem-user.spec.js`).
- `playwright.config.js` — Konfigurasi global Playwright (baseURL, testIdAttribute, proyek browser, reporter).

## Cara Menjalankan Test di Lokal
1. Pasang dependensi proyek:
   ```bash
   npm install
   ```
2. Pasang browser Playwright:
   ```bash
   npx playwright install
   ```
3. Jalankan seluruh test suite:
   ```bash
   npx playwright test
   ```
4. Buka laporan pengujian HTML:
   ```bash
   npx playwright show-report
   ```
