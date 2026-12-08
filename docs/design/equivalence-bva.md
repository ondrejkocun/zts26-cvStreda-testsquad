# Ekvivalenčné triedy a hraničné hodnoty – Pact Coffee

## 1 Vstup: zľavový kód v URL (`?voucher=`)

Web sám používa odkaz `/coffee-plans/signup/step-1?voucher=subscribe25`
(tlačidlo „Get 25% off" na domovskej stránke), takže parameter je súčasťou
oficiálneho obchodného toku a môžeme ho testovať bez objednávky.

**Orákulum:** očakávané správanie vychádza z toho, čo web sám deklaruje –
odkaz s `voucher=subscribe25` má podľa textu na domovskej stránke zobraziť
zľavu 25 % na dve objednávky. Pre ostatné hodnoty platí, že systém nesmie
zľavu uplatniť a nesmie skončiť chybovou stránkou.

| ID | Trieda | Príklad vstupu | Typ | Očakávané správanie |
|---|---|---|---|---|
| EC1 | Platný existujúci kód | `subscribe25` | platná | Sprievodca sa načíta a zobrazí zľavu 25 % |
| EC2 | Neexistujúci kód | `neexistujuci123` | neplatná | Sprievodca sa načíta v štandardnej cene, zľava sa neuplatní |
| EC3 | Prázdna hodnota | `?voucher=` | neplatná | Sprievodca sa načíta v štandardnej cene, bez chybovej hlášky |
| EC4 | Kód s neplatnými znakmi | `abc!#%` | neplatná | Zľava sa neuplatní, stránka sa nerozbije (žiadna 500) |
| EC5 | Parameter úplne chýba | `/coffee-plans/signup/step-1` | platná (referenčná) | Štandardná cena – referenčný stav pre porovnanie |

### Hraničné hodnoty – dĺžka kódu

| ID | Hodnota | Hranica | Očakávané správanie |
|---|---|---|---|
| BVA1 | `` (0 znakov) | dolná hranica | štandardná cena, bez chyby |
| BVA2 | `a` (1 znak) | tesne nad dolnou hranicou | zľava sa neuplatní, bez chyby |
| BVA3 | reťazec 255 znakov | horná praktická hranica | zľava sa neuplatní, stránka sa načíta |

> **Pozor:** dĺžkové hranice nemáme zo špecifikácie – sú to **praktické hranice** zvolené tímom.
> Pri vyhodnotení posudzujeme len to, či systém zostane funkčný, nie konkrétnu hlášku.

## 2 Vstup: voľby v sprievodcovi predplatným

> **Pred vykonaním overiť v kroku 1 sprievodcu**, aké hodnoty sú reálne ponúkané
> (počet balení na dodávku, frekvencia dodania). Nižšie uvedené triedy sú návrh,
> ktorý tím pred behom doplní podľa skutočnej ponuky systému – očakávaný výsledok
> nesmie vychádzať z odhadu, ale z toho, čo sprievodca ponúka.

| ID | Trieda / hranica | Očakávané správanie |
|---|---|---|
| EC6 | Minimálny ponúkaný počet balení | voľba sa dá vybrať, cena sa prepočíta |
| EC7 | Maximálny ponúkaný počet balení | voľba sa dá vybrať, cena sa prepočíta |
| EC8 | Najkratšia ponúkaná frekvencia dodania | voľba sa dá vybrať a prenesie sa do ďalšieho kroku |
| EC9 | Najdlhšia ponúkaná frekvencia dodania | voľba sa dá vybrať a prenesie sa do ďalšieho kroku |

## 3 Vstup: cesta v URL (trieda platných a neplatných stránok)

| ID | Trieda | Príklad | Očakávané správanie |
|---|---|---|---|
| EC10 | Existujúca kategória | `/coffees/espresso` | HTTP 200, H1 „Espresso Coffees" |
| EC11 | Existujúca stránka inou veľkosťou písmen | `/Blog` | HTTP 200 alebo presmerovanie na `/blog`, nie 404 |
| EC12 | Neexistujúca cesta | `/neexistujuca-stranka-zts` | HTTP 404 s použiteľnou stránkou a navigáciou |
| EC13 | Nezabezpečený protokol | `http://www.pactcoffee.com/` | presmerovanie na `https://` |
