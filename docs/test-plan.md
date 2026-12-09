# Testovací plán – Pact Coffee

- **Testovaný systém:** `https://www.pactcoffee.com/`
- **Tím:** cvStreda / testsquad
- **Verzia plánu:** v1, 8. 12. 2026
- **Nadväzuje na:** [test-strategy.md](test-strategy.md) (rozsah a riziká), [test-cases.md](test-cases.md) (32 TC)

> Termíny nižšie sú **návrh tímu**; finálne sa potvrdia podľa dohodnutého termínu
> obhajoby s cvičiacim.

## 1 Cieľ a súčasný stav

| | |
|---|---|
| Navrhnutých testovacích prípadov | 41 |
| Vykonaných | 21 (obe automatizované vrstvy, 5.–8. 12. 2026) |
| Zostáva vykonať | 20 (manuálne) |
| Nájdené problémy | 2 (BUG-01, BUG-02 – závažnosť ani jedného zatiaľ neurčená) |
| Nepokryté riziko | **R3 – cookie lišta a GDPR** (0 vykonaných testov) |

Cieľ do obhajoby: mať vykonané **všetky** testovacie prípady alebo pri nevykonaných
uvedený jasný dôvod, a vydané podložené QA stanovisko.

## 2 Rozdelenie práce

### Ondrej Kocun – koordinácia, repozitár, záverečná správa

| Úloha | Výstup | Termín |
|---|---|---|
| Udržiavať štruktúru repozitára a Git históriu (priebežné commity, nie jedno nahratie) | repozitár | priebežne |
| Zozbierať výsledky od ostatných do [test-cases.md](test-cases.md) | konzistentné stavy PASS/FAIL/BLOCKED/NOT RUN | do 19. 12. |
| Dopísať [test-report.md](test-report.md) – metriky, zoznam problémov, QA stanovisko | finálna správa | do 19. 12. |
| Doplniť [AI_USAGE.md](../AI_USAGE.md) o to, čo tím pri revízii zmenil alebo odmietol | AI_USAGE.md | do 19. 12. |
| Pripraviť scenár obhajoby (15 min) | poznámky k obhajobe | pred obhajobou |

### Adam Beňačka – UI automatizácia (Katalon Recorder)

Je autorom nahratých testov `PC-NAV-1-1` až `PC-NAV-1-7`.

| Úloha | Výstup | Termín |
|---|---|---|
| ~~Spustiť sadu `PC-NAV`~~ – hotové 5. 12., všetkých 7 PASS | stavy pre TC-02, 09–13, 15 | hotové |
| ~~Vytvoriť a spustiť sadu `PC-FILTER`~~ – hotové 8. 12., 7 PASS a 1 FAIL | TC-34 – TC-41 | hotové |
| **Dopočítať BUG-02** – ručne spočítať decaf produkty v `/coffees/all` a v kategórii Decaf, zapísať obe čísla | určená závažnosť BUG-02 | do 12. 12. |
| Export výsledkov oboch sád (**Export → HTML**) do repozitára | `evidence/automation-runs/` | do 12. 12. |
| ~~Vyčistiť nahrávací šum~~ – hotové 8. 12., treba len overiť behom | upravený `.krecorder` | hotové |
| **Nahradiť `open <URL>` reálnymi kliknutiami** v `PC-NAV-1-2`, `1-6`, `1-7` – teraz test miestami obíde menu, ktoré má overiť | upravený `.krecorder` | do 15. 12. |
| Nahradiť najkrehkejšie XPath lokátory (`div/div/div[2]/…`) lokátormi podľa textu alebo ID | upravený `.krecorder` | do 17. 12. |
| Overiť, že zmeny z 8. 12. (odstránený šum, nová štartovacia URL) nič nerozbili | prvý beh sady | do 12. 12. |
| Overiť, že sada beží opakovane s rovnakým výsledkom (2 behy za sebou) | zápis do `evidence/` | do 17. 12. |

### Tomáš Sobek – HTTP automatizácia (Playwright)

| Úloha | Výstup | Termín |
|---|---|---|
| **Overiť reprodukovateľnosť na druhom počítači** podľa [README](../README.md) – zadanie to výslovne vyžaduje | potvrdenie alebo oprava README | do 15. 12. |
| Podľa výsledku TC-32 upraviť test `/faq` (ponechať ako FAIL, alebo označiť ako známe obmedzenie) | `automation/http/tests/http.spec.js` | po TC-32 |
| Doplniť kontrolu titulkov kľúčových stránok do HTTP vrstvy (voliteľné rozšírenie) | nové testy | do 17. 12. |
| Kontrolný beh celej HTTP sady tesne pred obhajobou | log v `evidence/` | pred obhajobou |

### Varvara Marozava – manuálne testy: cookies a chybové stavy

| Úloha | Výstup | Termín |
|---|---|---|
| **TC-32 – otvoriť `/faq` v Chrome a v inkognite** (prioritné: od toho závisí závažnosť BUG-01) | snímka + stav | **do 10. 12.** |
| TC-01 – TC-08: cookie lišta, Manage Cookies, kontrola cookies v DevTools | stavy + snímky | do 17. 12. |
| TC-29: 404 stránka v prehliadači | stav + snímka | do 17. 12. |
| Dôkazy ukladať ako `evidence/manual-runs/TC-XX_datum_popis.png` | dôkazy | priebežne |

### Karolína Púšová – manuálne testy: sprievodca a zľavové kódy

Pokrýva **najvyššie riziko R1**, preto má prednosť pred ostatnými manuálnymi testami.

| Úloha | Výstup | Termín |
|---|---|---|
| TC-20 – TC-22: kroky sprievodcu, tlačidlo späť, priamy vstup na `/step-3` | stavy + snímky | **do 15. 12.** |
| **Doplniť TC-30 a TC-31** – zistiť, aké hodnoty sprievodca reálne ponúka, a dopísať hranice do [test-cases.md](test-cases.md) a [equivalence-bva.md](design/equivalence-bva.md) | doplnené TC | do 15. 12. |
| TC-23 – TC-27: zľavové kódy v URL (platný, neplatný, prázdny, špeciálne znaky, 255 znakov) | stavy + snímky | do 17. 12. |
| TC-18: relatívny odkaz „FIND YOUR COFFEE" z `/coffees` | stav + snímka | do 17. 12. |
| Exploratívna charta 2 ([exploratory-notes.md](design/exploratory-notes.md)) – 30 minút, zapísať zistenia | vyplnené poznámky | do 17. 12. |

### Spoločné – všetci

- **Každý člen musí na obhajobe vedieť vysvetliť, čo testoval a prečo** – otázky môžu
  smerovať na kohokoľvek.
- Nikto nevytvára objednávku, nezakladá účet a neodosiela formuláre
  ([pravidlá práce so systémom](test-strategy.md#23-etické-obmedzenia-a-pravidlá-práce-so-systémom)).
- Každý zapisuje stav testu sám, hneď po vykonaní, aj s dátumom.
- Do repozitára nepatria heslá, tokeny ani osobné údaje.

## 3 Harmonogram

| Termín | Míľnik |
|---|---|
| 10. 12. | TC-32 vykonaný → určená závažnosť BUG-01 |
| 12. 12. | UI sada `PC-NAV` prebehnutá, výsledky v repozitári |
| 15. 12. | Pokryté riziko R1 (sprievodca), UI testy vyčistené, reprodukovateľnosť overená |
| 17. 12. | Všetky manuálne testy vykonané, dôkazy v `evidence/` |
| 19. 12. | Finálny `test-report.md` a QA stanovisko |
| pred obhajobou | Kontrolný beh oboch automatizovaných vrstiev |

## 4 Riziká plánu

| Riziko | Opatrenie |
|---|---|
| Obhajoba padne do januára a **vianočný obsah zmizne** → `PC-NAV-1-5` spadne naživo | deň pred obhajobou kontrolný beh; ak stránka zanikla, test označiť `BLOCKED` s odôvodnením, nie `FAIL` |
| Web sa zmení (A/B testy, VWO) a testy začnú zlyhávať | každé zlyhanie najprv overiť manuálne, až potom zapísať ako chybu |
| Niekto nestihne svoju časť | nevykonaný test sa **nepredstiera** – zapíše sa `NOT RUN` s dôvodom; zadanie to pripúšťa, vymyslený výsledok nie |

## 5 Príprava na obhajobu (15 minút)

| # | Bod | Kto hovorí |
|---|---|---|
| 1 | Systém, rozsah, TOP 3 riziká a prečo práve ony | Ondrej |
| 2 | Štruktúra testov a použité techniky návrhu (5 techník) | Karolína |
| 3 | Naživo spustiť HTTP sadu (`npm test`, ~10 s) | Tomáš |
| 4 | Ukázať jeden PASS a analyzovaný problém BUG-01 | Varvara |
| 5 | UI sada v Katalone a prečo sme menili nahraté testy | Adam |
| 6 | Čo nebolo testované a prečo + QA stanovisko | Ondrej |
