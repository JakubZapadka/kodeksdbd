# Kodeks Gracza – Dead by Daylight

**[Otwórz Kodeks Gracza](https://jakubzapadka.github.io/kodeksdbd/)**

Fanowska parodia niepisanych zasad Dead by Daylight. Rada Mgły uchwaliła 32 artykuły stosunkiem głosów cztery do jednego. Zabójca złożył zdanie odrębne. Nie zmieściło się na czacie.

## Podgląd i publikacja

Pobierz [archiwum projektu](https://github.com/JakubZapadka/kodeksdbd/archive/refs/heads/main.zip), rozpakuj je i otwórz `index.html` w przeglądarce. Strona działa bez instalowania pakietów i bez bazy danych.

GitHub Pages publikuje stronę z głównego katalogu gałęzi `main`. Kopiowanie linków pojawia się po uruchomieniu przez HTTP lub HTTPS. W widoku z dysku działa kopiowanie treści przepisu.

## Linki na czat

Otwórz przepis i kliknij „Kopiuj link” albo wybierz jeden z poniższych odnośników.

| Kodeks Zabójcy | Kodeks Ocalałego |
| --- | --- |
| [Zakaz tunelowania](https://jakubzapadka.github.io/kodeksdbd/#zabojca/art-1) | [Domniemanie naprawy generatora](https://jakubzapadka.github.io/kodeksdbd/#ocalaly/art-1) |
| [Zakaz kampienia](https://jakubzapadka.github.io/kodeksdbd/#zabojca/art-2) | [Prawo do pracy zdalnej](https://jakubzapadka.github.io/kodeksdbd/#ocalaly/art-2) |
| [Zakaz wygrywania debiutu](https://jakubzapadka.github.io/kodeksdbd/#zabojca/art-15) | [Obowiązek pożegnania](https://jakubzapadka.github.io/kodeksdbd/#ocalaly/art-15) |

## Zmiany w kodeksie

Obydwa kodeksy, spis rozdziałów i słownik są w pliku [przepisy.js](przepisy.js). Pole `text` zawiera treść przepisu, `ruling` to orzeczenie widoczne po otwarciu, a `tags` zawiera dodatkowe hasła wyszukiwania. Pole `art` wskazuje rycinę od 0 do 15, w kolejności wierszami od lewej. Zachowaj numery istniejących artykułów, aby udostępnione linki i lokalne zakładki nadal prowadziły w to samo miejsce.

Po zmianach odśwież pliki na hostingu. Do publikacji wystarczą `index.html`, `style.css`, `app.js`, `przepisy.js` i cały katalog `assets`.

## Grafiki i liternictwo

Ilustracje powstały we wbudowanym narzędziu ImageGen. [Pliki i pełne prompty](ILUSTRACJE.md). Fonty Anton, Oswald i Inter są zapisane lokalnie z licencjami w katalogu `assets/fonts`.
