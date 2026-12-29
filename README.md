<p align="center"><img src="www/ikony/podglad.jpg" alt="Hopski: skoczek w locie nad ośnieżonym zeskokiem" width="640"></p>

# Hopski

Gra o skokach narciarskich na jeden palec. Codziennie jedna zmyślona skocznia, ten sam wiatr dla wszystkich i jedna próba.

**[▶ Zagraj teraz](https://dudus205.github.io/Hopski/)**, bez sklepu, konta i reklam.

<p><img src="www/ikony/zrzut-1.jpg" alt="Menu gry ze skokiem dnia i czterema skoczniami" width="240"> <img src="www/ikony/zrzut-2.jpg" alt="Lot nad Kichającym Wulkanem" width="240"></p>

## Zapisz ją na telefonie

Gra dostaje ikonę, otwiera się na pełnym ekranie i działa bez internetu.

- **Android:** w menu gry stuknij „Zapisz grę na telefonie”.
- **iPhone:** w Safari stuknij Udostępnij, a potem „Do ekranu początkowego”.

Na iPhonie zapisz grę, zanim zaczniesz bić rekordy: wyniki z Safari mogą się nie przenieść.

Wibracje działają na Androidzie. Safari na iPhonie nie pozwala na nie stronom, więc tam będą dopiero w wersji z App Store.

## Jak skakać

1. **Trzymaj** palec, żeby ruszyć z belki.
2. **Puść** na czerwonym progu.
3. **Dotknij i przesuwaj**, żeby trzymać narty w jasnym łuku.
4. **Puść**, gdy obręcz wokół skoczka się zamknie i zzielenieje.

Na komputerze: spacja na najeździe i do lądowania, strzałki w locie.

## Zasady projektu

- **Najpierw przeglądarka.** Jeden link działa na każdym telefonie i komputerze. Aplikacje sklepowe to dodatek.
- **Bez zbierania danych.** Wyniki zostają na urządzeniu gracza.
- **Zero zależności.** Gra to jeden plik HTML i czcionki. Nie trzeba niczego budować.
- **Ten sam skok u każdego.** Fizyka liczy się stałym krokiem, a skocznia dnia powstaje z daty.
- **Humor.** Upadek też ma być nagrodą.

## Co jest w repozytorium

| Folder | Zawartość |
|---|---|
| `www` | cała gra; ten folder trafia na stronę |
| `tests` | automat, który oddaje setki skoków i pilnuje fizyki |
| `iphone` | dodatkowa wersja do App Store i [instrukcja wydania](iphone/README.md) |

W `www/index.html` fizyka jest między `/*SIM-START` a `/*SIM-END*/` i nie dotyka strony. Teksty w obu językach są w obiekcie `T`.

## Zmiany

```bash
npm start   # gra na http://localhost:8080
npm test    # test skoków, wystarczy Node
```

Po wysłaniu zmian na gałąź `main` GitHub sprawdza skoki i sam aktualizuje stronę. Gracze dostają nową wersję przy następnym otwarciu z internetem.

---

**In English:** Hopski is a free one-finger ski jumping game that runs in the browser. One made-up hill a day, one attempt. [Play it here](https://dudus205.github.io/Hopski/), add it to your home screen and it works offline. The game speaks English and Polish.
