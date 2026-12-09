# QA canvas – Pact Coffee (v1)

Jednostranový prehľad toho, čo testujeme a prečo. Podrobnosti sú v
[test-strategy.md](../test-strategy.md); tento dokument slúži na rýchle zorientovanie
a ako úvod na obhajobe.

> Poznámka: šablóna vychádza z canvasu robeného na cvičeniach. Ak sa od nej v niečom
> líši, zarovnať podľa zadania cvičenia.

## Produkt

Pact Coffee – britský e-shop s praženou kávou a vybavením. Ťažiskom obchodného modelu
nie je jednorazový nákup, ale **predplatné kávy** (Subscribe & Save) s opakovanými
dodávkami, ktoré si zákazník spravuje online.

## Používatelia

| Kto | Čo od webu potrebuje |
|---|---|
| Nový návštevník z reklamy alebo vyhľadávača | rýchlo pochopiť ponuku a nájsť kávu, ktorá mu sadne |
| Zákazník, ktorý si zakladá predplatné | prejsť sprievodcom bez zaseknutia a vidieť správnu cenu vrátane zľavy |
| Darca v sezóne | nájsť vianočný sortiment a darčekové predplatné |
| Existujúci predplatiteľ | dostať sa k správe svojho plánu |

## Čo je pre kvalitu najdôležitejšie

1. **Funkčnosť nákupnej cesty** – zákazník sa musí dostať od vstupu na web k produktu
   a do sprievodcu predplatným.
2. **Správnosť ceny a zľavy** – zľava inzerovaná v odkaze sa musí uplatniť.
3. **Súlad s GDPR** – voľba v cookie lište musí byť rešpektovaná.
4. **Dostupnosť obsahu** – odkazy v menu a pätičke nesmú končiť chybou.

## Rozsah

**Testujeme:** cookie lištu, hlavné menu a kategórie, pätičku, vstup do sprievodcu
predplatným, zľavový kód v URL, chybové stavy (404, presmerovanie na HTTPS).

**Netestujeme:** pokladňu a platbu, registráciu a prihlásenie, odosielanie formulárov,
newsletter, výkonnosť, bezpečnosť, subdoménu Wholesale. Dôvod je vždy ten istý –
**je to cudzí produkčný e-shop**, nie testovacie prostredie, a nechceme vytvárať
reálne objednávky, tikety ani záťaž.

## Hlavné riziká

| | Riziko | Úroveň |
|---|---|---|
| 1 | Sprievodca predplatným sa nespustí alebo zasekne | kritické |
| 2 | Nefunkčná položka hlavného menu | vysoké |
| 3 | Cookie lišta nerešpektuje voľbu používateľa (GDPR) | vysoké |

Úplná matica ôsmich produktových a piatich projektových rizík je v
[test-strategy.md](../test-strategy.md#3-analýza-rizík).

## Ako testujeme

| Prístup | Nástroj | Čo pokrýva |
|---|---|---|
| UI / E2E, automatizovane | Katalon Recorder | navigácia cez menu, cookie lišta, vstup do sprievodcu, filtre a výpis produktov |
| HTTP odpovede, automatizovane | Playwright | dostupnosť URL, presmerovania, 404, titulky stránok |
| Manuálne a exploratívne | Chrome + DevTools | cookies, kroky sprievodcu, zľavové kódy, neznáme chyby |

API vrstvu nerobíme – web nemá verejné zdokumentované API a testovanie interných
endpointov cudzieho systému by bolo bez povolenia.

## Ako meriame, že sme hotoví

- všetkých 41 testovacích prípadov má zaznamenaný stav, alebo zdôvodnené NOT RUN,
- automatizované testy dávajú opakovane rovnaký výsledok,
- každé zlyhanie má dôkaz v [evidence/](../../evidence/),
- je vydané QA stanovisko v [test-report.md](../test-report.md).
