# Stavové modely – Pact Coffee

## 1 Súhlas s cookies

### Stavy

- **C0** – návštevník bez uloženej voľby (lišta je zobrazená)
- **C1** – súhlas so všetkým (Accept all)
- **C2** – vlastný výber uložený cez Save & Close
- **C3** – voľba vymazaná (cookies zmazané v prehliadači)

```mermaid
stateDiagram-v2
    [*] --> C0
    C0 --> C1: Accept all
    C0 --> C2: Manage Cookies + Save & Close
    C0 --> C0: Obnovenie stránky bez voľby
    C1 --> C1: Obnovenie stránky / prechod na inú stránku
    C2 --> C2: Obnovenie stránky / prechod na inú stránku
    C1 --> C3: Vymazanie cookies
    C2 --> C3: Vymazanie cookies
    C3 --> C0: Opätovné otvorenie webu
```

### Prechody

| ID | Z | Udalosť | Očakávaný nový stav a správanie |
|---|---|---|---|
| P1 | C0 | Accept all | C1 – lišta zmizne, nastavia sa všetky kategórie cookies |
| P2 | C0 | Manage Cookies + Save & Close | C2 – lišta zmizne, nastavia sa len zvolené kategórie |
| P3 | C0 | Obnovenie stránky bez voľby | C0 – lišta sa zobrazí znova |
| P4 | C1 | Prechod na inú stránku | C1 – lišta sa už nezobrazí |
| P5 | C2 | Obnovenie stránky | C2 – voľba zostáva zachovaná |
| P6 | C1/C2 | Vymazanie cookies a nové otvorenie | C0 – lišta sa zobrazí znova |

## 2 Sprievodca predplatným (Subscribe & Save)

### Stavy

- **S0** – používateľ mimo sprievodcu (ľubovoľná stránka webu)
- **S1** – krok 1 sprievodcu (`/coffee-plans/signup`, otázka „How would you like your coffee?")
- **S2** – ďalší krok sprievodcu po voľbe (napr. výber kávy)
- **S3** – pokročilý krok sprievodcu (`.../step-3`)

```mermaid
stateDiagram-v2
    [*] --> S0
    S0 --> S1: Kliknutie na Subscribe & Save
    S1 --> S2: Voľba "I want whole beans" / "I want ground coffee"
    S2 --> S1: Tlačidlo späť v prehliadači
    S2 --> S3: Pokračovanie ďalším krokom
    S0 --> S1: Priame otvorenie /step-3 bez predchádzajúcich krokov
    S1 --> S0: Kliknutie na logo Pact
```

### Prechody

| ID | Z | Udalosť | Očakávaný nový stav a správanie |
|---|---|---|---|
| P7 | S0 | Kliknutie na **Subscribe & Save** | S1 – zobrazí sa otázka „How would you like your coffee?" s voľbami whole beans / ground coffee |
| P8 | S1 | Voľba typu kávy | S2 – sprievodca pokračuje ďalším krokom, voľba zostáva zapamätaná |
| P9 | S2 | Tlačidlo **späť** v prehliadači | S1 – vráti sa predchádzajúci krok, nie prázdna stránka ani chyba |
| P10 | S0 | Priame otvorenie `/coffee-plans/signup/step-3` | S1 alebo použiteľný krok – sprievodca nesmie skončiť prázdnou stránkou ani chybou |
| P11 | S1 | Kliknutie na logo Pact | S0 – návrat na domovskú stránku |

> **Pozor:** počet a poradie krokov sprievodcu treba **overiť priamo v systéme** pred vykonaním
> testov; model vychádza z nahratého toku PC-NAV-1-7 a z odkazov, ktoré web používa.

## Pokrytie prechodov testami

| Prechod | Testovací prípad |
|---|---|
| P1, P4 | TC-02, TC-03 |
| P2, P5 | TC-04, TC-05, TC-06 |
| P3 | TC-07 |
| P6 | TC-08 |
| P7 | TC-15 (PC-NAV-1-7) |
| P8 | TC-20 |
| P9 | TC-21 |
| P10 | TC-22 |
| P11 | TC-11 (PC-NAV-1-3) |
