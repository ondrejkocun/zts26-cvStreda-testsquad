# Exploratívne testovanie – Pact Coffee

## Charta 1 – Navigácia a odkazy

- **Cieľ:** preskúmať hlavné menu a pätičku a nájsť odkazy, ktoré vedú inam, než sľubujú.
- **Oblasť:** `https://www.pactcoffee.com/` – menu, pätička, kategórie
- **Časový limit:** 30 minút
- **Tester:** _(doplniť)_ · **Dátum:** _(doplniť)_

### Nápady na preskúmanie

- Veľkosť písmen v URL – pätička odkazuje na `/Blog`, menu na `/blog`.
- Relatívny odkaz „FIND YOUR COFFEE" (`quiz/flavour/get-started` bez úvodnej lomky)
  otvorený z vnorenej stránky, napr. z `/coffees`.
- Odkazy vedúce mimo doménu (`business.pactcoffee.com`, `support.pactcoffee.com`) –
  otvárajú sa v novom okne?
- Sezónne stránky (`/christmas/*`) po skončení sezóny.
- Správanie menu pri úzkom okne / na mobile.

### Zistenia

| # | Čo som robil | Čo som pozoroval | Problém? | Dôkaz |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |

## Charta 2 – Sprievodca predplatným

- **Cieľ:** preskúmať, ako sprievodca reaguje na neštandardný postup používateľa.
- **Oblasť:** `/coffee-plans/signup`
- **Časový limit:** 30 minút
- **Obmedzenie:** sprievodca sa nikdy nedokončí do objednávky.
- **Tester:** Karolína · **Dátum:** 26. 12. 2026

### Nápady na preskúmanie

- Tlačidlo späť a dopredu v prehliadači medzi krokmi.
- Priame otvorenie neskoršieho kroku (`/step-3`) bez predchádzajúcich.
- Obnovenie stránky uprostred sprievodcu – zostanú voľby zachované?
- Dva kroky sprievodcu otvorené v dvoch kartách naraz.
- Zľavový kód v URL s neplatnou hodnotou.
- Zmena jazyka / regiónu prehliadača.


### Zistenia

| # | Čo som robila                                                             | Čo som pozorovala                                                              | Problém? | Dôkaz |
|---|---------------------------------------------------------------------------|--------------------------------------------------------------------------------|---|---|
| 1 | Obnovila som stránku uprostred sprievodcu                                 | E-mail a heslo v pokladni sa vymazali                                          | Nie (bežné správanie) | – |
| 2 | Späť a dopredu medzi krokmi                                               | Zobrazili sa správne kroky                                                     | Nie | – |
| 3 | Dve karty checkout s rôznymi voľbami (Decaf / Regular), obnovila som prvú | Prvá karta prevzala novšiu voľbu (Regular)                                     | Možný: karty sa prepisujú | – |
| 4 | Zadala som `abc!#%` do poľa pre zľavový kód                               | Technická chyba „No route matches: vouchers/…“                                 | Áno | evidence/manual-runs/tc-26/TC-26_2026-12-26_chyba-v-poli.png |
| 5 | Otvorila som `step-1?voucher=abc!#%`                                      | Stránka sa nenačítala, zostala len hlavička                                    | Áno | evidence/manual-runs/tc-26/TC-26_2026-12-26_prazdna-stranka.png |
| 6 | Otvorila som priamo `/step-3` v novom okne                                | Po krátkom načítaní presmerovalo na krok 1, voľba mletej kávy zostala označená | Nie | – |
| 7 | Po návšteve pokladne som sa vrátila na niektorý krok a obnovila stránku   | Presmerovalo ma to späť do pokladne                                            | Možný: po obnovení nezostanem na kroku, ktorý upravujem | – |

## Otázky a ďalšie kroky

- Majú sa voľby v dvoch kartách navzájom prepisovať?
