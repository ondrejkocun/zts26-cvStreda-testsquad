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

## Záznam 2 – _(ďalšie použitie AI doplniť sem)_

- **Úloha:**
- **Poskytnutý kontext:**
- **Čo AI navrhla:**
- **Čo tím prijal:**
- **Čo tím upravil / odmietol:**
- **Ako bol výsledok overený:**
