# Podsumowanie bezpieczeństwa i jakości — Mały Katechizm

Ten dokument opisuje wyłącznie faktycznie wdrożone i sprawdzone zabezpieczenia oraz zmiany jakościowe w aplikacji.

## Bezpieczeństwo i prywatność

| Obszar | Pliki | Wdrożona ochrona |
|---|---|---|
| Walidacja danych z `localStorage` | `src/hooks/useProgress.ts`, `src/components/games/QuizGame.tsx` | Sprawdzenie typów i struktury JSON, dozwolona lista identyfikatorów (`VALID_TOPIC_IDS`, `VALID_QUESTION_IDS`), ograniczanie wartości liczbowych (`toSafeCount`, wyniki quizu `0–100`) i użycie `Object.hasOwn` zamiast bezpośredniego indeksowania. Oddzielny walidowany klucz `maly-katechizm-total-games-won-v1` dla łącznej liczby wygranych gier. |
| Bezpieczne renderowanie tekstu | `src/components/StudyReader.tsx`, `src/components/DictionaryView.tsx`, `src/components/games/*.tsx` | Wszystkie 28 tekstów katechetycznych, wyszukiwania i odpowiedzi quizowe są renderowane przez zwykłe wiązania tekstowe JSX bez surowego HTML. |
| Polityka CSP w buildzie produkcyjnym | `vite.config.ts` | Plugin `production-csp` (`apply: 'build'`) wstrzykuje w `dist/index.html` meta tag: `default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; worker-src 'self'; object-src 'none'; base-uri 'self'`. |
| Czcionki i zasoby offline | `src/main.tsx`, `src/index.css`, `index.html`, `vite.config.ts` | Usunięto linki Google Fonts z `index.html` oraz `runtimeCaching` z PWA. Czcionki `Fraunces Variable` (`opsz` + `opsz-italic`) i `Plus Jakarta Sans` (400–700) są dołączone lokalnie z pakietów `@fontsource*` wraz z podzbiorem `latin-ext` (polskie znaki). |
| Bramka rodzica | `src/components/ProgressAndParentView.tsx` | Przed akcjami „Zalicz ustnie” oraz „Wyzeruj postępy” wymagane jest rozwiązanie prostego mnożenia dwóch liczb; odblokowanie trwa do opuszczenia zakładki „Dla rodziców”. |
| Brak sekretów i zbędnych zależności | `package.json`, `package-lock.json`, `metadata.json` | Usunięto `.env.example`, wyczyszczono `majorCapabilities` w `metadata.json` i usunięto nieużywane pakiety (`@google/genai`, `express`, `dotenv`, `motion`, `@types/express`, `autoprefixer`, `esbuild`, `tsx`). Usunięto `bun.lock`; jedynym menedżerem pakietów jest `npm` (`package-lock.json`, `npm ci` w CI). |

## Wydajność, dostępność i jakość

- **Obrazy WebP**: przekonwertowano zasoby w `src/assets/images/` za pomocą ImageMagick (`libwebp`) — miniatury do maks. 256×256 px (`4.2 KB` i `6.1 KB`), obraz główny do maks. 1200 px szerokości (`200 KB`), łącznie z ok. 2.5 MB do ok. 210 KB. Usunięto niepotrzebny plugin `copy-unbundled-src-assets` oraz nieużywany import `fs` z `vite.config.ts`.
- **Aktualizacje PWA**: ustawiono `registerType: 'prompt'` i dodano nienachalny komponent `SWUpdateBanner` („Dostępna nowa wersja — Odśwież”), aby nowa wersja nie przerywała gry.
- **Dostępność**: poprawiono `onKeyDown` wersu (`e.target !== e.currentTarget`), ukryto pełny tekst z `aria-label` wersu w trybie zakrywania oraz dodano `aria-pressed` i opisowe `aria-label` dla przycisków zakrytych słów.
- **Didaskalia w „Aniele Pańskim”**: dodano flagę `isRubric?: boolean` (`ap-3`, `ap-6`, `ap-9`) — renderowane kursywą i na szaro oraz pomijane w podświetlaniu, lektorze, zakrywaniu, liczniku słów i grach „Uzupełnij luki” / „Ułóż kolejność”.
- **TypeScript `strict: true` i testy Vitest**: włączono `"strict": true` w `tsconfig.json` oraz dodano testy integralności danych w `src/data/catechismData.test.ts` (`npm test` → 5/5 testów OK).
- **CI**: w `.github/workflows/deploy.yml` używane jest `npm ci --no-audit --no-fund`, dodano `npm run lint` przed `npm run build`.

## Sprawdzone polecenia

- `npm install --no-audit --no-fund` — OK (wygenerowano `package-lock.json`, usunięto 110 zbędnych pakietów).
- `npm run lint` (`tsc --noEmit` ze `strict: true`) — OK.
- `npm test` (`vitest run`) — 5/5 testów przeszło.
- Build produkcyjny (`compile_applet` / `vite build`) — OK, potwierdzono obecność CSP i brak Google Fonts w `dist/index.html` oraz obecność plików `latin-ext` `.woff2` i `.webp` w `dist/assets/`.
