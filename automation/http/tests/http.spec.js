// HTTP vrstva automatizovanych testov - pactcoffee.com
// Mapovanie na testovacie pripady: docs/test-cases.md (TC-14, TC-16, TC-17, TC-19, TC-28)
//
// Preco tato vrstva: web nema verejne zdokumentovane API, ktore by sa dalo legitimne
// testovat. HTTP odpovede verejnych stranok su stabilne, nezavisia od vzhladu stranky
// a odhalia nefunkcne odkazy, ktore UI test prehliadne.

const { test, expect, request } = require('@playwright/test');
const { NAV_URLS, FOOTER_URLS, PAGE_TITLES } = require('./urls');

const BASE = 'https://www.pactcoffee.com';

/** Vrati stavovy kod finalnej odpovede (po presmerovaniach). */
async function status(ctx, url) {
  const res = await ctx.get(url, { maxRedirects: 5 });
  return res.status();
}

test.describe('TC-14 - polozky hlavneho menu su dostupne', () => {
  for (const path of NAV_URLS) {
    test(`TC-14 ${path} vracia HTTP 200`, async ({ request: ctx }) => {
      expect(await status(ctx, BASE + path), `URL ${path} nie je dostupna`).toBe(200);
    });
  }
});

test.describe('TC-16 - odkazy v paticke su dostupne', () => {
  for (const path of FOOTER_URLS) {
    test(`TC-16 ${path} vracia HTTP 200`, async ({ request: ctx }) => {
      expect(await status(ctx, BASE + path), `Odkaz v paticke ${path} nie je dostupny`).toBe(200);
    });
  }
});

test('TC-17 - odkaz /Blog z paticky vedie na blog (velkost pismen v URL)', async ({ request: ctx }) => {
  // Paticka odkazuje na /Blog s velkym B, menu pouziva /blog.
  // Ocakavanie: server vrati 200 alebo presmeruje na /blog - zakaznik sa na blog dostane.
  const res = await ctx.get(`${BASE}/Blog`, { maxRedirects: 5 });
  expect(res.status(), 'Odkaz Blog v paticke konci chybou').toBe(200);
});

test('TC-19 - http:// presmeruje na https://', async ({ request: ctx }) => {
  const res = await ctx.get('http://www.pactcoffee.com/', { maxRedirects: 5 });
  expect(res.status()).toBe(200);
  expect(res.url(), 'Web nepresmeroval na HTTPS').toMatch(/^https:\/\//);
});

test('TC-28 - neexistujuca URL vracia HTTP 404', async ({ request: ctx }) => {
  const res = await ctx.get(`${BASE}/neexistujuca-stranka-zts`, { maxRedirects: 5 });
  expect(res.status(), 'Neexistujuca stranka nevracia 404').toBe(404);
});

// TC-33 - titulok stranky je sucastou HTML odpovede (nie je dorenderovany JS),
// takze sa da overit uz na HTTP vrstve. Pre /coffee-plans/signup je to zatial
// jedina automatizovana kontrola rizika R1 (sprievodca predplatnym).
test.describe('TC-33 - titulky klucovych stranok', () => {
  for (const { path, title } of PAGE_TITLES) {
    test(`TC-33 ${path} ma titulok "${title}"`, async ({ request: ctx }) => {
      const res = await ctx.get(BASE + path, { maxRedirects: 5 });
      expect(res.status()).toBe(200);
      const html = await res.text();
      const found = html.match(/<title[^>]*>([^<]*)<\/title>/i);
      expect(found, `Stranka ${path} nema element <title>`).not.toBeNull();
      expect(found[1].trim(), `Nespravny titulok na ${path}`).toBe(title);
    });
  }
});
