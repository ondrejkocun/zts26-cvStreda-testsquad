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

## Záznam 3 – _(ďalšie použitie AI doplniť sem)_

- **Úloha:**
- **Poskytnutý kontext:**
- **Čo AI navrhla:**
- **Čo tím prijal:**
- **Čo tím upravil / odmietol:**
- **Ako bol výsledok overený:**
