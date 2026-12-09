# Automatizované testy

Dve odlišné vrstvy, obe automatizované:

| Zložka | Vrstva | Nástroj | Testy | Pokrýva |
|---|---|---|---|---|
| [ui/](ui/) | UI / E2E | Katalon Recorder (Chrome) | 7 (`PC-NAV-1-1` … `PC-NAV-1-7`) | cookie lišta, navigácia v menu, vstup do sprievodcu predplatným |
| [ui/](ui/) | UI / E2E | Katalon Recorder (Chrome) | 8 (`PC-FIL-2-1` … `PC-FIL-2-8`) | filtre produktov, dlaždice kategórií, detail produktu |
| [http/](http/) | HTTP / odpovede | Playwright (Node.js) | 6 skupín, 52 kontrol | dostupnosť URL z menu a pätičky, veľkosť písmen v URL, presmerovanie HTTP→HTTPS, 404, titulky stránok |

Postup spustenia je v [README repozitára](../README.md#spustenie-automatizovaných-testov).

## Prečo práve tieto vrstvy

- **UI/E2E** overuje cestu zákazníka tak, ako ju prechádza človek – kliknutie v menu,
  načítanie kategórie, zobrazenie správneho nadpisu. Tu sa prejavia chyby, ktoré HTTP
  kontrola nevidí (napr. menu sa nerozbalí, hoci cieľová URL funguje).
- **HTTP vrstva** je rýchla a úplne stabilná: nezávisí od vzhľadu stránky, takže
  odhalí nefunkčný odkaz aj vtedy, keď sa dizajn zmenil. Jedným behom skontroluje
  všetky odkazy v menu a pätičke, čo by manuálne trvalo desiatky minút.
- **API vrstvu nerobíme** – web nemá verejné zdokumentované API a testovanie interných
  endpointov cudzieho produkčného systému by bolo bez povolenia neprípustné.
  Zdôvodnenie je v [test-strategy.md, kap. 4.3](../docs/test-strategy.md#43-prečo-nerobíme-api-vrstvu).

## Známe obmedzenia stability

- `PC-NAV-1-5` overuje **sezónny vianočný obsah**. Po sezóne sa test označí ako
  `BLOCKED`, nie `FAIL`.
- Nahraté XPath lokátory typu `div/div/div[2]/...` sú krehké; pri zlyhaní treba najprv
  overiť manuálne, či ide o chybu webu alebo o zmenu štruktúry stránky.

## Úpravy nahratých UI testov (8. 12. 2026)

Súbor `ui/PC-NAV.krecorder` prešiel týmito zmenami oproti pôvodnej nahrávke.
**Všetky treba overiť prvým behom v Katalon Recorderi.**

| Zmena | Dôvod |
|---|---|
| Odstránených 5 krokov `open chrome://newtab/` a `open https://www.google.com/` | nahrávací šum, s testovaným systémom nesúvisia |
| Štyri testy začínali na `https://www.pactcoffee.com/christmas-a`, teraz začínajú na domovskej stránke | `/christmas-a` je vianočná kampaňová stránka; po sezóne by spadli 4 zo 7 testov, hoci Vianoce netestujú (riziko T1) |

### Čo ešte zostáva opraviť

- V `PC-NAV-1-2`, `PC-NAV-1-6` a `PC-NAV-1-7` je po kliknutí v menu ešte krok
  `open <URL>` priamo na cieľovú stránku. Test tým **obchádza presne tú navigáciu,
  ktorú má overiť** – treba nahradiť reálnym kliknutím.
- Lokátory typu `xpath=//div[@id='plp-card-0']/div/div/div/div[2]/…` sú viazané na
  štruktúru stránky a rozpadnú sa pri zmene rozloženia.
- `PC-NAV-1-5` overuje vianočný obsah zámerne – ten sezónny zostáva.

## Sada PC-FILTER

Testy filtrovania sú silnejšie než navigačné: cez `storeXpathCount` počítajú
produkty vo výpise a cez `assertEval` overujú, že filter vrátil **len** to, čo mal
(napr. `pocetPo > 0 && decaf == pocetPo`). Orákulum je odvodené od významu filtra,
nie od konkrétneho obsahu stránky, takže test nezostarne pri zmene sortimentu.

Sady `PC-FIL-2-1` až `2-5` otvárajú `/coffee/all`, sady `2-6` až `2-8` `/coffees/all`.
Obe adresy fungujú a vracajú rovnakú stránku, ale malo by sa používať jedno.
