// Konfiguracia HTTP vrstvy testov pre pactcoffee.com
// Testujeme cudzi produkcny web, preto: 1 worker, ziadne paralelne behy, rozumny timeout.
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,
  workers: 1,
  retries: 1,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'https://www.pactcoffee.com',
    extraHTTPHeaders: {
      'Accept-Language': 'en-GB,en;q=0.9',
    },
  },
});
