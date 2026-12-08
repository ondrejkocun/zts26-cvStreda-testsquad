# Automatizované testy

Dve odlišné vrstvy, obe automatizované:

| Zložka | Vrstva | Nástroj | Testy | Pokrýva |
|---|---|---|---|---|
| [ui/](ui/) | UI / E2E | Katalon Recorder (Chrome) | 7 (`PC-NAV-1-1` … `PC-NAV-1-7`) | cookie lišta, navigácia v menu, vstup do sprievodcu predplatným |
| [http/](http/) | HTTP / odpovede | Playwright (Node.js) | 5 skupín, ~45 kontrol | dostupnosť URL z menu a pätičky, veľkosť písmen v URL, presmerovanie HTTP→HTTPS, 404 |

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
