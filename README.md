# Mały Katechizm — PWA do nauki modlitw i prawd wiary

Aplikacja edukacyjna dla dzieci i rodziców (katechetów) z trybem podświetlania tekstu, zakrywaniem słów (pamięciówką), lektorem PL (Web Speech API), pełnym Słownikiem, panelem dla rodziców, 4 grami interaktywnymi oraz możliwością instalacji na telefonie i pracy **w pełni offline** (PWA).

Docelowy adres publikacji: **https://krzjur-oss.github.io/maly-katechizm/**

## Zawartość i główne funkcje

- **28 tematów** (modlitwy, akty cnót, przykazania, główne prawdy wiary, sakramenty, uczynki miłosierdzia, Anioł Pański, cnoty, dary i owoce Ducha Świętego).
- **Nauka** — podświetlanie słowo po słowie, tryb zakrywania (pełny tekst, co 4. słowo, co 2. słowo, pierwsze litery), regulacja tempa i rozmiaru czcionki, opcjonalny lektor PL z dynamicznym limitem czasu; ustawienia czytania zachowują się przy zmianie tematu.
- **Słownik** — pełny zbiór wszystkich 28 tekstów niezależnie od filtrów w zakładce Nauka, z wyszukiwaniem ignorującym wielkość liter i polskie znaki diakrytyczne (`ł` → `l`, np. „zdrowas” znajduje „Zdrowaś Maryjo”).
- **Gry i Quizy** — Uzupełnij luki, Ułóż kolejność, Quiz pytań (159 pytań z losowaniem bez powtórek i przelicznikiem wyników w Wielkim Quizie per temat od min. 3 pytań), Dopasuj pary (19 zestawów; 1 ukończona plansza zwiększa łączny licznik „Wygrane gry” o 1).
- **Dla rodziców** — wybór treści widocznych w zakładce Nauka, zaliczanie ustne i zerowanie postępów chronione bramką rodzica (proste mnożenie dwóch liczb; odblokowanie do opuszczenia zakładki).
- **PWA offline** — lokalne czcionki (`@fontsource-variable/fraunces` i `@fontsource/plus-jakarta-sans` z `latin-ext`), obrazy WebP (256 px miniatury, 1200 px obraz główny), aktualizacje `registerType: 'prompt'` z nienachalnym komunikatem „Dostępna nowa wersja — Odśwież” oraz produkcyjny nagłówek CSP `<meta http-equiv="Content-Security-Policy">`.

## Publikacja na GitHub Pages przez GitHub Actions

1. Utwórz repozytorium o nazwie **`maly-katechizm`** na koncie `krzjur-oss` i wgraj wszystkie pliki projektu na gałąź `main` (lub `master`).
2. W repozytorium na GitHubie wejdź w **Settings → Pages**.
3. W sekcji **Build and deployment → Source** wybierz **GitHub Actions**.
4. Workflow `.github/workflows/deploy.yml` uruchamia `npm ci --no-audit --no-fund`, sprawdza typy (`npm run lint`), buduje aplikację z bazową ścieżką `/maly-katechizm/` (`npm run build`), generuje Service Worker (`sw.js`) i manifest PWA (`manifest.webmanifest`) oraz publikuje stronę pod adresem `https://krzjur-oss.github.io/maly-katechizm/`.

## Praca lokalna

```bash
npm install
npm run dev
```

Sprawdzenie typów, testy danych i build produkcyjny:

```bash
npm run lint
npm test
VITE_BASE_PATH=/maly-katechizm/ npm run build
```
