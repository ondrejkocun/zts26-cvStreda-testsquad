# Záverečná testovacia správa – Pact Coffee

- **Testovaný systém:** `https://www.pactcoffee.com/`
- **Obdobie testovania:** 8. 12. 2026 – _(prebieha)_
- **Prostredie:** Windows 11, Node.js v26.14.0, Playwright; UI testy Google Chrome + Katalon Recorder
- **Autor správy:** _(doplniť)_

> **Priebežný stav.** Vykonaná je zatiaľ **HTTP vrstva automatizácie**.
> UI testy `PC-NAV-*` a manuálne testy sú `NOT RUN` – ich výsledky sa doplnia
> po vykonaní. Čísla v tejto správe zodpovedajú skutočným behom, nie plánu.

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
| UI / E2E | Katalon Recorder | 7 (TC-02, 09–13, 15) | 7 | – | – | 7 |
| HTTP | Playwright | 6 (TC-14, 16, 17, 19, 28, 33) | 52 | 51 | 1 | 0 |

**Beh HTTP vrstvy 8. 12. 2026:** 52 kontrol, 51 PASS, 1 FAIL, trvanie 9–14 s.
Sada bola spustená trikrát s **identickým výsledkom**, zlyhanie sa reprodukovalo
aj pri automatickom opakovaní (celkovo 6× rovnaký výsledok) – testy sú stabilné.
Dôkazy: [beh 1](../evidence/automation-runs/2026-12-08_playwright-http-run.md), [beh 2 vrátane TC-33](../evidence/automation-runs/2026-12-08_playwright-http-run-2.md)

### 1.3 Pokrytie rizík

| Riziko | Testy | Stav pokrytia |
|---|---|---|
| R1 Sprievodca predplatným | TC-15, TC-20, TC-21, TC-22, TC-30, TC-31, TC-33 | len TC-33 (dostupnosť a titulok vstupnej stránky sprievodcu) |
| R2 Hlavné menu | TC-09 – TC-14, TC-18, TC-32, TC-33 | čiastočne vykonané (TC-14, TC-33) |
| R3 Cookie lišta | TC-01 – TC-08 | navrhnuté, nevykonané |
| R4 Zľavový kód | TC-23 – TC-27 | navrhnuté, nevykonané |
| R5 Odkazy v pätičke | TC-16, TC-17 | vykonané, bez nálezu |
| R6 Sezónne stránky | TC-12 | navrhnuté, nevykonané |
| R8 Chybové stavy | TC-19, TC-28, TC-29 | TC-19, TC-28 vykonané, bez nálezu |

## 2 Nájdené problémy

| ID | Popis | Testovací prípad | Závažnosť | Priorita | Dôkaz |
|---|---|---|---|---|---|
| BUG-01 | Adresa `/faq` (menu ABOUT US → FAQs) vracia HTTP 403 namiesto 200 | TC-14 | _predbežne stredná_ | P2 | [log behu](../evidence/automation-runs/2026-12-08_playwright-http-run.md) |

## 3 Analýza zlyhania BUG-01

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

## 4 Čo nebolo testované a prečo

Podľa [test-strategy.md, kapitola 2.2](test-strategy.md#22-mimo-rozsahu-out-of-scope-a-prečo):
pokladňa a platba, registrácia a prihlásenie, odoslanie formulárov, newsletter,
výkonnostné a bezpečnostné testovanie, subdoména Wholesale. Dôvodom je, že ide
o **produkčný systém tretej strany** – testy by vytvorili reálne objednávky, reálne
požiadavky na podporu alebo neprimeranú záťaž.

Okrem toho nie sú zatiaľ vykonané UI testy a manuálne testy (20 + 7 prípadov);
bez nich nie je pokryté najvyššie riziko R1 (sprievodca predplatným).

## 5 QA stanovisko

**Predbežné stanovisko: GO WITH RISK** _(finálne stanovisko po dokončení behov)_

**Zdôvodnenie.** Vykonaná časť testovania ukázala, že infraštruktúra webu je v poriadku:
všetkých 22 odkazov v pätičke, 19 z 20 adries z menu, presmerovanie na HTTPS aj
spracovanie neexistujúcej adresy fungujú podľa očakávania. Jediné zlyhanie (BUG-01)
sa týka jednej informačnej stránky a jeho skutočný dopad zatiaľ nepoznáme.

**Najdôležitejšie zostávajúce riziko: R1 – sprievodca predplatným.** Je to hlavný
konverzný tok webu a zatiaľ naň **nemáme ani jeden vykonaný test**. Kým neprebehnú
TC-15 a TC-20 – TC-22, nevieme povedať nič o stave najrizikovejšej časti systému.
Preto stanovisko nemôže byť čisté GO.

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
