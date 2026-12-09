# Záverečná testovacia správa – Pact Coffee

- **Testovaný systém:** `https://www.pactcoffee.com/`
- **Obdobie testovania:** 5. 12. 2026 – _(prebieha)_
- **Prostredie:** Windows 11, Node.js v26.14.0, Playwright; UI testy Google Chrome + Katalon Recorder
- **Autor správy:** _(doplniť)_

> **Priebežný stav.** Vykonané sú obe automatizované vrstvy (UI aj HTTP).
> Manuálne testy sú zatiaľ `NOT RUN` – ich výsledky sa doplnia po vykonaní.
> Čísla v tejto správe zodpovedajú skutočným behom, nie plánu.

## 1 Prehľad vykonania

### 1.1 Manuálne testy

| Stav | Počet |
|---|---|
| PASS | 0 |
| FAIL | 0 |
| BLOCKED | 0 |
| NOT RUN | 20 |
| **Spolu** | **20** |

### 1.2 Automatizované testy

| Vrstva | Nástroj | Testovacie prípady | Kontroly | PASS | FAIL | NOT RUN |
|---|---|---|---|---|---|---|
| UI / E2E | Katalon Recorder `PC-NAV` | 7 (TC-02, 09–13, 15) | 7 | 7 | 0 | 0 |
| UI / E2E | Katalon Recorder `PC-FILTER` | 8 (TC-34 – TC-41) | 8 | 7 | 1 | 0 |
| HTTP | Playwright | 6 (TC-14, 16, 17, 19, 28, 33) | 52 | 51 | 1 | 0 |

**Behy.** UI sada `PC-NAV` prebehla 5. 12. 2026 (7 PASS), sada `PC-FILTER`
5. a 8. 12. 2026 (7 PASS, 1 FAIL); obe spúšťal Adam Beňačka v Katalon Recorderi,
záznamy sú v hárkoch zošita [test-cases.xlsm](test-cases.xlsm).

**Beh HTTP vrstvy 8. 12. 2026:** 52 kontrol, 51 PASS, 1 FAIL, trvanie 9–14 s.
Sada bola spustená trikrát s **identickým výsledkom**, zlyhanie sa reprodukovalo
aj pri automatickom opakovaní (celkovo 6× rovnaký výsledok) – testy sú stabilné.
Dôkazy: [beh 1](../evidence/automation-runs/2026-12-08_playwright-http-run.md), [beh 2 vrátane TC-33](../evidence/automation-runs/2026-12-08_playwright-http-run-2.md)

### 1.3 Pokrytie rizík

| Riziko | Testy | Stav pokrytia |
|---|---|---|
| R1 Sprievodca predplatným | TC-15, TC-20, TC-21, TC-22, TC-30, TC-31, TC-33 | TC-15 a TC-33 vykonané (vstup do sprievodcu); samotné kroky sprievodcu nie |
| R2 Hlavné menu | TC-09 – TC-14, TC-18, TC-32, TC-33, TC-39 | vykonané okrem TC-18 a TC-32 |
| R3 Cookie lišta | TC-01 – TC-08 | navrhnuté, nevykonané |
| R4 Zľavový kód | TC-23 – TC-27 | navrhnuté, nevykonané |
| R5 Odkazy v pätičke | TC-16, TC-17 | vykonané, bez nálezu |
| R6 Sezónne stránky | TC-12 | navrhnuté, nevykonané |
| R7 Výpis a filtrovanie produktov | TC-34 – TC-41 | vykonané, 1 zlyhanie (TC-40) |
| R8 Chybové stavy | TC-19, TC-28, TC-29 | TC-19, TC-28 vykonané, bez nálezu |

## 2 Nájdené problémy

| ID | Popis | Testovací prípad | Závažnosť | Priorita | Dôkaz |
|---|---|---|---|---|---|
| BUG-01 | Adresa `/faq` (menu ABOUT US → FAQs) vracia HTTP 403 namiesto 200 | TC-14 | _predbežne stredná_ | P2 | [log behu](../evidence/automation-runs/2026-12-08_playwright-http-run.md) |
| BUG-02 | Počet produktov v kategórii Decaf sa nezhoduje s počtom decaf káv vo výpise všetkých káv | TC-40 | _neurčená_ | P2 | hárok `PC-FIL-2-7` v [test-cases.xlsm](test-cases.xlsm) |

## 3 Analýza zlyhaní

### 3.1 BUG-01 – /faq vracia HTTP 403

**Čo sa stalo.** Pri kontrole dostupnosti všetkých 20 adries z hlavného menu vrátilo
19 adries HTTP 200 a adresa `https://www.pactcoffee.com/faq` vrátila **HTTP 403
(Forbidden)**. Všetky ostatné adresy z toho istého menu vrátane `/contact`,
`/brew-guides` a `/why-pact-coffee` sú dostupné.

**Reprodukovateľnosť.** Zlyhanie sa zopakovalo pri oboch behoch testovacej sady
a pri oboch pokusoch v rámci behu (4 z 4). Nejde o náhodné zlyhanie.

**Možné príčiny.** Sú dve a rozlíšiť ich vie až manuálne overenie:

1. **Reálna chyba dostupnosti** – stránka FAQ je nesprávne nakonfigurovaná a zákazník
   sa na ňu z menu nedostane. Dopad: zákazník nenájde odpovede na bežné otázky
   a obráti sa na podporu, prípadne nákup nedokončí. Závažnosť **vysoká**.
2. **Ochrana proti automatizovaným nástrojom** – web vracia 403 len klientom bez
   bežnej hlavičky prehliadača. V takom prípade pre zákazníka chyba neexistuje,
   ale pre nás ide o **obmedzenie testovateľnosti**: na túto časť webu nemôžeme
   spoľahlivo použiť HTTP vrstvu. Závažnosť **nízka**, ale ovplyvňuje stratégiu.

**Prečo sme to neoverili zmenou hlavičky.** Nastaviť nástroju hlavičku predstierajúcu
bežný prehliadač by znamenalo **obchádzať ochranu cudzieho produkčného systému**.
To je mimo mandátu, ktorý na tento web máme (pozri
[test-strategy.md, kap. 2.3](test-strategy.md#23-etické-obmedzenia-a-pravidlá-práce-so-systémom)).
Namiesto toho sme pridali manuálny test **TC-32**, ktorý overí stránku priamo
v prehliadači – tak, ako ju vidí zákazník.

**Ďalší krok.** Vykonať [TC-32](test-cases.md#tc-32--stránka-faq-je-dostupná-v-bežnom-prehliadači)
a podľa výsledku upraviť závažnosť BUG-01.

### 3.2 BUG-02 – nezhoda počtu decaf produktov

**Čo sa stalo.** Test `PC-FIL-2-7` (TC-40) spočíta na stránke `/coffees/all`, koľko
káv je označených ako decaf, potom otvorí kategóriu Decaf a porovná: všetky produkty
v kategórii musia byť decaf a musí ich byť rovnako veľa ako vo výpise všetkých káv.
Záverečné `assertEval` zlyhalo.

**Čo už je vylúčené.** Titulok stránky `/coffees/decaf` je „Decaf Coffee | Pact Coffee",
teda presne ten, ktorý test očakáva (overené 9. 12. 2026). Krok `assertTitle` nie je
príčinou; zlyhalo až porovnanie počtov.

**Čo treba zistiť.** Test porovnáva dve čísla a nevieme, ktoré z nich nesedí.
Možnosti, ktoré treba rozlíšiť ručne:

1. **Kategória obsahuje aj kávu bez označenia decaf** – to by bola skutočná chyba
   filtrovania s priamym dopadom na zákazníka, ktorý hľadá bezkofeínovú kávu.
2. **Čísla sa líšia kvôli donačítavaniu (lazy loading)** – výpis `/coffees/all` môže
   zobrazovať len časť produktov, kým sa neposkroluje. Potom by nešlo o chybu webu,
   ale o chybu testu a bolo by ho treba doplniť o skrolovanie alebo čakanie.
3. **Rozdielne označovanie produktov** v dlaždici kategórie a vo výpise.

**Ďalší krok.** Adam otvorí obe stránky, spočíta produkty ručne a zapíše obe čísla.
Až potom sa dá určiť závažnosť a rozhodnúť, či ide o chybu systému alebo testu.
Dovtedy je závažnosť **neurčená** – a tak je to aj zapísané.

## 4 Čo nebolo testované a prečo

Podľa [test-strategy.md, kapitola 2.2](test-strategy.md#22-mimo-rozsahu-out-of-scope-a-prečo):
pokladňa a platba, registrácia a prihlásenie, odoslanie formulárov, newsletter,
výkonnostné a bezpečnostné testovanie, subdoména Wholesale. Dôvodom je, že ide
o **produkčný systém tretej strany** – testy by vytvorili reálne objednávky, reálne
požiadavky na podporu alebo neprimeranú záťaž.

Okrem toho nie je vykonaných 20 manuálnych testovacích prípadov. Bez nich nie je
pokryté riziko R3 (cookie lišta a GDPR), R4 (zľavový kód) ani samotné kroky
sprievodcu predplatným v rámci rizika R1 – vstup do sprievodcu je overený (TC-15,
TC-33), ale to, či sa dá sprievodcom prejsť, zatiaľ nie.

## 5 QA stanovisko

**Predbežné stanovisko: GO WITH RISK** _(finálne stanovisko po dokončení manuálnych testov)_

**Zdôvodnenie.** Obe automatizované vrstvy sú vykonané: 21 testovacích prípadov,
19 PASS a 2 FAIL. Nosné časti webu fungujú – navigácia cez menu, dlaždice kategórií,
otvorenie detailu produktu, filtrovanie podľa typu, pôvodu aj kombinácie dvoch
filtrov, všetkých 22 odkazov v pätičke, presmerovanie na HTTPS a spracovanie
neexistujúcej adresy. To je solídny základ.

Proti čistému GO stoja tri veci:

1. **BUG-01** – `/faq` vracia 403 a nevieme, či to vidí aj zákazník (čaká sa na TC-32).
2. **BUG-02** – počty decaf produktov si neodpovedajú a nevieme, či ide o chybu webu
   alebo testu (čaká sa na ručné prepočítanie).
3. **20 manuálnych testov je nevykonaných**, vrátane celej oblasti cookies a GDPR.

**Najdôležitejšie zostávajúce riziko: R3 – cookie lišta a súhlas s cookies.**
Je to jediná oblasť, kde zlyhanie znamená právny problém, a nemáme na ňu zatiaľ
ani jeden vykonaný test. Druhé v poradí je dokončenie sprievodcu predplatným (R1):
vieme, že sa otvorí, ale nie, že sa ním dá prejsť.

## 6 Návrhy na zlepšenie

### 6.1 Testovateľnosť

- Doplniť stabilné `data-testid` atribúty na položky menu, kroky sprievodcu a tlačidlá
  cookie lišty – súčasné XPath lokátory typu `div/div/div[2]/...` sa rozpadnú pri
  každej zmene rozloženia stránky.
- Zjednotiť veľkosť písmen v URL: pätička odkazuje na `/Blog`, menu na `/blog`.
  Presmerovanie síce funguje, ale ide o zbytočný presmerovací krok.
- Opraviť relatívny odkaz „FIND YOUR COFFEE" (`quiz/flavour/get-started` bez úvodnej
  lomky) – relatívna adresa v globálnom menu je krehká a správa sa rôzne podľa toho,
  z ktorej stránky sa menu otvorí.
- Sprístupniť testovacie prostredie alebo sandbox, aby sa dala overiť aj pokladňa
  bez reálnej objednávky.
- Odstrániť zdvojený názov značky v titulkoch: `/contact` má
  „Contact Us | Pact Coffee | Pact Coffee" a `/blog` „… | Pact | Pact Coffee".
  Nejde o funkčnú chybu, ale zhoršuje to vyhľadávanie a vyzerá to neudržiavane.

### 6.2 Kvalita a používateľský zážitok

- _(doplniť po vykonaní manuálnych testov)_
