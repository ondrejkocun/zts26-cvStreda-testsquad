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

### Nápady na preskúmanie

- Tlačidlo späť a dopredu v prehliadači medzi krokmi.
- Priame otvorenie neskoršieho kroku (`/step-3`) bez predchádzajúcich.
- Obnovenie stránky uprostred sprievodcu – zostanú voľby zachované?
- Dva kroky sprievodcu otvorené v dvoch kartách naraz.
- Zľavový kód v URL s neplatnou hodnotou.
- Zmena jazyka / regiónu prehliadača.

### Zistenia

| # | Čo som robil | Čo som pozoroval | Problém? | Dôkaz |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |

## Otázky a ďalšie kroky

-
