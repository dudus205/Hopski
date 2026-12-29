# Hopski

**[Zagraj w przeglądarce](https://dudus205.github.io/Hopski/)**: codziennie jedna zmyślona skocznia, jeden palec i jedna próba.

Grę można zapisać na telefonie i potem grać bez internetu:

- **Android (Chrome):** przycisk „Zapisz grę na telefonie” w menu gry.
- **iPhone (Safari):** Udostępnij, a potem „Do ekranu początkowego”.

Każda zmiana w folderze `www` na gałęzi `main` trafia na stronę automatycznie (`.github/workflows/strona.yml`).

# Droga do App Store

Projekt jest gotowy do zbudowania w chmurze. Nie potrzebujesz Maca. Wszystkie kroki zrobisz w przeglądarce i na iPhonie.

**Stałe dane:** identyfikator aplikacji `pl.hopski.app`, wersja `1.0`, tylko iPhone, iOS 16 lub nowszy. Identyfikatora nie zmienisz po wysłaniu pierwszej wersji. Jeśli chcesz inny, zamień go wcześniej w `capacitor.config.json`, `codemagic.yaml` i `ios/App/App.xcodeproj/project.pbxproj`.

## 1. Płatne konto dewelopera

1. Zainstaluj na iPhonie aplikację **Apple Developer** i otwórz zakładkę **Account**.
2. Jeśli widzisz **Enroll Now**, masz zwykłe konto Apple. Zapisz się jako osoba prywatna, przygotuj dokument tożsamości i opłać 99 USD za rok.
3. Poczekaj na potwierdzenie. W sklepie jako sprzedawca pojawi się Twoje imię i nazwisko.

## 2. Kod na GitHubie

Gotowe: to repozytorium. Jest publiczne, więc nigdy nie wgrywaj tu kluczy, certyfikatów ani haseł.

## 3. Aplikacja u Apple

1. [Identifiers](https://developer.apple.com/account/resources/identifiers/list): plus, **App IDs**, **App**, opis `Hopski`, Bundle ID typu **Explicit**: `pl.hopski.app`. Dodatkowych funkcji nie zaznaczaj.
2. [App Store Connect](https://appstoreconnect.apple.com), **Apps**, plus, **New App**: iOS, nazwa `Hopski: skoki narciarskie`, język polski, ten sam Bundle ID, SKU `hopski1`.
3. **Users and Access**, **Integrations**, **App Store Connect API**: dodaj klucz z rolą **App Manager**. Zapisz **Issuer ID** i **Key ID**, a potem pobierz plik `.p8`. Pobierzesz go tylko raz. Nie wgrywaj go na GitHuba i nikomu nie wysyłaj.

## 4. Codemagic

1. Załóż konto na [codemagic.io](https://codemagic.io) przez GitHuba i dodaj repozytorium `Hopski`.
2. **Team settings**, **Team integrations**, **Developer Portal**, **Manage keys**, **Add key**. Nazwij klucz dokładnie `Klucz App Store`, wpisz oba identyfikatory i wgraj plik `.p8`.
3. **Team settings**, **codemagic.yaml settings**, **Code signing identities**, **iOS certificates**, **Generate certificate**: typ **Apple Distribution**. Od razu pobierz certyfikat i hasło, bo drugi raz się nie da.
4. [Profiles](https://developer.apple.com/account/resources/profiles/list) u Apple: plus, **App Store Connect**, wybierz `pl.hopski.app` i nowy certyfikat, nazwij `Hopski sklep`.
5. Wróć do Codemagic, **iOS provisioning profiles**, **Fetch profiles** i wybierz ten profil.
6. Otwórz aplikację, **Start new build**, plan **iPhone do TestFlight**.

Jeśli budowanie się nie uda, skopiuj Claude'owi ostatnie linie czerwonego kroku.

## 5. Test na iPhonie

1. Po udanym budowaniu poczekaj, aż wersja pojawi się w App Store Connect w zakładce **TestFlight**.
2. Utwórz grupę **Internal Testing** i dodaj siebie.
3. Zainstaluj na iPhonie aplikację **TestFlight** i pobierz z niej grę.

Sprawdź: ruszanie i puszczanie palca, wibracje, dźwięk, przycisk „Wyślij wynik”, napisy pod wycięciem ekranu, płynność, powrót po połączeniu telefonicznym i grę w trybie samolotowym.

## 6. Strona w sklepie i recenzja

| Pole | Skąd |
|---|---|
| Nazwa, podtytuł, opis, słowa kluczowe | `sklep/teksty.json`, po polsku i angielsku |
| Zrzuty ekranu iPhone 6,9 cala | `sklep/zrzuty`, po 5 na język |
| Polityka prywatności | `sklep/polityka-prywatnosci.md`: uzupełnij nawiasy i umieść pod publicznym adresem |
| Prywatność aplikacji | **Data Not Collected** |
| Kategoria | Games: Sports i Casual |
| Cena | 0 zł |
| Wiek | wypełnij ankietę zgodnie z prawdą: upadki są kreskówkowe, bez krwi |
| Status przedsiębiorcy w UE | musisz go zadeklarować sam; przy zarabianiu na grze zapytaj wcześniej księgowego lub prawnika |

Na koniec wybierz wersję z TestFlight i kliknij **Add for Review**. Uwagi dla recenzenta możesz wkleić po angielsku:

> Hopski is an original one-touch ski jumping game. All content is bundled and works offline. No account is needed. Hold to start, release at the edge, touch and drag to steer, release to land.

## Dla programisty i agentów

- `www/index.html`: cała gra. Fizyka jest między `/*SIM-START` a `/*SIM-END*/`.
- `src/native.js`: wibracje i udostępnianie na iPhonie.
- `npm ci`, `npm test`, `npm run sync`. Potrzebny Node 24.
- Każde nowe budowanie dostaje własny numer automatycznie. Numer wersji (`MARKETING_VERSION`) zmieniasz w projekcie iOS.
