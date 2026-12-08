# Rozhodovacia tabuľka – súhlas s cookies

Cookie lišta (CookieScript) ponúka kategórie **Strictly necessary**, **Performance**,
**Targeting** a **Functionality**; nevyhnutné cookies sa nedajú vypnúť.

**Orákulum:** správanie vychádza z textu samotnej lišty („Strictly necessary cookies
allow core website functionality… The website cannot be used properly without strictly
necessary cookies") a z Cookie Policy webu – teda z deklarácie systému, nie z odhadu.

## Podmienky a akcie

| | R1 | R2 | R3 | R4 | R5 |
|---|---|---|---|---|---|
| **C1** Používateľ klikol „Accept all" | A | N | N | N | N |
| **C2** Používateľ klikol „Save & Close" po úprave volieb | – | A | A | A | N |
| **C3** Zapnutá kategória Performance | – | A | N | N | – |
| **C4** Zapnutá kategória Targeting | – | A | N | A | – |
| **A1** Lišta sa skryje | ÁNO | ÁNO | ÁNO | ÁNO | NIE |
| **A2** Nastavia sa nevyhnutné cookies | ÁNO | ÁNO | ÁNO | ÁNO | ÁNO |
| **A3** Nastavia sa analytické cookies (napr. `_vwo_uuid`, `_vis_opt_s`) | ÁNO | ÁNO | NIE | NIE | NIE |
| **A4** Nastavia sa reklamné cookies (napr. `_tt_enable_cookie`, `_pinterest_ct_ua`) | ÁNO | ÁNO | NIE | ÁNO | NIE |
| **A5** Voľba pretrvá po obnovení stránky | ÁNO | ÁNO | ÁNO | ÁNO | NIE |

Legenda: `A` – áno, `N` – nie, `–` – na hodnote nezáleží.

## Pokrytie pravidiel testami

| Pravidlo | Situácia | Testovací prípad |
|---|---|---|
| R1 | Accept all | [TC-02](../test-cases.md), [TC-03](../test-cases.md) |
| R2 | Vlastný výber – všetko zapnuté | TC-04 |
| R3 | Vlastný výber – len nevyhnutné | TC-05 |
| R4 | Vlastný výber – len reklamné | TC-06 |
| R5 | Žiadna voľba, len obnovenie stránky | TC-07 |

## Poznámka k overeniu

Nastavené cookies sa kontrolujú v Chrome DevTools → Application → Cookies pre doménu
`.pactcoffee.com`. Pred každým testom treba cookies pre doménu vymazať, inak sa lišta
nezobrazí a test je neplatný.
