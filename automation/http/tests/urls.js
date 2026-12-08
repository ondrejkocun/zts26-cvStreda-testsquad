// Zoznamy URL pouzite vo viacerych testoch.
// Zdroj: polozky hlavneho menu a paticky na https://www.pactcoffee.com/ (stav 8. 12. 2026).

// TC-14 - polozky rozbalovacich menu
const NAV_URLS = [
  '/coffees',
  '/coffees/all',
  '/coffees/best-sellers',
  '/coffees/espresso',
  '/coffees/filter',
  '/christmas/coffees',
  '/christmas/all',
  '/christmas/brewing-gifts',
  '/gifts/coffees/step-1',
  '/coffee-equipment',
  '/brewing-equipment',
  '/coffee-machines',
  '/coffee-grinders',
  '/coffee-filters',
  '/why-pact-coffee',
  '/brew-guides',
  '/faq',
  '/contact',
  '/blog',
  '/coffee-plans/signup',
];

// TC-16 - odkazy v paticke (len vlastna domena; externe odkazy netestujeme)
const FOOTER_URLS = [
  '/coffee-plans/signup',
  '/coffees',
  '/coffee-equipment',
  '/gifts',
  '/studentsandkeyworkers',
  '/offers/refer-a-friend',
  '/our-story',
  '/our-mission',
  '/our-impact',
  '/sourcing-policy',
  '/code-of-conduct',
  '/contact',
  '/how-it-works',
  '/brew-guides',
  '/farms',
  '/careers',
  '/press',
  '/affiliates',
  '/terms',
  '/terms-of-supply',
  '/privacy',
  '/cookies',
];

// TC-33 - ocakavane titulky klucovych stranok.
// Hodnoty su odpisane zo skutocnych odpovedi servera (8. 12. 2026), nie odhadnute.
const PAGE_TITLES = [
  { path: '/',                    title: "The UK's Best Coffee Delivery & Subscription Service | Pact Coffee" },
  { path: '/coffees',             title: 'Browse Coffees | Pact Coffee' },
  { path: '/coffees/espresso',    title: 'Espresso Coffees | Pact Coffee' },
  { path: '/coffee-equipment',    title: 'Coffee Equipment | Pact Coffee' },
  { path: '/coffee-grinders',     title: 'Coffee Grinders | Pact Coffee' },
  { path: '/contact',             title: 'Contact Us | Pact Coffee | Pact Coffee' },
  { path: '/coffee-plans/signup', title: 'Create your coffee plan | Pact Coffee' },
];

module.exports = { NAV_URLS, FOOTER_URLS, PAGE_TITLES };
