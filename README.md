# Mały Katechizm — PWA do nauki modlitw i prawd wiary

Aplikacja edukacyjna dla dzieci i rodziców (katechetów) z trybem podświetlania tekstu, zakrywaniem słów (pamięciówką), lektorem PL (Web Speech API), pełnym Słownikiem z wyjaśnieniami, panelem dla rodziców, 4 grami interaktywnymi oraz możliwością instalacji na telefonie i pracy **w pełni offline** (PWA).

**Aktualna wersja:** `1.8.0`  
Docelowy adres publikacji: **https://krzjur-oss.github.io/maly-katechizm/**

## Zawartość i główne funkcje

- **28 tematów** (modlitwy, akty cnót, przykazania, główne prawdy wiary, sakramenty, uczynki miłosierdzia, Anioł Pański, cnoty, dary i owoce Ducha Świętego).
- **Nauka** — podświetlanie słowo po słowie, tryb zakrywania (pełny tekst, co 4. słowo, co 2. słowo z rotacją zakrywanych słów przy każdym uruchomieniu, pierwsze litery), regulacja tempa i rozmiaru czcionki, opcjonalny lektor PL z synchronizacją `onboundary` i limitem czasu; ustawienia czytania zachowują się przy zmianie tematu.
- **Słownik** — pełny zbiór wszystkich 28 tekstów wraz z rozwijanymi wyjaśnieniami dla każdego tematu niezależnie od filtrów w zakładce Nauka, z wyszukiwaniem ignorującym wielkość liter i polskie znaki diakrytyczne (`ł` → `l`, np. „zdrowas” znajduje „Zdrowaś Maryjo”).
- **Gry i Quizy** — Uzupełnij luki, Ułóż kolejność, Quiz pytań (**336 pytań** — po 12 na temat, z losowaniem bez powtórek, trwałą rotacją pozycji poprawnej odpowiedzi i przelicznikiem wyników w Wielkim Quizie per temat od min. 3 pytań), Dopasuj pary (19 zestawów; 1 ukończona plansza zwiększa łączny licznik „Wygrane gry” o 1).
- **Dla rodziców** — wybór treści widocznych w zakładce Nauka, zaliczanie ustne i zerowanie postępów chronione bramką rodzica (proste mnożenie dwóch liczb; odblokowanie do opuszczenia zakładki).
- **Pierwsze uruchomienie** — okno dialogowe wymagające otwarcia i potwierdzenia zapoznania się z Regulaminem oraz Licencją (zapamiętywane lokalnie dla aktualnej wersji dokumentów).
- **O programie** — opis, instrukcje dla dziecka i rodzica, zwijana historia zmian (domyślnie rozwinięta tylko najnowsza wersja), dokumenty prawne (licencja, regulamin, źródła materiałów i wykaz bibliotek) oraz dane kontaktowe autora.
- **PWA offline i niezawodność** — lokalne czcionki (`@fontsource-variable/fraunces` i `@fontsource/plus-jakarta-sans` z `latin-ext`), obrazy WebP, aktualizacje `registerType: 'prompt'` z komunikatem „Dostępna nowa wersja — Odśwież”, Error Boundary (`AppErrorBoundary`), dyskretny komunikat przy błędzie zapisu `localStorage` oraz produkcyjny nagłówek CSP `<meta http-equiv="Content-Security-Policy">` (z `form-action 'self'`).

## Dokumenty prawne

- [`LICENSE.md`](./LICENSE.md) — własnościowa, niekomercyjna licencja edukacyjna (nie jest to licencja open source).
- [`REGULAMIN.md`](./REGULAMIN.md) — regulamin korzystania z aplikacji.
- [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md) — wykaz bibliotek zewnętrznych, fontów, grafik AI i źródeł materiałów.

## Publikacja na GitHub Pages przez GitHub Actions

1. Utwórz repozytorium o nazwie **`maly-katechizm`** na koncie `krzjur-oss` i wgraj wszystkie pliki projektu na gałąź `main` (lub `master`).
2. W repozytorium na GitHubie wejdź w **Settings → Pages**.
3. W sekcji **Build and deployment → Source** wybierz **GitHub Actions**.
4. Workflow `.github/workflows/deploy.yml` uruchamia `npm ci --no-audit --no-fund`, sprawdza typy (`npm run lint`), uruchamia testy (`npm test`), buduje aplikację z bazową ścieżką `/maly-katechizm/` (`npm run build`), generuje Service Worker (`sw.js`) i manifest PWA (`manifest.webmanifest`) oraz publikuje stronę pod adresem `https://krzjur-oss.github.io/maly-katechizm/`.

## Praca lokalna

```bash
npm install
npm run dev
```

Sprawdzenie typów, testy i build produkcyjny:

```bash
npm run lint
npm test
VITE_BASE_PATH=/maly-katechizm/ npm run build
```
