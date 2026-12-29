# Použitie umelej inteligencie

Tento súbor zaznamenáva, kde a ako bola pri semestrálnej práci použitá AI.
Za správnosť každého odovzdaného testu zodpovedá tím.

## Záznam 1 – Reštrukturalizácia repozitára a návrh dokumentácie

**Dátum:** 8. 12. 2026 · **Nástroj:** Claude (Claude Code)

### Úloha

Zistiť, čo v repozitári chýba oproti zadaniu semestrálnej práce, a navrhnúť
štruktúru a dokumentáciu pre testovanie `pactcoffee.com`.

### Poskytnutý kontext

Zadanie semestrálnej práce (PDF), obsah repozitára (výstupy cv01–cv04 na systéme
ParaBank), nahratý súbor `PC-NAV.krecorder` so 7 testami a tímová šablóna
`ZTS-Testy.xlsm`. **Žiadne heslá, tokeny ani osobné údaje.**

### Čo AI navrhla

- štruktúru repozitára podľa zadania (`docs/`, `automation/`, `evidence/`),
- presun výstupov ParaBank do `docs/archive/parabank/` aj s vysvetlením,
- texty `test-strategy.md` (rozsah, 8 produktových + 5 projektových rizík),
- `test-cases.md` – 32 testovacích prípadov s technikami, prioritami a orákulom,
- dokumenty techník návrhu v `docs/design/`,
- HTTP vrstvu automatizovaných testov v Playwrighte (`automation/http/`),
- kostru `test-report.md` a tento súbor.

### Čo tím prijal

Štruktúru repozitára, rozdelenie in/out of scope, maticu rizík a HTTP vrstvu ako
druhú testovaciu vrstvu namiesto umelo vytvoreného API testovania.

### Čo tím upravil alebo odmietol

- **Odmietnuté:** overiť zlyhanie `/faq` nastavením hlavičky, ktorá predstiera bežný
  prehliadač. Išlo by o obchádzanie ochrany cudzieho produkčného systému. Namiesto
  toho bol pridaný manuálny test **TC-32**, ktorý stránku overí priamo v prehliadači.
- _(ďalšie úpravy doplniť pri tímovej revízii – priority rizík, vyradenie alebo
  doplnenie testovacích prípadov)_

### Ako bol výsledok overený

- **HTTP vrstva bola reálne spustená** 8. 12. 2026: dva behy, 45 kontrol,
  44 PASS / 1 FAIL, v oboch behoch identický výsledok. Log je v
  [evidence/automation-runs/](evidence/automation-runs/).
- Zoznam URL v `automation/http/tests/urls.js` nie je odhad – každá adresa bola
  overená proti skutočnej odpovedi servera.
- **AI nie je testovacie orákulum.** Očakávané výsledky vychádzajú z toho, čo web
  deklaruje (texty cookie lišty, inzerovaná zľava 25 %, štruktúra menu a pätičky).
  Testy označené poznámkou „Pred vykonaním overiť“ v `test-cases.md` a `docs/design/equivalence-bva.md` sa
  **nesmú vykonať skôr**, než tím overí, že popisované polia a hodnoty na webe
  reálne existujú.
- Žiadny stav `PASS` / `FAIL` v dokumentácii nepochádza od AI – všetky zapísané
  stavy pochádzajú z reálnych behov, zvyšok je `NOT RUN`.

### Obmedzenia, ktoré si tím uvedomuje

- Zoznamy URL a očakávané texty vychádzajú z obsahu webu k 8. 12. 2026;
  pri zmene webu ich treba aktualizovať.
- Nahraté XPath lokátory v `PC-NAV.krecorder` sú krehké a budú si vyžadovať údržbu.

## Záznam 2 – Rozšírenie automatizácie a úprava nahratých testov

**Dátum:** 8. 12. 2026 · **Nástroj:** Claude (Claude Code)

### Úloha

Spraviť všetko, čo sa dá dokončiť bez prehliadača: rozšíriť automatizáciu, pripraviť
podklady na obhajobu a overiť reprodukovateľnosť.

### Čo AI navrhla a spravila

- **TC-33 – kontrola titulkov siedmich stránok** v HTTP vrstve. Vrátane
  `/coffee-plans/signup`, čím vznikla prvá automatizovaná kontrola rizika R1.
- **Vyčistenie `PC-NAV.krecorder`:** odstránených 5 krokov nahrávacieho šumu
  (`open chrome://newtab/`, `open https://www.google.com/`) a zmena štartovacej URL
  štyroch testov z vianočnej kampaňovej stránky `/christmas-a` na domovskú stránku.
- `docs/defense-notes.md` – scenár obhajoby a odpovede na pravdepodobné otázky.
- Vyplnený `docs/project/qa-canvas-v1.md`.

### Ako bol výsledok overený

- **Titulky neboli odhadnuté** – každý bol stiahnutý zo skutočnej odpovede servera
  a až potom zapísaný do testu. Sada potom reálne prebehla: 52 kontrol, 51 PASS,
  1 FAIL (`/faq`). Log je v `evidence/automation-runs/`.
- Overené, že texty sprievodcu sa renderujú JavaScriptom a v HTML nie sú – preto
  hlbšie kontroly sprievodcu zostávajú v UI a manuálnej vrstve. To je zistenie
  z merania, nie predpoklad.
- **Reprodukovateľnosť:** repozitár bol naklonovaný do čistého priečinka a postup
  z README prešiel od nuly (`npm install`, `npm test`) bez ďalších krokov.
- Repozitár bol preskenovaný na heslá, tokeny a osobné údaje – čistý.

### Čo zostáva na tíme

- **Zmeny v `PC-NAV.krecorder` nikto nespustil v Katalone** – AI nemá prehliadač.
  Prvý beh musí potvrdiť, že úpravy nič nerozbili.
- Tri kroky `open <URL>`, ktoré obchádzajú testované menu, zostali neopravené
  zámerne: ich prepis na kliknutie treba overiť priamo v nástroji.

## Záznam 3 – Zapracovanie sady PC-FILTER a reálnych výsledkov

**Dátum:** 9. 12. 2026 · **Nástroj:** Claude (Claude Code)

### Úloha

Adam pridal novú automatizovanú sadu `PC-FILTER` a aktualizovaný zošit s vykonanými
testami. Zapracovať to do stavu projektu.

### Čo AI spravila

- Z hárkov zošita vytiahla **skutočné stavy** všetkých 15 automatizovaných testov
  (7× `PC-NAV` PASS z 5. 12.; `PC-FILTER` 7× PASS a 1× FAIL z 8. 12.) a zapísala ich
  do `docs/test-cases.md` – stavy pochádzajú od tímu, nie od AI.
- Doplnila testovacie prípady TC-34 až TC-41 podľa toho, čo sada `PC-FILTER` naozaj
  robí (prečítané z `.krecorder`), vrátane orákula z `assertEval`.
- Zaviedla **BUG-02** (zlyhanie TC-40) a napísala analýzu s troma možnými príčinami.
- Prepočítala metriky v správe, pláne, README a poznámkach na obhajobu.

### Ako bol výsledok overený

- Overené, že titulok `/coffees/decaf` je „Decaf Coffee | Pact Coffee", teda že krok
  `assertTitle` v zlyhanom teste **nie je** príčinou – zlyhalo porovnanie počtov.
  Tým sa analýza BUG-02 zúžila na jednu konkrétnu možnosť.
- Overené, že `/coffee/all` aj `/coffees/all` vracajú HTTP 200 a rovnakú stránku –
  nejednotnosť v testoch teda nie je chyba, len nekonzistencia.
- **Závažnosť BUG-02 AI neurčila.** Test porovnáva dve čísla a bez ručného
  prepočítania sa nedá povedať, či ide o chybu webu alebo o chybu testu.

### Čo zostáva na tíme

- Ručne spočítať decaf produkty v oboch výpisoch a uzavrieť BUG-02. – hotové 29. 12. 2026
  (6 vs. 4, chýbajú 2 vianočné decaf kávy, pozri BUG-02 v test-report.md).
- Vyexportovať výsledky oboch Katalon sád do `evidence/automation-runs/`. – hotové 29. 12. 2026.

## Záznam 4 – Oprava sady PC-NAV

**Dátum:** 29. 12. 2026 · **Nástroj:** Claude · **Člen tímu:** Adam Beňačka

### Úloha

Dokončiť úpravy sady `PC-NAV.krecorder`, ktoré zostali otvorené zo záznamu 2.

### Poskytnutý kontext

Súbor `PC-NAV.krecorder`, zadanie úlohy a verejný web `pactcoffee.com`.
**Žiadne heslá, tokeny ani osobné údaje.**

### Čo AI navrhla

- nahradiť kroky `open <URL>` v `PC-NAV-1-2`, `1-6` a `1-7` reálnym kliknutím v menu,
- nahradiť krehké lokátory `div/div/div[2]/...` lokátormi podľa `id`, `href` a textu
  (menu podľa `@href`, lebo `id` položiek `dp-d1-N` sa sezónne posúvajú),
- `PC-NAV-1-5` presmerovať z Advent Calendar (na webe už nebol) na Christmas Coffees.

### Čo tím prijal

Reálne kliknutia v menu, lokátory podľa `href` a textu, presmerovanie `PC-NAV-1-5`.

### Čo tím upravil alebo odmietol

- **`PC-NAV-1-1`:** test zlyhával, kým neboli pred behom vymazané cookies (lišta sa
  po prvom prijatí už nezobrazí). Doplnená prerekvizita „pred každým behom vymazať cookies“.
- **`PC-NAV-1-7`:** `verifyText` na voľbách „I want whole beans / ground coffee“
  zlyhával, lebo text obsahuje skryté zalomenie `<br class="mobile-sm">`. Nahradené
  `verifyElementPresent` s textom v XPath (`normalize-space`).

### Ako bol výsledok overený

- **Sada bola reálne spustená** v Katalon Recorder 7.1.0 (Chrome 159, Windows)
  29. 12. 2026 pred každým behom s vymazanými cookies:
  `PC-NAV` 7/7 PASS, `PC-FILTER` 7 PASS / 1 FAIL (`PC-FIL-2-7`, známa chyba BUG-02).
  Snímky a logy sú v [evidence/automation-runs/](evidence/automation-runs/).
- Chyby z bodov vyššie odhalil až beh v Katalone – AI lokátory overovala iba
  v prehliadači, nie v nástroji.

### Obmedzenia, ktoré si tím uvedomuje

- `PC-NAV-1-5` overuje sezónny vianočný obsah; po sezóne sa označí `BLOCKED`.