# ZTS 2026 – Semestrálna práca · tím cvStreda / testsquad

Testovanie verejnej časti e-shopu **Pact Coffee** (`https://www.pactcoffee.com/`).

Predmet: 6BI0055 Základy testovania softvéru · FRI UNIZA · zima 2026

## Čo tu nájdete

| Cesta | Obsah |
|---|---|
| [docs/test-strategy.md](docs/test-strategy.md) | rozsah (in/out of scope), analýza rizík, testovacia stratégia |
| [docs/test-plan.md](docs/test-plan.md) | testovací plán: rozdelenie práce, harmonogram |
| [docs/defense-notes.md](docs/defense-notes.md) | scenár obhajoby a pripravené odpovede na otázky |
| [docs/test-cases.md](docs/test-cases.md) | 41 testovacích prípadov a ich stavy |
| [docs/test-cases.xlsm](docs/test-cases.xlsm) | vyplnená tímová šablóna + krokové detaily testov `PC-NAV-*` |
| [docs/project/qa-canvas-v1.md](docs/project/qa-canvas-v1.md) | jednostranový prehľad: produkt, používatelia, rozsah, riziká, prístup |
| [docs/design/](docs/design/) | techniky návrhu: ekvivalenčné triedy a hranice, rozhodovacia tabuľka, stavové modely, exploratívne charty |
| [docs/test-report.md](docs/test-report.md) | metriky, nájdené problémy, QA stanovisko |
| [automation/ui/](automation/ui/) | automatizované UI testy (Katalon Recorder) |
| [automation/http/](automation/http/) | automatizované HTTP testy (Playwright) |
| [evidence/](evidence/) | dôkazy k behom testov |
| [docs/archive/parabank/](docs/archive/parabank/) | výstupy cvičení cv01–cv04 na pôvodnom systéme ParaBank |
| [AI_USAGE.md](AI_USAGE.md) | ako bola pri práci použitá AI |

## Testovaný systém

Pact Coffee je verejný e-shop; **netestuje sa lokálne, pristupuje sa naň cez internet.**
Netreba žiadne prihlasovacie údaje ani testovací účet – celý testovaný rozsah je
dostupný bez prihlásenia.

> **Pravidlá práce so systémom:** ide o produkčný web tretej strany. Pri testovaní
> nevytvárame objednávky, neregistrujeme účty, neodosielame formuláre a nespúšťame
> testy paralelne ani v slučke. Podrobnosti v [test-strategy.md, kap. 2.3](docs/test-strategy.md#23-etické-obmedzenia-a-pravidlá-práce-so-systémom).

## Spustenie automatizovaných testov

### 1 UI testy – Katalon Recorder (15 testov v dvoch sadách)

Predpoklady: Google Chrome a doplnok
[Katalon Recorder](https://chromewebstore.google.com/detail/katalon-recorder-selenium/ljdobmomdgdljniojadhoplhkpialdid).

1. Otvoriť Katalon Recorder v Chrome.
2. **Open** → vybrať súbor [automation/ui/PC-NAV.krecorder](automation/ui/PC-NAV.krecorder).
3. Načíta sa sada `PC-NAV` so siedmimi prípadmi `PC-NAV-1-1` až `PC-NAV-1-7`.
4. To isté zopakovať pre [automation/ui/PC-FILTER.krecorder](automation/ui/PC-FILTER.krecorder) – sada `PC-FILTER` s ôsmimi prípadmi `PC-FIL-2-1` až `PC-FIL-2-8` (filtrovanie produktov).
4. Spustiť **Play Suite**.
5. Výsledok každého kroku je v záložke *Log*; export výsledkov cez **Export → HTML**
   uložiť do `evidence/`.

Pred prvým behom vymažte cookies pre doménu `pactcoffee.com`, inak zlyhá `PC-NAV-1-1`
(cookie lišta sa už nezobrazí).

### 2 HTTP testy – Playwright (~52 kontrol)

Predpoklady: Node.js 18 alebo novší.

```bash
cd automation/http
npm install
npm test
```

HTTP vrstva pracuje priamo s odpoveďami servera, takže **netreba sťahovať prehliadač**
(`npx playwright install` nie je potrebné). Overené na Node.js v26.14.0.

Výstup: zoznam `PASS` / `FAIL` v konzole a HTML report v `automation/http/playwright-report/`.
Očakávaný stav k 8. 12. 2026: 52 kontrol, 51 PASS, 1 FAIL (`/faq`, pozri BUG-01).
Kontrolný beh 30. 12. 2026 na macOS: 52 kontrol, 52 PASS, 0 FAIL.
Report zobrazíte príkazom `npm run report`.

Testy sú zámerne konfigurované na **jeden worker bez paralelizmu** – testujeme cudzí
produkčný web a nechceme ho zaťažovať.

## Mapovanie testov na dokumentáciu

| Automatizovaný test | Testovací prípad |
|---|---|
| `PC-NAV-1-1` | TC-02 |
| `PC-NAV-1-2` | TC-09 |
| `PC-NAV-1-3` | TC-11 |
| `PC-NAV-1-4` | TC-10 |
| `PC-NAV-1-5` | TC-12 |
| `PC-NAV-1-6` | TC-13 |
| `PC-NAV-1-7` | TC-15 |
| `PC-FIL-2-1` … `PC-FIL-2-8` | TC-34 … TC-41 |
| `http.spec.js` → testy `TC-14 …` | TC-14 |
| `http.spec.js` → testy `TC-16 …` | TC-16 |
| `http.spec.js` → test `TC-17` | TC-17 |
| `http.spec.js` → test `TC-19` | TC-19 |
| `http.spec.js` → test `TC-28` | TC-28 |
| `http.spec.js` → testy `TC-33 …` | TC-33 |

## Tím

Zloženie tímu a rozdelenie práce: [docs/team.md](docs/team.md).
