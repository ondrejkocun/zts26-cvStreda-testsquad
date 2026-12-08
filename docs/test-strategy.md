# Testovacia stratégia – Pact Coffee

- **Testovaný systém:** verejný e-shop Pact Coffee, `https://www.pactcoffee.com/`
- **Typ systému:** produkčná webová aplikácia tretej strany (UK predajca kávy a predplatného)
- **Tím:** cvStreda / testsquad (zloženie v [team.md](team.md))
- **Dokument verzia:** v1, 8. 12. 2026

## 1 Charakteristika projektu a testovanej funkcionality

Pact Coffee je e-shop s kávou, ktorého hlavným obchodným tokom je **predplatné kávy
(Subscribe & Save)** a predaj jednorazových produktov (káva, vybavenie, vianočný sortiment).
Zákazník sa na web dostane cez vyhľadávač alebo reklamu, prechádza kategóriami cez
hlavné menu a buď si kúpi produkt, alebo spustí sprievodcu vytvorením kávového plánu.

Testujeme **verejne dostupnú časť webu pred objednávkou** – teda tú časť cesty zákazníka,
ktorá rozhoduje o tom, či sa k produktu vôbec dostane: súhlas s cookies, navigáciu,
kategórie produktov, pätičku a vstup do sprievodcu predplatným.

### Prečo tento projekt

Pôvodné cvičenia (cv01–cv04) sme robili na demo aplikácii ParaBank; tieto výstupy sú
zachované v [docs/archive/parabank/](archive/parabank/). Pre semestrálnu prácu sme prešli
na Pact Coffee, pretože:

- ide o reálny systém s reálnym obchodným tokom, nie o cvičnú aplikáciu,
- web je dostatočne rozsiahly na zmysluplné ohraničenie rozsahu,
- dá sa spoľahlivo automatizovať na úrovni UI aj HTTP odpovedí.

## 2 Rozsah testovania

### 2.1 V rozsahu (in scope)

| # | Oblasť | Čo konkrétne overujeme |
|---|---|---|
| 1 | Súhlas s cookies | zobrazenie lišty, Accept all, Manage Cookies, pretrvanie súhlasu |
| 2 | Hlavná navigácia | rozbaľovacie menu Browse Coffees, Shop Christmas, Equipment, About us |
| 3 | Kategórie produktov | správna URL, titulok stránky a nadpis H1 cieľovej stránky |
| 4 | Pätička | dostupnosť odkazov (HTTP 200), správnosť cieľov |
| 5 | Sprievodca predplatným | vstup do `/coffee-plans/signup`, prechody medzi krokmi, správanie tlačidla späť |
| 6 | Zľavový kód v URL | parameter `?voucher=` – platná, neplatná a prázdna hodnota |
| 7 | Chybové stavy | neexistujúca URL (404), presmerovanie HTTP → HTTPS |

### 2.2 Mimo rozsahu (out of scope) a prečo

| Oblasť | Dôvod vylúčenia |
|---|---|
| Pokladňa a platba | ide o produkčný e-shop; test by znamenal reálnu objednávku a reálnu platbu |
| Registrácia a prihlásenie | nemáme testovací účet a nechceme zakladať reálne zákaznícke konto |
| Odoslanie kontaktného formulára | vytvorilo by reálnu požiadavku na zákaznícku podporu |
| Prihlásenie na newsletter | vyžaduje reálnu e-mailovú adresu, ide o osobný údaj |
| Výkonnostné a záťažové testy | cudzia produkčná infraštruktúra – záťaž by bola neetická a mohla by byť vyhodnotená ako útok |
| Subdoména `business.pactcoffee.com` (Wholesale) | samostatná aplikácia, vlastný rozsah |
| Bezpečnostné testovanie (injektáže, skenovanie) | nemáme povolenie vlastníka systému |
| Mobilné aplikácie | predmetom je web |

### 2.3 Etické obmedzenia a pravidlá práce so systémom

Testujeme cudzí produkčný systém, preto platí:

- **žiadne objednávky, platby ani registrácie,**
- **žiadne odosielanie formulárov,** ktoré vytvárajú reálnu požiadavku alebo e-mail,
- automatizované testy bežia **sekvenčne a len na vyžiadanie**, nie v slučke a nie paralelne,
- neskúšame injektáže ani iné bezpečnostné techniky,
- v repozitári nie sú žiadne prihlasovacie údaje ani osobné údaje.

## 3 Analýza rizík

P = pravdepodobnosť, D = dopad (nízky / stredný / vysoký). Úroveň = P × D.

### 3.1 Produktové riziká

| ID | Riziko | P | D | Úroveň | TOP |
|---|---|---|---|---|---|
| R1 | Sprievodca predplatným sa nespustí alebo sa zasekne medzi krokmi | stredná | vysoký | 🔴 kritické | ⭐ 1 |
| R2 | Nefunkčná položka v hlavnom menu – zákazník sa nedostane ku kategórii | stredná | vysoký | 🟠 vysoké | ⭐ 2 |
| R3 | Cookie lišta nerešpektuje voľbu používateľa (GDPR) | nízka | vysoký | 🟠 vysoké | ⭐ 3 |
| R4 | Zľavový kód v URL sa neuplatní alebo sa uplatní nesprávne | stredná | stredný | 🟡 stredné | |
| R5 | Nefunkčné odkazy v pätičke (napr. nesprávna veľkosť písmen v URL) | vysoká | nízky | 🟡 stredné | |
| R6 | Sezónna stránka (Christmas / Advent) zmizne alebo zmení obsah | vysoká | stredný | 🟠 vysoké | |
| R7 | Výpis produktov v kategórii sa nenačíta (JS) | nízka | vysoký | 🟡 stredné | |
| R8 | Neexistujúca URL nevráti použiteľnú 404 stránku | stredná | nízky | 🟢 nízke | |

**Zdôvodnenie TOP 3**

1. **R1 – sprievodca predplatným** je hlavný konverzný tok celého webu. Ak zlyhá, zákazník
   neuzavrie predplatné a firma príde o opakovaný príjem, nie o jednu objednávku.
2. **R2 – hlavné menu** je vstupná brána ku všetkým kategóriám. Chyba je síce ľahko
   opraviteľná, ale kým trvá, časť sortimentu je prakticky neviditeľná.
3. **R3 – cookie lišta** má nízku pravdepodobnosť, ale právny dopad (GDPR) a poškodenie
   dôveryhodnosti značky, čo je ťažšie napraviteľné než funkčná chyba.

### 3.2 Riziká samotného testovania (projektové)

| ID | Riziko | Opatrenie |
|---|---|---|
| T1 | Sezónny obsah (Vianoce, advent) po sviatkoch zmizne → testy spadnú počas obhajoby | sezónne kontroly držíme v samostatnej sade, ktorú vieme vypnúť; pred obhajobou sadu prebehneme |
| T2 | Krehké XPath lokátory z nahrávača sa rozpadnú pri zmene stránky | postupne nahrádzame lokátormi podľa textu / ID |
| T3 | Web je cudzí a môže sa kedykoľvek zmeniť (A/B testy, Wingify/VWO) | ku každému behu evidujeme dátum a prehliadač; zlyhanie najprv overíme manuálne |
| T4 | Cookie lišta blokuje prvky a spôsobuje náhodné zlyhania | každý automatizovaný test začína odbavením cookie lišty |
| T5 | Obmedzenie prístupu zo strany webu pri častom spúšťaní | testy spúšťame sekvenčne a len keď treba |

## 4 Testovacia stratégia

### 4.1 Čo testujeme manuálne

| Oblasť | Prečo manuálne |
|---|---|
| Správanie cookie lišty vrátane Manage Cookies | vyžaduje kontrolu reálne uložených cookies v DevTools |
| Exploratívne testovanie navigácie a sprievodcu | hľadáme neznáme, nie potvrdzujeme známe |
| Vizuálna kontrola kategórií a sezónnych stránok | obsah sa mení, automat by len zvyšoval údržbu |
| Správanie tlačidla späť v sprievodcovi | jednorazový scenár, automatizácia sa nevyplatí |

### 4.2 Čo automatizujeme

| Vrstva | Nástroj | Čo pokrýva | Prečo práve to |
|---|---|---|---|
| **UI / E2E** | Katalon Recorder (Chrome) | 7 navigačných tokov cez menu + kontrola titulkov a nadpisov | ide o regresné kontroly, ktoré sa opakujú pri každej zmene webu; tím nástroj ovláda z cv06/cv07 |
| **HTTP / odpovede** | Playwright (`request` API), Node.js | dostupnosť všetkých URL z menu a pätičky, stavové kódy, presmerovanie HTTP → HTTPS | rýchle, úplne stabilné, nezávislé od vzhľadu stránky; odhalí nefunkčné odkazy, ktoré UI test prehliadne |

### 4.3 Prečo nerobíme API vrstvu

Pact Coffee neposkytuje verejné zdokumentované API. Jediné volania, ktoré by sa dali
testovať, sú interné endpointy e-shopu určené pre jeho vlastný frontend – ich testovanie
by bolo zásahom do cudzieho produkčného systému bez povolenia a očakávané správanie by
sme nevedeli oprieť o žiadnu špecifikáciu. Namiesto umelej API vrstvy sme preto zvolili
**HTTP vrstvu nad verejnými stránkami**, ktorá je legitímna, stabilná a prináša reálnu
informáciu o dostupnosti odkazov.

### 4.4 Techniky návrhu testov

| Technika | Kde je použitá | Dokument |
|---|---|---|
| Ekvivalenčné triedy a hraničné hodnoty | hodnoty parametra `?voucher=`, voľby v sprievodcovi | [design/equivalence-bva.md](design/equivalence-bva.md) |
| Rozhodovacia tabuľka | voľby v cookie lište → ktoré kategórie cookies sa nastavia | [design/decision-table.md](design/decision-table.md) |
| Stavové prechody | stavy súhlasu s cookies a kroky sprievodcu predplatným | [design/state-model.md](design/state-model.md) |
| Odhadovanie chýb / exploratívne testovanie | veľkosť písmen v URL, relatívne odkazy, priamy vstup do kroku 3 | [design/exploratory-notes.md](design/exploratory-notes.md) |

## 5 Kritériá

### 5.1 Vstupné kritériá

- web je dostupný (HTTP 200 na domovskej stránke),
- Chrome s doplnkom Katalon Recorder je nainštalovaný,
- Node.js a Playwright sú nainštalované (`npm ci` v `automation/http`).

### 5.2 Výstupné kritériá

- všetkých 20+ navrhnutých testovacích prípadov má zaznamenaný stav
  (PASS / FAIL / BLOCKED / NOT RUN) s dátumom behu,
- všetky automatizované testy bežia opakovane s rovnakým výsledkom,
- každé zlyhanie má dôkaz v [evidence/](../evidence/),
- je vydané QA stanovisko GO / GO WITH RISK / NO-GO v [test-report.md](test-report.md).

## 6 Prostredie

| Položka | Hodnota |
|---|---|
| Prehliadač | Google Chrome (verziu zapisujeme ku každému behu) |
| UI nástroj | Katalon Recorder |
| HTTP nástroj | Node.js + Playwright |
| OS | Windows 11 |
| Testovacie dáta | žiadne osobné údaje; jediná vstupná hodnota je zľavový kód v URL |
