# Poznámky na obhajobu

Obhajoba trvá približne 15 minút a má charakter QA/code review. Otázky môžu smerovať
na **ktoréhokoľvek** člena tímu, nielen na toho, kto práve hovorí.

## 1 Scenár (15 minút)

| Čas | Bod | Kto | Čo povedať |
|---|---|---|---|
| 0–2 min | Systém a rozsah | Ondrej | Pact Coffee je verejný e-shop s kávou a predplatným. Testujeme verejnú časť pred objednávkou: cookies, navigáciu, kategórie, pätičku a vstup do sprievodcu predplatným. |
| 2–4 min | Riziká | Ondrej | TOP 3: sprievodca predplatným (hlavný konverzný tok), hlavné menu (brána ku všetkým kategóriám), cookie lišta (GDPR). |
| 4–6 min | Štruktúra testov a techniky | Karolína | 41 testovacích prípadov, 5 techník: ekvivalenčné triedy, hraničné hodnoty, rozhodovacia tabuľka, stavové prechody, odhadovanie chýb. Ukázať `docs/test-cases.md` a jeden dokument z `docs/design/`. |
| 6–9 min | Automatizácia naživo | Tomáš | `cd automation/http && npm test` – beží ~14 s, 52 kontrol. Vysvetliť, prečo HTTP vrstva a nie API. |
| 9–11 min | Jeden PASS a jeden problém | Varvara | PASS: všetkých 22 odkazov v pätičke. Problém: BUG-01 (`/faq` vracia 403) a ako sme ho analyzovali. |
| 11–13 min | UI vrstva | Adam | Katalon Recorder, dve sady: `PC-NAV` (7 navigačných) a `PC-FILTER` (8 testov filtrovania s počítaním produktov). Ukázať rozdiel medzi overením textu a overením logiky filtra. |
| 13–15 min | Čo sme netestovali a QA stanovisko | Ondrej | Mimo rozsahu a dôvody, potom GO / GO WITH RISK / NO-GO a najväčšie zostávajúce riziko. |

## 2 Pripravené odpovede na pravdepodobné otázky

### „Prečo ste netestovali pokladňu a platbu?"

Pact Coffee je **cudzí produkčný e-shop**, nie testovacie prostredie. Dokončenie
objednávky by znamenalo reálnu platbu a reálnu dodávku. Rovnako sme neodosielali
kontaktný formulár (vznikol by skutočný tiket pre podporu) ani newsletter (vyžaduje
reálnu e-mailovú adresu). Je to vedomé rozhodnutie zapísané v stratégii, nie
opomenutie – a je to zároveň najväčšie obmedzenie nášho rozsahu.

### „Prečo nemáte API vrstvu?"

Web nemá verejné zdokumentované API. Jediné, čo by sa dalo volať, sú interné endpointy
určené pre jeho vlastný frontend – nemáme k nim špecifikáciu, takže by sme nevedeli
odvodiť očakávané správanie, a ich testovanie na cudzom produkčnom systéme by bolo
zásahom bez povolenia. Namiesto umelej API vrstvy sme zvolili **HTTP vrstvu nad
verejnými stránkami**: kontroluje stavové kódy, presmerovania a titulky.

### „Prečo Katalon Recorder a nie Selenium alebo Playwright na UI?"

Katalon Recorder sme používali na cvičeniach a tím ho ovláda; na nahratie navigačných
tokov je rýchly. Playwright sme použili na HTTP vrstvu, kde sa oplatí kód. Cieľom
nebolo použiť čo najviac nástrojov, ale dva prístupy, ktoré sa dopĺňajú: UI vidí to,
čo vidí zákazník, HTTP vrstva odhalí nefunkčný odkaz nezávisle od vzhľadu stránky.

### „Čo je BUG-01 a prečo nemá určenú závažnosť?"

Adresa `/faq` z menu ABOUT US vracia HTTP 403, zatiaľ čo zvyšných 19 adries z toho
istého menu vracia 200. Zopakovalo sa to pri každom behu. Sú dve možné príčiny:
buď je stránka naozaj nedostupná (vysoká závažnosť), alebo web vracia 403 len
automatizovaným nástrojom (nízka závažnosť, ale obmedzenie testovateľnosti).
Rozlíšiť ich vie test TC-32 – otvorenie stránky v bežnom prehliadači.
**Zámerne sme to neskúšali obísť** podvrhnutím hlavičky prehliadača; to by bolo
obchádzanie ochrany cudzieho systému.

### „Ako viete, že vaše automatizované testy sú stabilné?"

HTTP sadu sme spustili trikrát a Playwright má nastavené jedno automatické opakovanie.
Výsledok bol zakaždým identický vrátane zlyhania `/faq`. Logy z behov sú
v `evidence/automation-runs/`.

### „Odkiaľ máte očakávané výsledky?"

Z toho, čo systém sám deklaruje: texty cookie lišty a Cookie Policy, inzerovaná zľava
25 % pri odkaze s `?voucher=subscribe25`, štruktúra menu a pätičky, skutočné titulky
stránok odpísané z odpovedí servera. Tam, kde sme hodnoty nemali overené, je
testovací prípad označený poznámkou „Pred vykonaním overiť" a nie je vykonaný.

### „Prečo ste zmenili projekt z ParaBank na Pact Coffee?"

Cvičenia sme robili na ParaBank a tieto výstupy sú zachované v
`docs/archive/parabank/`. Pre semestrálnu prácu sme chceli reálny systém s reálnym
obchodným tokom. Znamenalo to prerobiť analýzu rizík a techniky návrhu pre nový systém.

### „Prečo ste do filtrov išli cez počítanie produktov?"

Navigačná sada `PC-NAV` overuje len to, že sa zobrazí správny text a titulok. To
nepovie nič o tom, či filter naozaj funguje. V sade `PC-FILTER` preto počítame
produkty vo výpise a overujeme, že po zapnutí filtra **všetky** zodpovedajú
kritériu a že výsledok nie je prázdny. Takto napísaný test nezostarne, keď
Pact Coffee zmení sortiment.

### „Čo je najväčšie zostávajúce riziko?"

**R3 – cookie lišta a súhlas s cookies.** Je to jediná oblasť, kde zlyhanie znamená
právny problém (GDPR), a nemáme na ňu ani jeden vykonaný test. Hneď za ňou je
dokončenie sprievodcu predplatným (R1): vieme, že sa otvorí (TC-15, TC-33), ale nie,
že sa ním dá prejsť – kroky sprievodcu sa renderujú JavaScriptom, takže ich HTTP
vrstva neuvidí.

### „Prečo je toľko testov NOT RUN?"

_(Odpovedať podľa skutočného stavu v deň obhajoby. Ak niečo nie je vykonané, povedať to
rovno aj s dôvodom – vymyslený výsledok je horší než priznané NOT RUN.)_

## 3 Technická príprava pred obhajobou

- [ ] Kontrolný beh HTTP sady (`npm test`) – ak padne viac než `/faq`, zistiť prečo
- [ ] Kontrolný beh Katalon sady – **pozor na vianočný obsah**, po sezóne `PC-NAV-1-5`
      spadne; vtedy sa označí ako BLOCKED, nie FAIL, a treba to vedieť vysvetliť
- [ ] Chrome s nainštalovaným Katalon Recorderom a načítaným súborom
- [ ] Vymazané cookies pre `pactcoffee.com` (inak nepôjde `PC-NAV-1-1`)
- [ ] Otvorené `docs/test-cases.md`, `docs/test-strategy.md` a `docs/test-report.md`
- [ ] Internet overený – testujeme živý web
