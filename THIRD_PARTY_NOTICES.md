# THIRD_PARTY_NOTICES — Materiały, biblioteki i licencje zewnętrzne

**Aplikacja:** Mały Katechizm  
**Wersja aplikacji:** 1.8.0  
**Data aktualizacji wykazu:** 28 grudnia 2026 r.

Niniejszy wykaz powstał wyłącznie na podstawie rzeczywiście zainstalowanych zależności (`package.json`, `package-lock.json`, `node_modules/*/package.json`, `node_modules/*/LICENSE`) oraz plików obecnych w repozytorium. Pozycje, których pierwotne pochodzenie lub status prawny nie wynikają bezpośrednio z plików repozytorium, oznaczono jako **wymagające weryfikacji**.

## 1. Biblioteki uruchomieniowe i narzędzia budowania

| Nazwa | Wersja | Autor / Podmiot | Źródło | Licencja | Wymagane oznaczenie |
| --- | --- | --- | --- | --- | --- |
| `react` | `19.3.1` | Meta Platforms, Inc. i współautorzy (pole `author` nieustawione w `package.json`) | `https://github.com/react/react.git` | `MIT` | Zachowanie noty licencyjnej MIT i informacji o prawach autorskich |
| `react-dom` | `19.3.1` | Meta Platforms, Inc. i współautorzy (pole `author` nieustawione w `package.json`) | `https://github.com/react/react.git` | `MIT` | Zachowanie noty licencyjnej MIT i informacji o prawach autorskich |
| `lucide-react` | `0.546.0` | Eric Fennis | `https://github.com/lucide-icons/lucide.git` | `ISC` | Zachowanie noty licencyjnej ISC i informacji o prawach autorskich |
| `@fontsource-variable/fraunces` | `5.3.2` | The Fraunces Project Authors / Fontsource (pole `author`: Google Inc.) | `https://github.com/fontsource/font-files.git` | `OFL-1.1` | Zachowanie tekstu licencji SIL Open Font License 1.1 i noty copyright fontu |
| `@fontsource/plus-jakarta-sans` | `6.0.1` | The Plus Jakarta Sans Project Authors / Fontsource | `https://github.com/fontsource/font-files.git` | `OFL-1.1` | Zachowanie tekstu licencji SIL Open Font License 1.1 i noty copyright fontu |
| `workbox-window` *(zależność pośrednia w bundle produkcyjnym)* | `7.4.1` | Google LLC / Workbox | `npm` (`vite-plugin-pwa`) | `MIT` | Zachowanie noty licencyjnej MIT |
| `@tailwindcss/vite` *(narzędzie budowania)* | `4.3.5` | Tailwind Labs | `https://github.com/tailwindlabs/tailwindcss.git` | `MIT` | Zależność deweloperska; zachowanie noty MIT przy redystrybucji kodu narzędzia |
| `tailwindcss` *(narzędzie budowania)* | `4.3.5` | Tailwind Labs | `https://github.com/tailwindlabs/tailwindcss.git` | `MIT` | Zależność deweloperska; zachowanie noty MIT przy redystrybucji kodu narzędzia |
| `vite` *(narzędzie budowania)* | `8.4.1` | Evan You | `https://github.com/vitejs/vite.git` | `MIT` | Zależność deweloperska; zachowanie noty MIT przy redystrybucji kodu narzędzia |
| `@vitejs/plugin-react` *(narzędzie budowania)* | `6.3.1` | Evan You | `https://github.com/vitejs/vite-plugin-react.git` | `MIT` | Zależność deweloperska; zachowanie noty MIT przy redystrybucji kodu narzędzia |
| `vite-plugin-pwa` *(narzędzie budowania)* | `2.0.0` | Anthony Fu (`antfu`) | `https://github.com/vite-pwa/vite-plugin-pwa.git` | `MIT` | Zależność deweloperska; zachowanie noty MIT przy redystrybucji kodu narzędzia |
| `typescript` *(narzędzie budowania)* | `7.0.2` | Microsoft Corp. | `https://github.com/microsoft/TypeScript.git` | `Apache-2.0` | Zależność deweloperska; zachowanie noty licencyjnej Apache 2.0 |
| `vitest` *(testy)* | `5.1.2` | Anthony Fu | `https://github.com/vitest-dev/vitest.git` | `MIT` | Zależność deweloperska; zachowanie noty MIT przy redystrybucji kodu narzędzia |
| `@types/node` *(typy)* | `22.20.7` | DefinitelyTyped | `https://github.com/DefinitelyTyped/DefinitelyTyped.git` | `MIT` | Zależność deweloperska |
| `@types/react` *(typy)* | `19.3.3` | DefinitelyTyped | `https://github.com/DefinitelyTyped/DefinitelyTyped.git` | `MIT` | Zależność deweloperska |
| `@types/react-dom` *(typy)* | `19.3.0` | DefinitelyTyped | `https://github.com/DefinitelyTyped/DefinitelyTyped.git` | `MIT` | Zależność deweloperska |

## 2. Fonty lokalne dołączane do buildu

| Nazwa | Wersja pakietu | Nota prawna z pliku `LICENSE` | Źródło | Licencja | Wymagane oznaczenie |
| --- | --- | --- | --- | --- | --- |
| `Fraunces Variable` | `5.3.2` | `Copyright 2020 The Fraunces Project Authors (github.com/undercasetype/Fraunces)` | `https://github.com/undercasetype/Fraunces` | `OFL-1.1` | Oznaczenie autora i licencji SIL OFL 1.1 |
| `Plus Jakarta Sans` | `6.0.1` | `Copyright 2020 The Plus Jakarta Sans Project Authors (https://github.com/tokotype/PlusJakartaSans)` | `https://github.com/tokotype/PlusJakartaSans` | `OFL-1.1` | Oznaczenie autora i licencji SIL OFL 1.1 |

## 3. Grafiki i ikony aplikacji

| Nazwa / plik | Wersja | Autor / pochodzenie | Źródło | Licencja / status | Wymagane oznaczenie / uwagi |
| --- | --- | --- | --- | --- | --- |
| `src/assets/images/hero_catechism_book_1796664351627.webp` | nie dotyczy | Wygenerowano z użyciem Google AI Studio | Google AI Studio | Brak automatycznych praw autorskich; zależy od wkładu twórczego człowieka | Zob. `LICENSE.md` § 6 |
| `src/assets/images/badge_prayers_dove_1796664351080.webp` | nie dotyczy | Wygenerowano z użyciem Google AI Studio | Google AI Studio | Brak automatycznych praw autorskich; zależy od wkładu twórczego człowieka | Zob. `LICENSE.md` § 6 |
| `src/assets/images/badge_truths_lantern_1796664351642.webp` | nie dotyczy | Wygenerowano z użyciem Google AI Studio | Google AI Studio | Brak automatycznych praw autorskich; zależy od wkładu twórczego człowieka | Zob. `LICENSE.md` § 6 |
| `public/icon.svg`, `public/apple-touch-icon.png`, `public/pwa-192x192.png`, `public/pwa-512x512.png`, `public/pwa-maskable-512x512.png` | nie dotyczy | **Wymaga weryfikacji** (brak metadanych źródła w repozytorium) | Projekt aplikacji / wg informacji autora wszystkie grafiki powstały w Google AI Studio | **Wymaga weryfikacji** (jeśli wygenerowane przez AI — jak wyżej) | Potwierdzić sposób powstania i zachować prompt/wersje w razie wkładu twórczego |

## 4. Teksty religijne i materiały edukacyjne

| Nazwa materiału | Wersja | Autor / podmiot | Źródło | Licencja / status | Wymagane oznaczenie / uwagi |
| --- | --- | --- | --- | --- | --- |
| Tradycyjne modlitwy katolickie, przykazania, główne prawdy wiary, listy cnót, darów i owoców Ducha Świętego (`src/data/catechismData.ts`) | nie dotyczy | Tradycja Kościoła katolickiego / **wymaga weryfikacji** dla konkretnych sformułowań | Przekaz liturgiczno-katechetyczny | Licencja aplikacji nie przenosi na autora praw do cudzych lub chronionych tekstów | Zachować rozróżnienie od współczesnych przekładów Pisma Świętego i cudzych opracowań |
| Wyjaśnienia tematów w Słowniku (`src/data/topicExplanations.ts`) | nie dotyczy | Opracowania autorskie przekazane do projektu na podstawie Katechizmu Kościoła Katolickiego i *Kompendium Katechizmu* | Wkład redakcyjny projektu (**źródła szczegółowe do potwierdzenia przez autora**) | Licencja obejmuje wyłącznie prawa rzeczywiście przysługujące autorowi | Zob. `LICENSE.md` § 8 |
| Pytania quizowe i zestawy par (`src/data/catechismData.ts`, `src/data/extraQuizQuestionsPart1.ts`, `src/data/extraQuizQuestionsPart2.ts`) | nie dotyczy | Treści edukacyjne przygotowane dla projektu | Projekt aplikacji | Licencja obejmuje wyłącznie prawa rzeczywiście przysługujące autorowi | Nie obejmują automatycznie praw osób trzecich do przywoływanych tekstów |

## 5. Funkcje zewnętrzne przeglądarki

- **Web Speech API (`window.speechSynthesis`)** — opcjonalny lektor PL dostarczany przez przeglądarkę i system operacyjny użytkownika (nie jest biblioteką dołączaną do aplikacji). Dostępność głosów i ewentualne przetwarzanie danych zależą od systemu operacyjnego i dostawcy przeglądarki.
