# Testovacie prípady – Pact Coffee

- **Testovaný systém:** `https://www.pactcoffee.com/`
- **Šablóna:** vychádza zo šablóny vytvorenej na cvičeniach (hárok *Šablóna* v [test-cases.xlsm](test-cases.xlsm))
- **Krokové detaily automatizovaných testov:** hárky `PC-NAV-1-1` až `PC-NAV-1-7` v [test-cases.xlsm](test-cases.xlsm)
- **Prehliadač:** Google Chrome
- **Stavy:** `PASS` / `FAIL` / `BLOCKED` / `NOT RUN`

> **Stav vykonania.** Stavy sa zapisujú až po reálnom behu – žiadny stav nie je odhad.
> HTTP vrstva bola vykonaná 8. 12. 2026, sady Katalon Recorder `PC-NAV` a `PC-FILTER`
> 29. 12. 2026 (dva behy, logy v [evidence/automation-runs/](../evidence/automation-runs/)),
> manuálne testy sa dopĺňajú priebežne podľa [evidence/manual-runs/](../evidence/manual-runs/).

## Legenda

| Skratka | Význam |
|---|---|
| **EC** | ekvivalenčné triedy · **BVA** – hraničné hodnoty · **RT** – rozhodovacia tabuľka · **SP** – stavové prechody · **OCH** – odhadovanie chýb |
| **P1/P2/P3** | priorita (P1 = najvyššia) |
| **R1–R8** | riziko podľa [test-strategy.md](test-strategy.md#31-produktové-riziká) |
| **A/M** | A = automatizovaný, M = manuálny |

## Prehľad testovacích prípadov

| ID | Názov | Technika | Typ | Prio | Riziko | A/M | Nástroj | Stav     |
|---|---|---|---|---|---|---|---|----------|
| TC-01 | Cookie lišta sa zobrazí novému návštevníkovi | SP | poz. | P1 | R3 | M | – | **FAIL** |
| TC-02 | „Accept all" skryje cookie lištu | RT, SP | poz. | P1 | R3 | A | Katalon `PC-NAV-1-1` | PASS     |
| TC-03 | Súhlas pretrvá pri prechode na inú stránku | SP | poz. | P2 | R3 | M | – | PASS     |
| TC-04 | Vlastný výber cookies – všetko zapnuté | RT | poz. | P2 | R3 | M | – | PASS     |
| TC-05 | Vlastný výber cookies – len nevyhnutné | RT | neg. | P1 | R3 | M | – | **FAIL** |
| TC-06 | Vlastný výber cookies – len reklamné | RT | neg. | P2 | R3 | M | – | **FAIL** |
| TC-07 | Obnovenie stránky bez voľby – lišta sa zobrazí znova | RT, SP | neg. | P2 | R3 | M | – | **FAIL** |
| TC-08 | Vymazanie cookies – lišta sa zobrazí znova | SP | neg. | P3 | R3 | M | – | PASS     |
| TC-09 | Browse Coffees → Espresso Coffees | EC | poz. | P1 | R2 | A | Katalon `PC-NAV-1-2` | PASS     |
| TC-10 | Equipment → Coffee Grinders | EC | poz. | P2 | R2 | A | Katalon `PC-NAV-1-4` | PASS     |
| TC-11 | Logo Pact vracia na domovskú stránku | SP | poz. | P2 | R2 | A | Katalon `PC-NAV-1-3` | PASS     |
| TC-12 | Shop Christmas → Christmas Coffees | EC | poz. | P3 | R6 | A | Katalon `PC-NAV-1-5` | PASS    |
| TC-13 | About us → Contact us | EC | poz. | P2 | R2 | A | Katalon `PC-NAV-1-6` | PASS     |
| TC-14 | Všetky položky menu vedú na dostupnú stránku | EC | poz. | P1 | R2 | A | Playwright `http.spec.js` | **FAIL** |
| TC-15 | Subscribe & Save spustí sprievodcu | SP | poz. | P1 | R1 | A | Katalon `PC-NAV-1-7` | PASS     |
| TC-16 | Všetky odkazy v pätičke sú dostupné (HTTP 200) | EC | poz. | P2 | R5 | A | Playwright `http.spec.js` | PASS     |
| TC-17 | Odkaz „Blog" v pätičke (`/Blog`) – veľkosť písmen v URL | EC, OCH | neg. | P3 | R5 | A | Playwright `http.spec.js` | PASS     |
| TC-18 | Relatívny odkaz „FIND YOUR COFFEE" z vnorenej stránky | OCH | neg. | P2 | R2 | M | – | PASS     |
| TC-19 | Presmerovanie HTTP → HTTPS | EC | poz. | P2 | R8 | A | Playwright `http.spec.js` | PASS     |
| TC-20 | Sprievodca: krok 1 → ďalší krok po voľbe typu kávy | SP | poz. | P1 | R1 | M | – | PASS     |
| TC-21 | Sprievodca: tlačidlo späť v prehliadači | SP | neg. | P1 | R1 | M | – | PASS     |
| TC-22 | Sprievodca: priame otvorenie kroku 3 bez krokov 1–2 | SP, OCH | neg. | P2 | R1 | M | – | PASS     |
| TC-23 | Zľavový kód `subscribe25` (platný) | EC | poz. | P1 | R4 | M | – | PASS     |
| TC-24 | Zľavový kód `neexistujuci123` (neplatný) | EC | neg. | P2 | R4 | M | – | PASS     |
| TC-25 | Zľavový kód – prázdna hodnota | EC, BVA | neg. | P3 | R4 | M | – | PASS     |
| TC-26 | Zľavový kód so špeciálnymi znakmi `abc!#%` | EC | neg. | P2 | R4 | M | – | **FAIL** |
| TC-27 | Zľavový kód dlhý 255 znakov | BVA | neg. | P3 | R4 | M | – | PASS     |
| TC-28 | Neexistujúca URL vracia HTTP 404 | EC | neg. | P2 | R8 | A | Playwright `http.spec.js` | PASS     |
| TC-29 | 404 stránka ponúka navigáciu späť na web | OCH | neg. | P3 | R8 | M | – | PASS     |
| TC-30 | Sprievodca: najnižšia ponúkaná hodnota (dolná hranica) | BVA | poz. | P2 | R1 | M | – | PASS     |
| TC-31 | Sprievodca: najvyššia ponúkaná hodnota (horná hranica) | BVA | poz. | P2 | R1 | M | – | PASS     |
| TC-32 | Stránka FAQ je dostupná v prehliadači | OCH | neg. | P2 | R2 | M | – | PASS     |
| TC-33 | Titulky kľúčových stránok | EC | poz. | P2 | R2, R1 | A | Playwright `http.spec.js` | PASS     |
| TC-34 | Filter Decaf zobrazí len bezkofeínové kávy | EC | poz. | P2 | R7 | A | Katalon `PC-FIL-2-1` | PASS     |
| TC-35 | Filter Espresso zobrazí len espresso kávy | EC | poz. | P2 | R7 | A | Katalon `PC-FIL-2-2` | PASS     |
| TC-36 | Filter Coffee Pods zobrazí len kapsule | EC | poz. | P2 | R7 | A | Katalon `PC-FIL-2-3` | PASS     |
| TC-37 | Filter pôvodu Honduras zobrazí len Honduras | EC | poz. | P2 | R7 | A | Katalon `PC-FIL-2-4` | PASS     |
| TC-38 | Kombinácia filtrov Decaf + Dark | RT, EC | poz. | P1 | R7 | A | Katalon `PC-FIL-2-5` | PASS     |
| TC-39 | Dlaždica kategórie Best Sellers | EC | poz. | P3 | R2 | A | Katalon `PC-FIL-2-6` | PASS     |
| TC-40 | Dlaždica Decaf – zhoda počtu produktov s výpisom | OCH | neg. | P2 | R7 | A | Katalon `PC-FIL-2-7` | **FAIL** |
| TC-41 | Otvorenie detailu produktu zo zoznamu | SP | poz. | P2 | R7 | A | Katalon `PC-FIL-2-8` | PASS     |

**Súhrn:** 41 testovacích prípadov · 21 automatizovaných / 20 manuálnych ·
25 pozitívnych / 16 negatívnych · 5 techník návrhu (EC, BVA, RT, SP, OCH).

**Stav vykonania k 29. 12. 2026:** vykonaných je všetkých 41 testovacích prípadov, z toho
34 PASS a 7 FAIL (automatizované: 19 PASS, 2 FAIL; manuálne: 15 PASS, 5 FAIL).
Dôkazy: [beh 1](../evidence/automation-runs/2026-12-08_playwright-http-run.md), [beh 2](../evidence/automation-runs/2026-12-08_playwright-http-run-2.md).
Katalon Recorder – logy a snímky z 29. 12. 2026 v [evidence/automation-runs/](../evidence/automation-runs/).

---

## Detaily testovacích prípadov

Spoločná prerekvizita pre všetky testy: web `https://www.pactcoffee.com/` je dostupný,
použitý prehliadač je Google Chrome bez blokovača reklám.

### Súhlas s cookies (TC-01 – TC-08)

Spoločná prerekvizita: pred testom vymazať cookies pre doménu `.pactcoffee.com`
(Chrome DevTools → Application → Cookies → Clear). Bez toho sa lišta nezobrazí.
Návrh vychádza z [rozhodovacej tabuľky](design/decision-table.md) a
[stavového modelu C0–C3](design/state-model.md#1-súhlas-s-cookies).

#### TC-01 – Cookie lišta sa zobrazí novému návštevníkovi
- **Cieľ:** overiť, že systém si vyžiada súhlas pred nastavením nepovinných cookies (stav C0).
- **Kroky:** 1. Vymazať cookies domény. 2. Otvoriť `https://www.pactcoffee.com/`.
- **Očakávaný výsledok:** Zobrazí sa cookie lišta s nadpisom „This website uses cookies"
  a tlačidlami *Accept all* a *Manage Cookies*. V DevTools nie sú nastavené analytické
  ani reklamné cookies.
- **Výsledok behu 13. 12. 2026 (Varvara, Chrome, súkromné okno):** 
  Banner „This website uses cookies“ sa zobrazil. Bez akéhokoľvek kliknutia boli v DevTools už nastavené analytické cookies
  `_vwo_uuid`, `_vis_opt_s` a reklamné `_tt_enable_cookie` (`_pinterest_ct_ua` sa nenastavila –
  doména Pinterestu bola nedostupná, ERR_NAME_NOT_RESOLVED), ďalej `_fbp`, `_ttp`, `_twpid`,
  cookies LinkedIn a Twitter. `CookieScriptConsent` obsahuje len `"bannershown":1`, bez voľby
  používateľa. Zopakované 3× s rovnakým výsledkom. 
- **Stav:** FAIL → [BUG-03](test-report.md#2-nájdené-problémy)

#### TC-02 – „Accept all" skryje cookie lištu *(automatizovaný)*
- **Cieľ:** overiť prechod C0 → C1.
- **Kroky:** podľa `PC-NAV-1-1` – otvoriť web, overiť text lišty, kliknúť *Accept all*,
  počkať, kým lišta zmizne.
- **Očakávaný výsledok:** Lišta zmizne a znovu sa nezobrazí; nastavia sa cookies všetkých kategórií.
- **Výsledok behu 29. 12. 2026 (Adam Beňačka, Katalon Recorder 7.1.0):** test prešiel
  v oboch behoch. Predchádzajúci beh 5. 12. 2026 s pôvodnou nahrávkou: PASS.
- **Stav:** PASS

#### TC-03 – Súhlas pretrvá pri prechode na inú stránku
- **Cieľ:** overiť prechod C1 → C1 (P4).
- **Kroky:** 1. Prijať cookies na domovskej stránke. 2. Prejsť na `/coffees`. 3. Prejsť na `/contact`.
- **Očakávaný výsledok:** Cookie lišta sa na ďalších stránkach už nezobrazí.
- **Výsledok behu 20. 12. 2026 (Varvara, Chrome, súkromné okno):** Po kliknutí na ACCEPT ALL sa v cookie
  `CookieScriptConsent` zapísala voľba používateľa (`"action":"accept"`). Na stránkach `/contact`
  a `/coffees` sa cookie lišta nezobrazila.
  Dôkazy: evidence/manual-runs/tc-03/TC-03_2026-12-20_consent-cookie.png, TC-03_2026-12-20_contact.png,
  TC-03_2026-12-20_coffees.png
- **Stav:** PASS

#### TC-04 – Vlastný výber cookies – všetko zapnuté (pravidlo R2)
- **Kroky:** 1. Otvoriť web. 2. *Manage Cookies*. 3. Zapnúť Performance, Targeting aj Functionality. 4. *Save & Close*.
- **Očakávaný výsledok:** Lišta zmizne, v DevTools sú nastavené analytické aj reklamné cookies.
- **Výsledok behu 20. 12. 2026 (Varvara, Chrome, súkromné okno):**
  Beh 1: cookies vymazané (Clear all cookies) bez obnovenia stránky → Manage Cookies → všetky kategórie zapnuté → Save & Close. Lišta zmizla,
  `CookieScriptConsent` obsahuje `"action":"accept"`; nastavené sú analytické (`_ga`, `_ga_XJW2V5450D`, `FPID`)
  aj reklamné cookies (`_gcl_au`, `_fbp`, `ttcsid`, `_uetsid`, `MUID`, `bcookie`, `__attentive_*`).
  Beh 2: cookies vymazané → stránka obnovená → Manage Cookies → všetky kategórie zapnuté → Save & Close.
  Lišta zmizla; prítomné sú aj `_vwo_uuid`, `_vis_opt_s`, `_tt_enable_cookie`.
  Pozn.: v behu 2 sa cookies nastavili už pri obnovení stránky pred voľbou (BUG-03), preto
  tento beh neodlišuje „pred“ a „po“ voľbe; rozhodujúci je beh 1.
  Dôkazy: evidence/manual-runs/tc-04/TC-04_2026-12-20_beh1-save-and_close.png, TC-04_2026-12-20_beh2-1-save-and-close.png, TC-04_2026-12-20_beh2-2-save-and-close.png
- **Stav:** PASS

#### TC-05 – Vlastný výber cookies – len nevyhnutné (pravidlo R3)
- **Cieľ:** kľúčový GDPR test – odmietnutie nepovinných cookies musí byť rešpektované.
- **Kroky:** 1. Otvoriť web. 2. *Manage Cookies*. 3. Vypnúť Performance, Targeting aj Functionality. 4. *Save & Close*. 5. Skontrolovať cookies v DevTools. 6. Obnoviť stránku a skontrolovať znova.
- **Očakávaný výsledok:** Nastavené sú **len** nevyhnutné cookies. Analytické (`_vwo_uuid`,
  `_vis_opt_s`) ani reklamné (`_tt_enable_cookie`, `_pinterest_ct_ua`) cookies sa nenastavia
  ani po obnovení stránky.
- **Výsledok behu 20. 12. 2026 (Varvara, Chrome, súkromné okno):**
  uvedené sú 3 reprezentatívne behy.
  Beh 1 (nové okno → Clear all cookies bez obnovenia stránky → Manage Cookies → len Strictly Necessary → Save & Close):
  `CookieScriptConsent` = `{"action":"reject",…,"categories":[]}`; zostali nepovinné cookies, napr. `_fbp`, `_rdt_pn`,
  `_twpid`, `_twsid`, `guest_id*`, `personalization_id`, `muc_ads`, `bcookie`, `li_gc`, `lidc`, `ttcsid*`.
  Beh 2 (Clear all cookies → obnovenie stránky → len Strictly Necessary → Save & Close): po zápise odmietnutia sú v DevTools
  sledované cookies `_vwo_uuid`, `_vis_opt_s`, `_tt_enable_cookie` a ďalej `_vwo_*`, `_fbp`, `_ttp`, `ttcsid*`, `_twpid`, `_rdt_pn`,
  cookies LinkedIn a X/Twitter. Keďže sa stránka obnovila pred voľbou, cookies vznikli pred súhlasom (BUG-03)
  a odmietnutie ich neodstránilo.  
  Beh 3 (po uložení voľby „len nevyhnutné“ obnovenie stránky F5 bez čistenia): prítomná je `_tt_enable_cookie`
  a ďalšie analytické a reklamné cookies.
  Podmienka „len nevyhnutné cookies“ nie je splnená v žiadnom behu; odmietnutie sa nerešpektuje.
  Dôkazy: evidence/manual-runs/tc-05/TC-05_2026-12-20_beh1.png, TC-05_2026-12-20_beh2.png, TC-05_2026-12-20_beh3-po-obnoveni.png
- **Stav:** FAIL → [BUG-04](test-report.md#2-nájdené-problémy)

#### TC-06 – Vlastný výber cookies – len reklamné (pravidlo R4)
- **Kroky:** 1. *Manage Cookies*. 2. Zapnúť len Targeting. 3. *Save & Close*. 4. Skontrolovať cookies.
- **Očakávaný výsledok:** Nastavia sa nevyhnutné a reklamné cookies, analytické nie.
- **Výsledok behu 22. 12. 2026 (Varvara, Chrome, súkromné okno):** Nové okno → Clear all cookies bez obnovenia stránky →
  Manage Cookies → zapnuté len Targeting → Save & Close. `CookieScriptConsent` =
  `{"action":"accept",…,"categories":"[\"targeting\"]"}`. Po uložení sú nastavené reklamné cookies (`_fbp`, `_gcl_au`,
  `_rdt_pn`, `_uetsid`, `MUID`, `bcookie`, `guest_id*`, `ttcsid*`, …), analytické nie. Po obnovení stránky sa
  nastavila analytická cookie VWO `_vwo_uuid_v2` (rovnaký identifikátor ako `_vwo_uuid`) a `_vwo_consent`, hoci
  súhlas platí len pre Targeting.
  Dôkazy: evidence/manual-runs/tc-06/TC-06_2026-12-22_beh1.png, TC-06_2026-12-22_po-obnoveni.png
- **Stav:** FAIL → [BUG-04](test-report.md#2-nájdené-problémy)

#### TC-07 – Obnovenie stránky bez voľby (pravidlo R5)
- **Kroky:** 1. Otvoriť web. 2. Nekliknúť na nič v lište. 3. Obnoviť stránku (F5).
- **Očakávaný výsledok:** Lišta sa zobrazí znova, nepovinné cookies nie sú nastavené.
- **Výsledok behu 22. 12. 2026 (Varvara, Chrome, súkromné okno):** 
  Nové okno → otvorenie webu → bez interakcie s lištou vykonaný refresh (F5).
  Lišta sa po obnovení zobrazila znova (splnené). `CookieScriptConsent` obsahuje len `"bannershown":1` (bez voľby), no v DevTools
  sú už nastavené nepovinné cookies: analytické `_vwo_uuid`, `_vwo_uuid_v2`, `_vwo_ds`, `_vwo_sn`, `_vis_opt_s` a reklamné
  `_tt_enable_cookie`, `_ttp`, `_twpid`, `ttcsid*`, `bcookie`, `lidc`, `personalization_id` (nesplnená podmienka
  „nepovinné cookies nie sú nastavené“) (BUG-03).
  Dôkaz: evidence/manual-runs/tc-07/TC-07_2026-12-22_po-obnoveni.png
- **Stav:** FAIL → [BUG-03](test-report.md#2-nájdené-problémy)

#### TC-08 – Vymazanie cookies vráti stav na začiatok (prechod P6)
- **Kroky:** 1. Prijať cookies. 2. Vymazať cookies domény v DevTools. 3. Otvoriť web znova.
- **Očakávaný výsledok:** Cookie lišta sa zobrazí znova (stav C0).
- **Výsledok behu 22. 12. 2026 (Varvara, Chrome, súkromné okno):** Po ACCEPT ALL `CookieScriptConsent` obsahoval
  `"action":"accept"`. Po Clear all cookies a opätovnom otvorení `https://www.pactcoffee.com/` sa lišta
  zobrazila znova. `CookieScriptConsent` po opätovnom otvorení obsahuje len `"bannershown":1` (bez `"action":"accept""`).
  Dôkazy: evidence/manual-runs/tc-08/TC-08_2026-12-22_po-suhlase.png, TC-08_2026-12-22_po-vymazani.png,
  TC-08_2026-12-22_lista.png
- **Stav:** PASS

### Navigácia (TC-09 – TC-15)

Automatizované testy `PC-NAV-*` sú v [automation/ui/PC-NAV.krecorder](../automation/ui/PC-NAV.krecorder),
krokové detaily v [test-cases.xlsm](test-cases.xlsm).

#### TC-09 – Browse Coffees → Espresso Coffees *(automatizovaný, `PC-NAV-1-2`)*
- **Cieľ:** overiť cestu zákazníka z menu do kategórie espresso káv.
- **Očakávaný výsledok:** Zobrazí sa stránka `/coffees/espresso`, nadpis H1 „Espresso Coffees",
  titulok „Espresso Coffees | Pact Coffee" a prvý produkt v zozname „House Espresso".
- **Výsledok behu 29. 12. 2026 (Adam Beňačka, Katalon Recorder 7.1.0):** test prešiel
  v oboch behoch. Predchádzajúci beh 5. 12. 2026 s pôvodnou nahrávkou: PASS.
- **Stav:** PASS

#### TC-10 – Equipment → Coffee Grinders *(automatizovaný, `PC-NAV-1-4`)*
- **Očakávaný výsledok:** H1 „Coffee Equipment", po kliknutí na dlaždicu H1 „Coffee Grinders",
  titulok „Coffee Grinders | Pact Coffee" a prvý produkt „Sage Smart Grinder Pro & Coffee".
- **Výsledok behu 29. 12. 2026 (Adam Beňačka, Katalon Recorder 7.1.0):** test prešiel
  v oboch behoch. Predchádzajúci beh 5. 12. 2026 s pôvodnou nahrávkou: PASS.
- **Stav:** PASS

#### TC-11 – Logo Pact vracia na domovskú stránku *(automatizovaný, `PC-NAV-1-3`)*
- **Cieľ:** overiť prechod P11 (návrat do východiskového stavu).
- **Očakávaný výsledok:** Po kliknutí na logo v hlavičke je titulok stránky
  „The UK's Best Coffee Delivery & Subscription Service | Pact Coffee".
- **Výsledok behu 29. 12. 2026 (Adam Beňačka, Katalon Recorder 7.1.0):** test prešiel
  v oboch behoch. Predchádzajúci beh 5. 12. 2026 s pôvodnou nahrávkou: PASS.
- **Stav:** PASS

#### TC-12 – Shop Christmas → Christmas Coffees *(automatizovaný, `PC-NAV-1-5`)*
- **Kroky:** podľa `PC-NAV-1-5` – otvoriť domovskú stránku, kliknúť na *Shop Christmas*
  v hornom menu, potom na dlaždicu *Christmas Coffees*.
- **Očakávaný výsledok:** H1 „Christmas at Pact" a titulok „Shop Christmas | Pact Coffee",
  po prechode na Christmas Coffees H1 „Christmas Coffees", titulok
  „Christmas Coffees | Pact Coffee" a produkt „Rich Christmas Coffee 250g".
- **Sezónny test (riziko T1):** po vianočnej sezóne stránka zanikne alebo zmení obsah –
  vtedy sa test označí ako `BLOCKED` s odôvodnením, nie ako `FAIL`.
- **Zmena 29. 12. 2026:** pôvodný cieľ (adventné kalendáre) bol zo stránky stiahnutý,
  test bol presmerovaný na dlaždicu Christmas Coffees.
- **Výsledok behu 29. 12. 2026 (Adam Beňačka, Katalon Recorder 7.1.0):** test prešiel
  v oboch behoch. Predchádzajúci beh 5. 12. 2026 s pôvodnou nahrávkou: PASS.
- **Stav:** PASS

#### TC-13 – About us → Contact us *(automatizovaný, `PC-NAV-1-6`)*
- **Očakávaný výsledok:** Zobrazí sa `/contact`, H1 „Contact us", titulok „Contact Us | Pact Coffee | Pact Coffee".
- **Výsledok behu 29. 12. 2026 (Adam Beňačka, Katalon Recorder 7.1.0):** test prešiel
  v oboch behoch. Predchádzajúci beh 5. 12. 2026 s pôvodnou nahrávkou: PASS.
- **Stav:** PASS

#### TC-14 – Všetky položky menu vedú na dostupnú stránku *(automatizovaný, Playwright)*
- **Cieľ:** trieda platných kategórií (EC10) – jeden test pokryje všetky položky menu.
- **Kroky:** HTTP GET na každú URL z rozbaľovacích menu (`/coffees/all`, `/coffees/best-sellers`,
  `/coffees/espresso`, `/coffees/filter`, `/christmas/coffees`, `/christmas/all`,
  `/christmas/brewing-gifts`, `/gifts/coffees/step-1`, `/coffee-equipment`, `/brewing-equipment`,
  `/coffee-machines`, `/coffee-grinders`, `/coffee-filters`, `/why-pact-coffee`, `/brew-guides`,
  `/faq`, `/contact`, `/blog`).
- **Očakávaný výsledok:** Každá URL vráti HTTP 200 (prípadne 301/302 na stránku s 200).
- **Výsledok behu 8. 12. 2026:** 19 z 20 URL vrátilo HTTP 200. Adresa `/faq`
  (menu ABOUT US → FAQs) vrátila **HTTP 403**. Zopakované 4× (2 behy × 2 pokusy) s rovnakým výsledkom.
- **Kontrolný beh 30. 12. 2026 (macOS):** 20 z 20 URL vrátilo HTTP 200 (vrátane `/faq`; zlyhanie HTTP 403 sa nezopakovalo).
- **Stav:** **FAIL** (8. 12. 2026) / **PASS** (30. 12. 2026 na macOS) → [BUG-01](test-report.md#2-nájdené-problémy)

#### TC-15 – Subscribe & Save spustí sprievodcu *(automatizovaný, `PC-NAV-1-7`)*
- **Cieľ:** vstup do hlavného konverzného toku (prechod P7, riziko R1).
- **Očakávaný výsledok:** Zobrazí sa `/coffee-plans/signup` s otázkou
  „How would you like your coffee?" a voľbami „I want whole beans" a „I want ground coffee";
  titulok „Create your coffee plan | Pact Coffee".
- **Výsledok behu 29. 12. 2026 (Adam Beňačka, Katalon Recorder 7.1.0):** test prešiel
  v oboch behoch. Predchádzajúci beh 5. 12. 2026 s pôvodnou nahrávkou: PASS.
- **Stav:** PASS

### Odkazy a HTTP vrstva (TC-16 – TC-19)

#### TC-16 – Všetky odkazy v pätičke sú dostupné *(automatizovaný, Playwright)*
- **Kroky:** HTTP GET na každý odkaz pätičky (sekcie Shop, About Us, Help, Work with us, Legal).
- **Očakávaný výsledok:** Každý odkaz vráti HTTP 200 alebo presmerovanie na stránku s HTTP 200.
- **Výsledok behu 8. 12. 2026:** všetkých 22 odkazov pätičky vrátilo HTTP 200.
- **Stav:** PASS

#### TC-17 – Odkaz „Blog" v pätičke používa `/Blog` s veľkým písmenom *(automatizovaný)*
- **Cieľ:** odhad chyby – pätička odkazuje na `/Blog`, zatiaľ čo menu používa `/blog`.
- **Očakávaný výsledok:** `/Blog` vráti HTTP 200 alebo presmeruje na `/blog`.
  Ak vráti 404, ide o chybu – zákazník sa z pätičky nedostane na blog.
- **Predbežná kontrola 8. 12. 2026:** `/Blog` presmeruje na `https://www.pactcoffee.com/blog/` s HTTP 200 – test slúži ako regresná poistka.
- **Výsledok behu 8. 12. 2026:** `/Blog` presmeruje na `/blog/`, HTTP 200.
- **Stav:** PASS

#### TC-18 – Relatívny odkaz „FIND YOUR COFFEE" z vnorenej stránky
- **Cieľ:** odhad chyby – položka menu „FIND YOUR COFFEE" má relatívnu adresu
  `quiz/flavour/get-started` bez úvodnej lomky, takže z vnorenej stránky sa môže
  rozvinúť na nesprávnu URL.
- **Kroky:** 1. Otvoriť `https://www.pactcoffee.com/coffees`. 2. Rozbaliť menu *Browse Coffees*.
  3. Kliknúť na *FIND YOUR COFFEE*. 4. Zapísať výslednú URL.
- **Očakávaný výsledok:** Otvorí sa kvíz na výber kávy (rovnaká stránka ako z domovskej stránky),
  nie 404 ani URL typu `/coffees/quiz/flavour/get-started`.
- **Predbežná kontrola 8. 12. 2026:** URL `/coffees/quiz/flavour/get-started` vracia HTTP 200, nie 404.
  Overiť treba **obsah** – či ide o kvíz, alebo server len vráti náhradnú stránku.
- **Výsledok behu 26. 12. 2026 (Karolína, Chrome):** Odkaz z `/coffees` otvoril `https://www.pactcoffee.com/quiz/flavour/get-started`, bez predpony `/coffees/`.
  Dôkazy: evidence/manual-runs/tc-18/TC-18_2026-12-26_kviz.png
- **Stav:** PASS

#### TC-19 – Presmerovanie HTTP → HTTPS *(automatizovaný, Playwright)*
- **Kroky:** HTTP GET na `http://www.pactcoffee.com/`.
- **Očakávaný výsledok:** Presmerovanie (301/308) na `https://www.pactcoffee.com/`.
- **Výsledok behu 8. 12. 2026:** `http://` presmerované na `https://`, HTTP 200.
- **Stav:** PASS

### Sprievodca predplatným (TC-20 – TC-22, TC-30 – TC-31)

#### TC-20 – Krok 1 → ďalší krok po voľbe typu kávy (prechod P8)
- **Kroky:** 1. Otvoriť `/coffee-plans/signup`. 2. Zvoliť „I want ground coffee". 3. Sledovať ďalší krok.
- **Očakávaný výsledok:** Sprievodca prejde na ďalší krok, voľba zostáva zapamätaná
  (po návrate je stále označená).
- **Výsledok behu 26. 12. 2026 (Karolína, Chrome):** Po voľbe „I want ground coffee“ sprievodca prešiel na ďalší krok a voľba zostala zapamätaná. Ponúkané voľby: forma (whole beans / ground), typ (regular / decaf), príprava, káva, balenie (250 g / 1 kg).
  Dôkazy: evidence/manual-runs/tc-20/TC-20_2026-12-26_krok-2.png
- **Stav:** PASS

#### TC-21 – Tlačidlo späť v prehliadači (prechod P9)
- **Kroky:** 1. Prejsť z kroku 1 na krok 2. 2. Stlačiť tlačidlo *späť* v prehliadači.
- **Očakávaný výsledok:** Zobrazí sa predchádzajúci krok sprievodcu s pôvodnou voľbou;
  nie prázdna stránka, chyba ani návrat na domovskú stránku.
- **Výsledok behu 26. 12. 2026 (Karolína, Chrome):** Po návrate tlačidlom späť sa zobrazil predchádzajúci krok s pôvodnou voľbou.
  Dôkazy: evidence/manual-runs/tc-21/TC-21_2026-12-26_spat.png
- **Stav:** PASS

#### TC-22 – Priame otvorenie kroku 3 bez krokov 1–2 (prechod P10)
- **Kroky:** Otvoriť `https://www.pactcoffee.com/coffee-plans/signup/step-3` v novom okne bez histórie.
- **Očakávaný výsledok:** Sprievodca používateľa presmeruje na prvý krok alebo zobrazí
  použiteľný krok; nesmie sa zobraziť prázdna stránka ani technická chyba.
- **Výsledok behu 26. 12. 2026 (Karolína, Chrome):** Po krátkom načítaní presmerovalo na krok 1; predtým zvolená mletá káva zostala označená.
  Dôkazy: evidence/manual-runs/tc-22/TC-22_2026-12-26_presmerovanie.png
- **Stav:** PASS

#### TC-30 – Najnižšia ponúkaná hodnota v sprievodcovi (dolná hranica)
- **Hranica:** frekvencia dodania 2–60 dní (predvolene 28).
- **Očakávaný výsledok:** Najnižšiu ponúkanú hodnotu je možné vybrať a prenesie sa do ďalšieho kroku.
- **Výsledok behu 26. 12. 2026 (Karolína, Chrome):** Frekvencia dodania: hodnota 2 dni prijatá, hodnota 1 odmietnutá s hláškou „Please enter a number between 2 and 60“. Dôkazy: evidence/manual-runs/tc-30/TC-30_2026-12-26_1-den.png, TC-30_2026-12-26_2-dni.png
- **Stav:** PASS

#### TC-31 – Najvyššia ponúkaná hodnota v sprievodcovi (horná hranica)
- **Hranica:** horná hodnota 60 dní.
- **Očakávaný výsledok:** Najvyššiu ponúkanú hodnotu je možné vybrať a prenesie sa do ďalšieho kroku.
- **Výsledok behu 26. 12. 2026 (Karolína, Chrome):** Frekvencia dodania: hodnota 60 dní prijatá, hodnota 61 odmietnutá s hláškou „Please enter a number between 2 and 60“. Dôkazy: evidence/manual-runs/tc-31/TC-31_2026-12-26_60-dni.png, TC-31_2026-12-26_61-dni.png
- **Stav:** PASS

### Zľavový kód v URL (TC-23 – TC-27)

Návrh podľa [ekvivalenčných tried EC1–EC4 a BVA](design/equivalence-bva.md).
Testuje sa výhradne zobrazenie ceny v sprievodcovi – **žiadna objednávka sa nedokončí.**

#### TC-23 – Platný kód `subscribe25`
- **Kroky:** Otvoriť `/coffee-plans/signup/step-1?voucher=subscribe25`.
- **Očakávaný výsledok:** Sprievodca sa načíta a zobrazí zľavu 25 % (web ju takto inzeruje
  na domovskej stránke tlačidlom „Get 25% off").
- **Výsledok behu 26. 12. 2026 (Karolína, Chrome):** Zobrazila sa zľava „25% off 2 orders“. 
  Dôkazy: evidence/manual-runs/tc-23/TC-23_2026-12-26_banner.png, TC-23_2026-12-26_pokladna.png
- **Stav:** PASS

#### TC-24 – Neexistujúci kód `neexistujuci123`
- **Kroky:** Otvoriť `/coffee-plans/signup/step-1?voucher=neexistujuci123`.
- **Očakávaný výsledok:** Sprievodca sa načíta v štandardnej cene, zľava sa neuplatní;
  prípadná hláška je zrozumiteľná. Nesmie nastať technická chyba.
- **Výsledok behu 26. 12. 2026 (Karolína, Chrome):** Zľava sa neuplatnila; po prejdení sprievodcu sa v pokladni zobrazila hláška „Sorry, this voucher does not exist and has been removed“.  
  Dôkazy: evidence/manual-runs/tc-24/TC-24_2026-12-26_hlaska.png
- **Stav:** PASS

#### TC-25 – Prázdna hodnota `?voucher=`
- **Kroky:** Otvoriť `/coffee-plans/signup/step-1?voucher=` (bez hodnoty).
- **Očakávaný výsledok:** Sprievodca sa správa ako bez parametra (porovnanie s EC5), bez chybovej hlášky.
- **Výsledok behu 26. 12. 2026 (Karolína, Chrome):** Pri zadaní v adresnom riadku sa sprievodca načítal ako bez parametra, bez chyby.
  Dôkazy: evidence/manual-runs/tc-25/TC-25_2026-12-26_prazdny-kod.png
- **Stav:** PASS

#### TC-26 – Kód so špeciálnymi znakmi `abc!#%`
- **Kroky:** Otvoriť `/coffee-plans/signup/step-1?voucher=abc!#%`
- **Očakávaný výsledok:** Zľava sa neuplatní, stránka sa načíta normálne (žiadna chyba 5xx).
- **Výsledok behu 26. 12. 2026 (Karolína, Chrome):** Po zadaní v adresnom riadku sa stránka nenačítala: zobrazila sa len hlavička s logom a prázdna biela plocha. Samostatné zistenie mimo tohto testu: po zadaní `abc!#%` do poľa pre zľavový kód v pokladni sa zobrazí technická chyba „No route matches: vouchers/…“.
  Dôkazy: evidence/manual-runs/tc-26/TC-26_2026-12-26_prazdna-stranka.png, TC-26_2026-12-26_chyba-v-poli.png
- **Stav:** FAIL

#### TC-27 – Kód dĺžky 255 znakov (horná praktická hranica)
- **Kroky:** Otvoriť `/coffee-plans/signup/step-1?voucher=` a za `=` doplniť reťazec dlhý 255 znakov.
- **Očakávaný výsledok:** Zľava sa neuplatní, stránka zostáva funkčná.
- **Výsledok behu 26. 12. 2026 (Karolína, Chrome):** Pri zadaní v adresnom riadku stránka fungovala, zľava sa neuplatnila.
  Dôkazy: evidence/manual-runs/tc-27/TC-27_2026-12-26_url.png
- **Stav:** PASS

### Chybové stavy (TC-28 – TC-29)

#### TC-28 – Neexistujúca URL vracia HTTP 404 *(automatizovaný, Playwright)*
- **Kroky:** HTTP GET na `https://www.pactcoffee.com/neexistujuca-stranka-zts`.
- **Očakávaný výsledok:** Odpoveď HTTP 404 (nie 200 s prázdnym obsahom a nie 500).
- **Výsledok behu 8. 12. 2026:** vrátené HTTP 404, ako sa očakávalo.
- **Stav:** PASS

#### TC-29 – 404 stránka ponúka návrat na web
- **Kroky:** Otvoriť neexistujúcu URL v prehliadači.
- **Očakávaný výsledok:** Zobrazí sa chybová stránka v dizajne webu s funkčnou navigáciou
  alebo odkazom na domovskú stránku – zákazník neskončí v slepej uličke.
- **Výsledok behu 22.12.2026 (Varvara, Chrome, súkromné okno):** Otvorená neexistujúca adresa `/este-nieco`. HTTP stav 404.
  Zobrazila sa chybová stránka v dizajne webu (hlavička s logom, menu a košíkom, text „404 page not found“)
  s tlačidlami VISIT HOMEPAGE a BROWSE COFFEES. Po kliknutí na VISIT HOMEPAGE sa otvorila domovská stránka.
  Dôkazy: evidence/manual-runs/tc-29/TC-29_2026-12-22_404-network.png, TC-29_2026-12-22_404-stranka.png,
  TC-29_2026-12-22_home-stranka-vratenie.png
- **Stav:** PASS

#### TC-32 – Stránka FAQ je dostupná v bežnom prehliadači
- **Cieľ:** rozlíšiť, či HTTP 403 na `/faq` (zlyhanie TC-14) je chyba webu, alebo len
  ochrana proti automatizovaným nástrojom. Bez tohto overenia sa nedá určiť závažnosť BUG-01.
- **Kroky:** 1.Otvoriť `https://www.pactcoffee.com/` v Chrome. 2. RozbaliÅ¥ menu *ABOUT US*.
  3. Kliknúť na *FAQs*. 4. Zaznamenať, čo sa zobrazí, a uložiť snímku obrazovky.
  5. Skúsiť to isté v režime inkognito.
- **Očakávaný výsledok:** Zobrazí sa stránka s často kladenými otázkami.
- **Ak sa zobrazí chyba 403:** ide o reálnu chybu dostupnosti pre zákazníka (závažnosť vysoká).
  **Ak sa stránka zobrazí normálne:** 403 dostávame len ako automatizovaný nástroj a BUG-01
  sa preklasifikuje na obmedzenie testovateľnosti (závažnosť nízka, ale dôležité zistenie
  pre stratégiu automatizácie).
- **Výsledok behu 13. 12. 2026 (Varvara, Chrome, súkromné okno):** Adresa `/faq` vrátila HTTP 303 (presmerovanie) s
  `Location: https://support.pactcoffee.com/hc/en-us`. V bežnom aj súkromnom okne sa zobrazila stránka
  „Frequently Asked Questions“ (vyhľadávanie, sekcie Account & Billing, Delivery & Returns).
   Dôkazy: evidence/manual-runs/tc-32/TC-32_2026-12-13_faq-page.png, TC-32_2026-12-13_faq-location.png, TC-32_2026-12-13_faq-HTTP-303.png
- **Stav:** PASS

#### TC-33 – Titulky kľúčových stránok *(automatizovaný, Playwright)*
- **Cieľ:** overiť, že sedem kľúčových stránok vracia správny `<title>`. Titulok je
  súčasťou HTML odpovede (nedorenderúva ho JavaScript), takže sa dá overiť už na
  HTTP vrstve. Pre `/coffee-plans/signup` je to **zatiaľ jediná automatizovaná
  kontrola rizika R1**.
- **Kroky:** HTTP GET na `/`, `/coffees`, `/coffees/espresso`, `/coffee-equipment`,
  `/coffee-grinders`, `/contact`, `/coffee-plans/signup`; z odpovede vybrať `<title>`.
- **Očakávaný výsledok:** Titulok sa presne zhoduje s hodnotou zapísanou v
  `automation/http/tests/urls.js`. Tie hodnoty sú odpísané zo skutočných odpovedí
  servera, nie odhadnuté.
- **Výsledok behu 8. 12. 2026:** všetkých 7 titulkov sedí.
- **Stav:** PASS
- **Poznámka k nálezu:** `/contact` má titulok „Contact Us | Pact Coffee | Pact Coffee"
  a `/blog` „… | Pact | Pact Coffee" – názov značky je v titulku zdvojený. Nie je to
  funkčná chyba, ale patrí medzi návrhy na zlepšenie.

### Filtrovanie a výpis produktov (TC-34 – TC-41)

Automatizovaná sada `PC-FILTER` v [automation/ui/PC-FILTER.krecorder](../automation/ui/PC-FILTER.krecorder),
krokové detaily v hárkoch `PC-FIL-2-1` až `PC-FIL-2-8` v [test-cases.xlsm](test-cases.xlsm).
Autor testov: Adam Beňačka, vykonané 5. a 8. 12. 2026.

Na rozdiel od sady `PC-NAV` tieto testy neoverujú len texty a titulky – pomocou
`storeXpathCount` počítajú produkty vo výpise a cez `assertEval` porovnávajú, či
filter naozaj vrátil len to, čo mal. Orákulum je teda odvodené od významu filtra,
nie od konkrétneho obsahu stránky.

> Poznámka: testy `PC-FIL-2-1` až `2-5` otvárajú `/coffee/all`, testy `2-6` až `2-8`
> `/coffees/all`. Obe adresy fungujú a vracajú rovnakú stránku (overené 9. 12. 2026),
> ale pre čitateľnosť by sa mala používať jedna.

#### TC-34 – Filter Decaf zobrazí len bezkofeínové kávy *(automatizovaný, `PC-FIL-2-1`)*
- **Cieľ:** filter Decaf nesmie vo výsledku nechať kávu s kofeínom.
- **Očakávaný výsledok:** Počet zobrazených produktov je väčší než nula a **všetky**
  obsahujú označenie decaf (`pocetPo > 0 && decaf == pocetPo`).
- **Výsledok behu 29. 12. 2026 (Adam Beňačka, Katalon Recorder 7.1.0):** test prešiel v oboch behoch.
- **Stav:** PASS

#### TC-35 – Filter Espresso zobrazí len espresso kávy *(automatizovaný, `PC-FIL-2-2`)*
- **Cieľ:** overiť filter typu prípravy vrátane toho, že výpis sa oproti nefiltrovanému
  stavu naozaj zúžil.
- **Očakávaný výsledok:** Počet po filtrovaní je väčší než nula a menší než počet pred
  filtrovaním; všetky zobrazené produkty sú espresso.
- **Výsledok behu 29. 12. 2026 (Adam Beňačka, Katalon Recorder 7.1.0):** test prešiel v oboch behoch.
- **Stav:** PASS

#### TC-36 – Filter Coffee Pods zobrazí len kapsule *(automatizovaný, `PC-FIL-2-3`)*
- **Očakávaný výsledok:** Všetky produkty sú kapsule a vo výpise nie je ani jedno
  balenie `250g` (`pods == pocetPo && vrecka == 0`).
- **Výsledok behu 29. 12. 2026 (Adam Beňačka, Katalon Recorder 7.1.0):** test prešiel v oboch behoch.
- **Stav:** PASS

#### TC-37 – Filter pôvodu Honduras *(automatizovaný, `PC-FIL-2-4`)*
- **Očakávaný výsledok:** Všetky produkty obsahujú „Honduras" a ani jeden nie je
  Blend, Brazil či Colombia (`honduras == pocetPo && ine == 0`).
- **Výsledok behu 29. 12. 2026 (Adam Beňačka, Katalon Recorder 7.1.0):** test prešiel v oboch behoch.
- **Stav:** PASS

#### TC-38 – Kombinácia filtrov Decaf + Dark *(automatizovaný, `PC-FIL-2-5`)*
- **Cieľ:** overiť, že dva filtre naraz sa kombinujú logickým **a zároveň**, nie
  nahrádzajú. Pokrýva kombináciu, ktorú jednotlivé filtre neodhalia.
- **Očakávaný výsledok:** Po prvom filtri sú všetky produkty decaf; po pridaní filtra
  Dark je výsledok neprázdny, užší než predtým a spĺňa obe podmienky naraz.
- **Výsledok behu 29. 12. 2026 (Adam Beňačka, Katalon Recorder 7.1.0):** test prešiel v oboch behoch.
- **Stav:** PASS

#### TC-39 – Dlaždica kategórie Best Sellers *(automatizovaný, `PC-FIL-2-6`)*
- **Očakávaný výsledok:** Otvorí sa `/coffees/best-sellers`, titulok
  „Bestselling Coffees | Pact Coffee" a vo výpise je aspoň jeden produkt.
- **Výsledok behu 29. 12. 2026 (Adam Beňačka, Katalon Recorder 7.1.0):** test prešiel v oboch behoch.
- **Stav:** PASS

#### TC-40 – Dlaždica Decaf a zhoda počtu produktov s výpisom *(automatizovaný, `PC-FIL-2-7`)*
- **Cieľ:** krížová kontrola konzistencie – počet káv označených ako decaf na stránke
  `/coffees/all` sa má rovnať počtu produktov v kategórii Decaf.
- **Očakávaný výsledok:** `pocet > 0 && decaf == pocet && pocet == ocakavane`,
  teda kategória obsahuje len decaf kávy a je ich rovnako veľa ako vo výpise všetkých káv.
- **Výsledok behu 8. 12. 2026:** **FAIL**
- **Výsledok behu 29. 12. 2026 (Adam Beňačka, Katalon Recorder 7.1.0):** **FAIL** v oboch
  behoch, zlyhalo `assertEval` (`Actual value 'false' did not match 'true'`). Zlyhanie je
  opakovateľné, nejde o nestabilitu testu. Log v [evidence/automation-runs/](../evidence/automation-runs/).
- **Zistené k 9. 12. 2026:** titulok `/coffees/decaf` je „Decaf Coffee | Pact Coffee",
  teda presne ten, ktorý test očakáva – krok `assertTitle` nie je príčinou zlyhania.
  Zlyhalo až záverečné `assertEval`, teda porovnanie počtov.
- **Zistené 29. 12. 2026 (ručné prepočítanie, Adam Beňačka):** `/coffees/all` obsahuje
  6 decaf káv, kategória `/coffees/decaf` len 4. Chýbajú dve sezónne vianočné decaf
  kávy, ktoré sú vo výpise všetkých káv, ale nie v kategórii Decaf. Test teda správne
  odhalil nekonzistenciu výpisov – nejde o chybu testu.
- **Stav:** **FAIL** → [BUG-02](test-report.md#2-nájdené-problémy)

#### TC-41 – Otvorenie detailu produktu zo zoznamu *(automatizovaný, `PC-FIL-2-8`)*
- **Cieľ:** prechod zo zoznamu produktov na detail (stavový prechod zoznam → detail).
- **Očakávaný výsledok:** Prvý produkt vo výpise je „House Coffee"; po kliknutí sa
  otvorí `/coffees/house-coffee` s nadpisom a titulkom „House Coffee | Pact Coffee".
- **Výsledok behu 29. 12. 2026 (Adam Beňačka, Katalon Recorder 7.1.0):** test prešiel v oboch behoch.
- **Stav:** PASS
