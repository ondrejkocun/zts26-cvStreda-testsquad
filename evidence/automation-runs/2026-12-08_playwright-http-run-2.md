# Beh HTTP testov (Playwright) - 2026-12-08 21:39

Node v26.14.0 | OS Windows 11 | Prikaz: npx playwright test --reporter=list

```text

Running 52 tests using 1 worker

node.exe : (node:29484) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
At line:1 char:1
+ & "C:\Program Files\nodejs/node.exe" "C:\Program Files\nodejs/node_mo ...
+ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : NotSpecified: ((node:29484) Wa... env being set.:String) [], RemoteException
    + FullyQualifiedErrorId : NativeCommandError
 
(Use `node --trace-warnings ...` to show where the warning was created)
  ok  1 tests\http.spec.js:21:5 › TC-14 - polozky hlavneho menu su dostupne › TC-14 /coffees vracia HTTP 200 (299ms)
  ok  2 tests\http.spec.js:21:5 › TC-14 - polozky hlavneho menu su dostupne › TC-14 /coffees/all vracia HTTP 200 (107ms)
  ok  3 tests\http.spec.js:21:5 › TC-14 - polozky hlavneho menu su dostupne › TC-14 /coffees/best-sellers vracia HTTP 200 (103ms)
  ok  4 tests\http.spec.js:21:5 › TC-14 - polozky hlavneho menu su dostupne › TC-14 /coffees/espresso vracia HTTP 200 (112ms)
  ok  5 tests\http.spec.js:21:5 › TC-14 - polozky hlavneho menu su dostupne › TC-14 /coffees/filter vracia HTTP 200 (223ms)
  ok  6 tests\http.spec.js:21:5 › TC-14 - polozky hlavneho menu su dostupne › TC-14 /christmas/coffees vracia HTTP 200 (82ms)
  ok  7 tests\http.spec.js:21:5 › TC-14 - polozky hlavneho menu su dostupne › TC-14 /christmas/all vracia HTTP 200 (110ms)
  ok  8 tests\http.spec.js:21:5 › TC-14 - polozky hlavneho menu su dostupne › TC-14 /christmas/brewing-gifts vracia HTTP 200 (80ms)
  ok  9 tests\http.spec.js:21:5 › TC-14 - polozky hlavneho menu su dostupne › TC-14 /gifts/coffees/step-1 vracia HTTP 200 (307ms)
  ok 10 tests\http.spec.js:21:5 › TC-14 - polozky hlavneho menu su dostupne › TC-14 /coffee-equipment vracia HTTP 200 (84ms)
  ok 11 tests\http.spec.js:21:5 › TC-14 - polozky hlavneho menu su dostupne › TC-14 /brewing-equipment vracia HTTP 200 (227ms)
  ok 12 tests\http.spec.js:21:5 › TC-14 - polozky hlavneho menu su dostupne › TC-14 /coffee-machines vracia HTTP 200 (86ms)
  ok 13 tests\http.spec.js:21:5 › TC-14 - polozky hlavneho menu su dostupne › TC-14 /coffee-grinders vracia HTTP 200 (223ms)
  ok 14 tests\http.spec.js:21:5 › TC-14 - polozky hlavneho menu su dostupne › TC-14 /coffee-filters vracia HTTP 200 (292ms)
  ok 15 tests\http.spec.js:21:5 › TC-14 - polozky hlavneho menu su dostupne › TC-14 /why-pact-coffee vracia HTTP 200 (103ms)
  ok 16 tests\http.spec.js:21:5 › TC-14 - polozky hlavneho menu su dostupne › TC-14 /brew-guides vracia HTTP 200 (366ms)
  x  17 tests\http.spec.js:21:5 › TC-14 - polozky hlavneho menu su dostupne › TC-14 /faq vracia HTTP 200 (149ms)
(node:30604) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
  x  18 tests\http.spec.js:21:5 › TC-14 - polozky hlavneho menu su dostupne › TC-14 /faq vracia HTTP 200 (retry #1) (170ms)
(node:6124) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
  ok 19 tests\http.spec.js:21:5 › TC-14 - polozky hlavneho menu su dostupne › TC-14 /contact vracia HTTP 200 (108ms)
  ok 20 tests\http.spec.js:21:5 › TC-14 - polozky hlavneho menu su dostupne › TC-14 /blog vracia HTTP 200 (418ms)
  ok 21 tests\http.spec.js:21:5 › TC-14 - polozky hlavneho menu su dostupne › TC-14 /coffee-plans/signup vracia HTTP 200 (83ms)
  ok 22 tests\http.spec.js:29:5 › TC-16 - odkazy v paticke su dostupne › TC-16 /coffee-plans/signup vracia HTTP 200 (85ms)
  ok 23 tests\http.spec.js:29:5 › TC-16 - odkazy v paticke su dostupne › TC-16 /coffees vracia HTTP 200 (111ms)
  ok 24 tests\http.spec.js:29:5 › TC-16 - odkazy v paticke su dostupne › TC-16 /coffee-equipment vracia HTTP 200 (86ms)
  ok 25 tests\http.spec.js:29:5 › TC-16 - odkazy v paticke su dostupne › TC-16 /gifts vracia HTTP 200 (321ms)
  ok 26 tests\http.spec.js:29:5 › TC-16 - odkazy v paticke su dostupne › TC-16 /studentsandkeyworkers vracia HTTP 200 (322ms)
  ok 27 tests\http.spec.js:29:5 › TC-16 - odkazy v paticke su dostupne › TC-16 /offers/refer-a-friend vracia HTTP 200 (324ms)
  ok 28 tests\http.spec.js:29:5 › TC-16 - odkazy v paticke su dostupne › TC-16 /our-story vracia HTTP 200 (190ms)
  ok 29 tests\http.spec.js:29:5 › TC-16 - odkazy v paticke su dostupne › TC-16 /our-mission vracia HTTP 200 (298ms)
  ok 30 tests\http.spec.js:29:5 › TC-16 - odkazy v paticke su dostupne › TC-16 /our-impact vracia HTTP 200 (303ms)
  ok 31 tests\http.spec.js:29:5 › TC-16 - odkazy v paticke su dostupne › TC-16 /sourcing-policy vracia HTTP 200 (297ms)
  ok 32 tests\http.spec.js:29:5 › TC-16 - odkazy v paticke su dostupne › TC-16 /code-of-conduct vracia HTTP 200 (303ms)
  ok 33 tests\http.spec.js:29:5 › TC-16 - odkazy v paticke su dostupne › TC-16 /contact vracia HTTP 200 (225ms)
  ok 34 tests\http.spec.js:29:5 › TC-16 - odkazy v paticke su dostupne › TC-16 /how-it-works vracia HTTP 200 (324ms)
  ok 35 tests\http.spec.js:29:5 › TC-16 - odkazy v paticke su dostupne › TC-16 /brew-guides vracia HTTP 200 (279ms)
  ok 36 tests\http.spec.js:29:5 › TC-16 - odkazy v paticke su dostupne › TC-16 /farms vracia HTTP 200 (320ms)
  ok 37 tests\http.spec.js:29:5 › TC-16 - odkazy v paticke su dostupne › TC-16 /careers vracia HTTP 200 (491ms)
  ok 38 tests\http.spec.js:29:5 › TC-16 - odkazy v paticke su dostupne › TC-16 /press vracia HTTP 200 (518ms)
  ok 39 tests\http.spec.js:29:5 › TC-16 - odkazy v paticke su dostupne › TC-16 /affiliates vracia HTTP 200 (395ms)
  ok 40 tests\http.spec.js:29:5 › TC-16 - odkazy v paticke su dostupne › TC-16 /terms vracia HTTP 200 (324ms)
  ok 41 tests\http.spec.js:29:5 › TC-16 - odkazy v paticke su dostupne › TC-16 /terms-of-supply vracia HTTP 200 (317ms)
  ok 42 tests\http.spec.js:29:5 › TC-16 - odkazy v paticke su dostupne › TC-16 /privacy vracia HTTP 200 (116ms)
  ok 43 tests\http.spec.js:29:5 › TC-16 - odkazy v paticke su dostupne › TC-16 /cookies vracia HTTP 200 (321ms)
  ok 44 tests\http.spec.js:35:1 › TC-17 - odkaz /Blog z paticky vedie na blog (velkost pismen v URL) (425ms)
  ok 45 tests\http.spec.js:42:1 › TC-19 - http:// presmeruje na https:// (180ms)
  ok 46 tests\http.spec.js:48:1 › TC-28 - neexistujuca URL vracia HTTP 404 (228ms)
  ok 47 tests\http.spec.js:58:5 › TC-33 - titulky klucovych stranok › TC-33 / ma titulok "The UK's Best Coffee Delivery & Subscription Service | Pact Coffee" (119ms)
  ok 48 tests\http.spec.js:58:5 › TC-33 - titulky klucovych stranok › TC-33 /coffees ma titulok "Browse Coffees | Pact Coffee" (116ms)
  ok 49 tests\http.spec.js:58:5 › TC-33 - titulky klucovych stranok › TC-33 /coffees/espresso ma titulok "Espresso Coffees | Pact Coffee" (116ms)
  ok 50 tests\http.spec.js:58:5 › TC-33 - titulky klucovych stranok › TC-33 /coffee-equipment ma titulok "Coffee Equipment | Pact Coffee" (226ms)
  ok 51 tests\http.spec.js:58:5 › TC-33 - titulky klucovych stranok › TC-33 /coffee-grinders ma titulok "Coffee Grinders | Pact Coffee" (235ms)
  ok 52 tests\http.spec.js:58:5 › TC-33 - titulky klucovych stranok › TC-33 /contact ma titulok "Contact Us | Pact Coffee | Pact Coffee" (232ms)
  ok 53 tests\http.spec.js:58:5 › TC-33 - titulky klucovych stranok › TC-33 /coffee-plans/signup ma titulok "Create your coffee plan | Pact Coffee" (96ms)


  1) tests\http.spec.js:21:5 › TC-14 - polozky hlavneho menu su dostupne › TC-14 /faq vracia HTTP 200 

    Error: URL /faq nie je dostupna

    expect(received).toBe(expected) // Object.is equality

    Expected: 200
    Received: 403

      20 |   for (const path of NAV_URLS) {
      21 |     test(`TC-14 ${path} vracia HTTP 200`, async ({ request: ctx }) => {
    > 22 |       expect(await status(ctx, BASE + path), `URL ${path} nie je dostupna`).toBe(200);
         |                                                                             ^
      23 |     });
      24 |   }
      25 | });
        at C:\Users\Ondrej Kocun\Desktop\skola\ZTS\automation\http\tests\http.spec.js:22:77

    Error Context: test-results\http-TC-14---polozky-hlavn-409d0-e-TC-14-faq-vracia-HTTP-200\error-context.md

    Retry #1 ───────────────────────────────────────────────────────────────────────────────────────

    Error: URL /faq nie je dostupna

    expect(received).toBe(expected) // Object.is equality

    Expected: 200
    Received: 403

      20 |   for (const path of NAV_URLS) {
      21 |     test(`TC-14 ${path} vracia HTTP 200`, async ({ request: ctx }) => {
    > 22 |       expect(await status(ctx, BASE + path), `URL ${path} nie je dostupna`).toBe(200);
         |                                                                             ^
      23 |     });
      24 |   }
      25 | });
        at C:\Users\Ondrej Kocun\Desktop\skola\ZTS\automation\http\tests\http.spec.js:22:77

    Error Context: test-results\http-TC-14---polozky-hlavn-409d0-e-TC-14-faq-vracia-HTTP-200-retry1\error-context.md

  1 failed
    tests\http.spec.js:21:5 › TC-14 - polozky hlavneho menu su dostupne › TC-14 /faq vracia HTTP 200 
  51 passed (13.6s)

```
