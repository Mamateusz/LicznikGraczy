# LicznikGraczy

LicznikGraczy to polska wersja wtyczki PlayCount do [Decky Loadera](https://github.com/SteamDeckHomebrew/decky-loader) na Steam Decku. Ten fork tłumaczy interfejs na polski i wprowadza kilka drobnych zmian wyglądu.

## Jak wygląda plakietka

![Plakietka z liczbą graczy: rozmiar domyślny w kolorze „Przygaszony niebieski” i rozmiar 1,5 w kolorze „Stalowy granat”](assets/plakietka-podglad.png)

*To wizualizacja, nie zrzut ekranu ze Steam Decka: tło gry jest atrapą, a liczby są przykładowe. Kształt, wymiary, rogi 3 px i kolory odpowiadają kodowi wtyczki. Z lewej rozmiar domyślny w kolorze „Przygaszony niebieski”, z prawej rozmiar 1,5 w kolorze „Stalowy granat”.*

## Co robi wtyczka

LicznikGraczy pokazuje, ilu graczy gra teraz w daną grę na Steamie.

- **Biblioteka:** na stronie gry w bibliotece pojawia się plakietka z aktualną liczbą graczy online.
- **Sklep Steam:** ta sama liczba wyświetla się na stronach gier w sklepie.
- **Statystyki:** po kliknięciu plakietki otwiera się okno z danymi z SteamCharts: aktualna liczba graczy, szczyt z 24 godzin, średnie z 7 i 30 dni, rekord wszech czasów z datą oraz wykresy historii.
- **Analiza:** średnia liczba graczy w weekend, w nocy i w dzień z udziałem procentowym, wzrost lub spadek miesiąc do miesiąca i pora największej aktywności.
- **Skrót do SteamCharts:** Ctrl+klik na plakietce otwiera stronę gry w SteamCharts.
- **Pamięć podręczna:** wyniki są cache'owane, żeby nie odpytywać API przy każdym wejściu na stronę gry.

### Ustawienia

- Rozmiar plakietki, zaokrąglone lub ostre rogi, ikona (kropka, sygnał, wifi, globus, ludzie, pad, zasilanie) i pozycja (prawy lub lewy górny róg).
- Kolory plakietki, tekstu i ikony wybierane suwakiem ze stałej palety. Bez własnych kolorów plakietka zmienia barwę zależnie od liczby graczy (platyna, złoto, srebro, brąz).
- Animacja licznika przy zmianie wartości.
- Ukrywanie słowa „online” przy liczbie.
- W sklepie: rozmiar tekstu, położenie i wyrównanie w pionie.

## Co zmieniliśmy względem oryginału (1.7)

- **Interfejs po polsku:** ustawienia, okno statystyk, zakładki analizy, wskazówki na wykresach i komunikaty. Przy liczbie graczy jest teraz „online” małą literą, a w trakcie pobierania danych plakietka pokazuje „Ładowanie...”.
- **Polski format liczb i dat:** spacja jako separator tysięcy (np. „12 345”) i daty w formacie pl-PL. Poprawiliśmy też odczyt sformatowanych liczb, żeby spacje nie psuły obliczeń.
- **Rogi plakietki:** przy włączonym zaokrągleniu promień wynosi stałe 3 px (tyle co największy narożnik w interfejsie Steama, `--gpCorner-Large`). W oryginale rósł razem z rozmiarem plakietki, przez co duże plakietki wyglądały jak pigułki.
- **Bez linków zewnętrznych w panelu:** usunięta sekcja kontaktowa (Discord, GitHub).
- **Paleta kolorów Steama:** plakietka: „Stalowy granat” (#2b4156) plus 4 ciemne kolory z interfejsu Steam Big Picture/SteamOS (zmienne `--gp*` z arkusza stylów Steama). Tekst i ikona mają dodatkowo jasnoszary i zielony Steama. Dawne kolory Material Design usunięte.
- **Okno statystyk:** teksty o 2 px większe, zwarta zakładka „Analiza” bez wykresu kołowego, żeby wszystko mieściło się w oknie. Zakładka „Wskaźniki” usunięta.
- **Własna nazwa i numeracja:** wtyczka nazywa się LicznikGraczy, wersje liczymy od 1.0.0.

Pełną listę zmian w kodzie pokazuje historia commitów.

## Instalacja

LicznikGraczy to osobna wtyczka, nie aktualizacja PlayCount. Jeśli masz zainstalowany PlayCount (oryginał albo wcześniejszą wersję polską), najpierw go odinstaluj, bo inaczej plakietka pokaże się dwa razy. Ustawienia zostaną zachowane.

**DeckyHub:** dodaj repozytorium `Mamateusz/LicznikGraczy` i zainstaluj wtyczkę. DeckyHub pobiera ZIP z najnowszego wydania.

**Ręcznie:** w Decky otwórz Ustawienia → Developer → *Install Plugin from URL* i wklej link do pliku `LicznikGraczy-v*.zip` z zakładki [Releases](../../releases).

## Budowanie ze źródeł

Wymagany Node.js (testowane na 22) i pnpm.

```bash
pnpm install
pnpm build
```

Wynik trafia do `dist/index.js`. ZIP do instalacji ma układ:

```
LicznikGraczy/
├── dist/index.js
├── LICENSE
├── README.md
├── package.json
└── plugin.json
```

## Licencja

BSD-3-Clause, zob. [LICENSE](LICENSE) (zawiera notę copyright oryginału, której licencja wymaga). Dane o liczbie graczy pochodzą ze Steam Web API i SteamCharts.
