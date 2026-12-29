import { useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  Copy,
  History,
  Info,
  Mail,
  ShieldCheck,
  Smile,
  User,
} from 'lucide-react';
import { ALL_QUIZ_QUESTIONS, CATECHISM_TOPICS, MATCH_PAIR_SETS } from '../data/catechismData';
import { PWAInstallButton } from './PWAInstallControls';
import { LegalDocumentsSection } from './LegalDocumentsSection';

export const APP_VERSION = '1.8.0';

interface ChangelogEntry {
  version: string;
  title: string;
  items: string[];
}

const CHANGELOG: ChangelogEntry[] = [
  {
    version: '1.8.0',
    title: 'Licencja, regulamin i okno pierwszego uruchomienia',
    items: [
      'Dodano okno dialogowe wyświetlane podczas pierwszego uruchomienia programu, wymagające otwarcia obu zakładek (Regulamin i Licencja) oraz potwierdzenia zapoznania się z ich treścią (zapis w localStorage powiązany z wersją dokumentów i trybem awaryjnym w pamięci sesji).',
      'Dodano pliki LICENSE.md (własnościowa, niekomercyjna licencja edukacyjna), REGULAMIN.md oraz THIRD_PARTY_NOTICES.md (wykaz bibliotek zewnętrznych, fontów, grafik Google AI Studio i źródeł tekstów).',
      'Dodano w zakładce „O programie” rozwijaną sekcję „Dokumenty prawne i źródła” działającą w pełni offline.',
      'Zaktualizowano README.md do aktualnych parametrów aplikacji (336 pytań, 28 wyjaśnień, funkcje offline i odnośniki do dokumentów prawnych).',
      'Dodano 6 nowych testów jednostkowych Vitest (spójność dokumentów prawnych i zapis potwierdzenia; łącznie 45 testów w 11 plikach).',
    ],
  },
  {
    version: '1.7.1',
    title: 'Zmienne zakrywanie słów w Nauce i zwijana historia zmian',
    items: [
      'W zakładce „Nauka” tryby „Co 2. słowo” i „Co 4. słowo” za każdym uruchomieniem (także po ponownym kliknięciu aktywnego przycisku, zmianie tematu, powrocie do zakładki lub odświeżeniu strony) zakrywają inny zestaw słów w całym tekście.',
      'Dodano moduł src/utils/masking.ts z trwałą rotacją przesunięć (zapisywaną w localStorage z bezpiecznym trybem awaryjnym w pamięci RAM) oraz zabezpieczeniem gwarantującym zakrycie co najmniej jednego słowa w krótkich tekstach.',
      'W zakładce „O programie” historia zmian jest teraz rozwijana — domyślnie rozwinięty jest tylko najnowszy wpis, a starsze można pojedynczo rozwijać i zwijać.',
      'Dodano 5 testów jednostkowych Vitest dla rotacji zakrywania słów (łącznie 39 testów w 9 plikach).',
    ],
  },
  {
    version: '1.7.0',
    title: 'Większa baza 336 pytań i pełna rotacja pozycji poprawnej odpowiedzi',
    items: [
      'Rozbudowano bazę quizową ze 159 do 336 pytań — każdy z 28 tematów ma teraz dokładnie 12 pytań łączących znajomość treści modlitw ze zrozumieniem i wyjaśnieniami.',
      'Wprowadzono trwałą rotację pozycji poprawnej odpowiedzi dla każdego pytania (zapisywaną w pamięci lokalnej przeglądarki): wszystkie możliwe miejsca (np. A, B, C, D) są wykorzystywane przed powtórzeniem, także po odświeżeniu strony.',
      'Na granicy nowego cyklu pozycja poprawnej odpowiedzi nie powtarza bezpośrednio ostatnio użytego miejsca.',
      'Rozszerzono testy jednostkowe Vitest o kontrolę 12 pytań na temat (336 łącznie), brak duplikatów oraz pełny cykl rotacji odpowiedzi (również po symulowanym odświeżeniu i w trybie awaryjnym).',
    ],
  },
  {
    version: '1.6.1',
    title: 'Audyt weryfikacyjno-naprawczy i testy logiki',
    items: [
      'Dodano prosty Error Boundary (AppErrorBoundary) z czytelnym komunikatem po polsku i przyciskiem odświeżenia strony.',
      'Poprawiono filtrowanie elementów fokusowalnych w useDialogA11y.ts (wykluczanie elementów wewnątrz przodków aria-hidden="true").',
      'Dodano dyskretny, zamykalny komunikat informujący, gdy przeglądarka nie pozwala zapisać postępów na stałe (bez blokowania nauki i gier).',
      'Rozszerzono nagłówek CSP w buildzie produkcyjnym o dyrektywę form-action \'self\'.',
      'Wydzielono czystą logikę postępów i quizu (progressState.ts, quizLogic.ts) oraz dodano 18 nowych testów jednostkowych Vitest (łącznie 30 testów w 8 plikach).',
    ],
  },
  {
    version: '1.6.0',
    title: 'Komplet wyjaśnień w Słowniku (tematy 13–28)',
    items: [
      'Dodano rozwijane sekcje „Wyjaśnienie” dla pozostałych 16 tematów (od Siedmiu sakramentów świętych po Owoce Ducha Świętego) — łącznie wszystkie 28 treści w Słowniku ma pełne objaśnienia.',
      'Rozszerzono panel wyjaśnień o obsługę opcjonalnych przykładów, list punktowanych, sekcji niecytowanych punktów oraz akapitów wprowadzających i podsumowujących.',
      'Rozszerzono testy jednostkowe Vitest na wszystkie 28 tematów oraz weryfikację liczby punktów w każdym zestawie.',
    ],
  },
  {
    version: '1.5.0',
    title: 'Rozwijane wyjaśnienia w Słowniku',
    items: [
      'Dodano w zakładce „Słownik” rozwijaną sekcję „Wyjaśnienie” dla 12 podstawowych tematów (modlitwy, akty cnót i żalu, Dekalog, przykazanie miłości, pięć przykazań kościelnych i główne prawdy wiary).',
      'Wyjaśnienia zostały zapisane w osobnym, typowanym pliku danych (src/data/topicExplanations.ts) bez zmiany tekstów modlitw, quizów ani kluczy localStorage; działają w pełni offline.',
      'W 4. przykazaniu kościelnym zachowano dotychczasowe brzmienie z aplikacji („w czasie Wielkiego Postu”).',
      'Dodano testy jednostkowe Vitest weryfikujące kompletność i strukturę wszystkich 12 wyjaśnień oraz poprawną liczbę punktów (10, 2, 5, 6).',
    ],
  },
  {
    version: '1.4.2',
    title: 'Poprawka polskich znaków Fraunces i synchronizacji lektora',
    items: [
      'Cofnięto pakiet @fontsource-variable/fraunces do wersji ^5.3.2 (poprawne kreski nad literami ć, ń, ś, ź).',
      'Gdy lektor jest włączony i rozpoczyna lub wznawia czytanie wersu (także po zmianie tempa, listy głosów lub włączeniu lektora w trakcie), podświetlenie startuje od pierwszego słowa (indeks 0).',
      'Dotknięcie wersu przy zatrzymanym odtwarzaniu i włączonym lektorze uruchamia podświetlanie słowo po słowie tylko dla tego wersu (przycisk pokazuje „Pauza”); w trybie ciągłym eliminuje podwójne wywołanie speak.',
      'Dodano synchronizację podświetlania przez zdarzenie utterance.onboundary (z uwzględnieniem długości prefiksu i ignorowaniem zdarzeń z anulowanych wypowiedzi), z zachowaniem zegara WORD_PACE_MS jako trybu zapasowego.',
      'Wydzielono funkcję getWordIndexFromCharIndex do src/utils/speechSync.ts wraz z testami jednostkowymi (z prefiksem i bez).',
    ],
  },
  {
    version: '1.4.1',
    title: 'Poprawki CSP, dostępności okien dialogowych i quizu',
    items: [
      'Ustawiono build.assetsInlineLimit: 0 w konfiguracji Vite, aby czcionki nie były osadzane w CSS jako data: przy zachowaniu ścisłego CSP (font-src \'self\').',
      'Ujednolicono formę gramatyczną (narzędnik) trzech błędnych odpowiedzi w pytaniu o Anioła Stróża (q-ab-5).',
      'Dodano zamykanie klawiszem Escape, pułapkę fokusu oraz powrót fokusu do przycisku otwierającego w bramce rodzica i instrukcji instalacji na iOS.',
      'Zmieniono etykietę kafelka postępów z „Czytania z lektorem” na „Sesje czytania” (bez zmiany licznika).',
      'Dodano krok uruchamiający testy (npm test) w procesie CI po sprawdzeniu typów (npm run lint).',
    ],
  },
  {
    version: '1.4.0',
    title: 'Zakładka „O programie” i ulepszenia quizów',
    items: [
      'Dodano zakładkę „O programie” z opisem, instrukcjami dla dziecka i rodzica, historią zmian, numerem wersji oraz danymi kontaktowymi autora.',
      'Wyrównano długość odpowiedzi w 15 pytaniach quizowych poprzez dodanie dłuższych, jednoznacznie błędnych dystraktorów.',
      'Zsynchronizowano plik package-lock.json z pakietem testowym Vitest dla sprawnego działania GitHub Actions.',
    ],
  },
  {
    version: '1.3.0',
    title: 'Poprawki jakości, dostępności i bezpieczeństwa',
    items: [
      'Zaktualizowano czwarte przykazanie kościelne i pytanie q-pk-6 („w czasie Wielkiego Postu”) oraz oznaczono didaskalia w „Aniele Pańskim” (kursywa, pomijane w nauce i grach).',
      'Wprowadzono dynamiczny limit czasu lektora PL, zachowanie ustawień czytania przy zmianie tematu oraz powrót do pierwszego wersu po zakończeniu odtwarzania.',
      'Poprawiono zapis wyników w Wielkim Quizie (osobno dla tematów z co najmniej 3 pytaniami) oraz łączny licznik wygranych gier dla „Dopasuj pary” (1 plansza = +1).',
      'Usprawniono wyszukiwanie bez polskich znaków (np. „zdrowas” znajduje „Zdrowaś Maryjo”), obsługę klawiatury i czytnika ekranu w trybie zakrywania oraz przechwytywanie instalacji PWA.',
      'Dodano bramkę rodzica (mnożenie dwóch liczb) przed „Zalicz ustnie” i „Wyzeruj postępy”.',
      'Dołączono czcionki lokalnie (Fraunces Variable i Plus Jakarta Sans z latin-ext), obrazy WebP, nagłówek CSP w buildzie produkcyjnym, aktualizacje PWA w trybie prompt, tryb strict w TypeScript i testy Vitest.',
    ],
  },
  {
    version: '1.2.0',
    title: 'Słownik, wybór treści i nowe tematy',
    items: [
      'Dodano zakładkę „Słownik” zawierającą wszystkie teksty dodane w programie wraz z szybkim skokiem i wyszukiwarką.',
      'Wprowadzono w zakładce „Dla rodziców” wybór tematów widocznych w zakładce „Nauka”.',
      'Dodano modlitwę „Anioł Pański” oraz cnoty Boskie, cnoty główne, dary Ducha Świętego i owoce Ducha Świętego (łącznie 28 tematów).',
    ],
  },
  {
    version: '1.1.0',
    title: 'Więcej pytań, par i luk oraz lektor PL',
    items: [
      'Rozszerzono bazę pytań quizowych (losowanie bez powtórek z większej puli) oraz liczbę zestawów w grze „Dopasuj pary”.',
      'Dodano większą liczbę luk w grze „Uzupełnij luki” i wybór polskiego głosu lektora.',
      'Przeprowadzono audyt bezpieczeństwa przechowywania danych w localStorage.',
    ],
  },
  {
    version: '1.0.0',
    title: 'Pierwsze wydanie Małego Katechizmu',
    items: [
      'Uruchomiono aplikację PWA działającą offline z trybem podświetlania słowo po słowie i zakrywaniem tekstu (pamięciówką).',
      'Dodano podstawowe modlitwy, Credo, Skład Apostolski, uczynki miłosierdzia, modlitwę do św. Michała Archanioła, 4 gry edukacyjne oraz panel postępów.',
    ],
  },
];

export function AboutView() {
  const [copied, setCopied] = useState(false);
  const [expandedVersions, setExpandedVersions] = useState<Record<string, boolean>>(() =>
    CHANGELOG[0] ? { [CHANGELOG[0].version]: true } : {}
  );
  const authorEmail = 'kjureczek@proton.me';

  const toggleVersion = (version: string) => {
    setExpandedVersions((prev) => ({ ...prev, [version]: !prev[version] }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(authorEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6 pb-24 lg:pb-10">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 pb-5">
        <div>
          <p className="text-xs font-medium text-stone-500">
            Informacje o aplikacji · Wersja{' '}
            <span className="tabular-nums font-semibold text-stone-700">{APP_VERSION}</span>
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-stone-900">
            O programie
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-stone-600">
            Mały Katechizm to bezpłatna, działająca w pełni offline aplikacja edukacyjna PWA pomagająca dzieciom i rodzicom w spokojnej nauce modlitw, przykazań oraz prawd wiary.
          </p>
        </div>

        <PWAInstallButton />
      </div>

      {/* Summary & Version Card */}
      <section
        aria-label="Krótki opis i wersja"
        className="rounded-3xl border border-stone-200 bg-white p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <Info className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <h2 className="font-display text-xl font-semibold text-stone-900">
              O czym jest Mały Katechizm?
            </h2>
            <p className="text-sm leading-relaxed text-stone-600">
              Program łączy wierne teksty modlitw i katechizmu z czytaniem z podświetlaniem słowo po słowie, prostym trybem pamięciówki (zakrywaniem słów), opcjonalnym lektorem w języku polskim oraz czterema grami utrwalającymi. Aplikacja nie wymaga zakładania konta, nie wyświetla reklam i przechowuje postępy wyłącznie lokalnie na Twoim urządzeniu.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 border-t border-stone-100 pt-4 sm:grid-cols-4">
          <div>
            <p className="text-xs text-stone-500">Numer wersji</p>
            <p className="mt-0.5 font-display text-lg font-semibold tabular-nums text-stone-900">
              {APP_VERSION}
            </p>
          </div>
          <div>
            <p className="text-xs text-stone-500">Tematy do nauki</p>
            <p className="mt-0.5 font-display text-lg font-semibold tabular-nums text-stone-900">
              {CATECHISM_TOPICS.length}
            </p>
          </div>
          <div>
            <p className="text-xs text-stone-500">Pytania w quizie</p>
            <p className="mt-0.5 font-display text-lg font-semibold tabular-nums text-stone-900">
              {ALL_QUIZ_QUESTIONS.length}
            </p>
          </div>
          <div>
            <p className="text-xs text-stone-500">Zestawy par</p>
            <p className="mt-0.5 font-display text-lg font-semibold tabular-nums text-stone-900">
              {MATCH_PAIR_SETS.length}
            </p>
          </div>
        </div>
      </section>

      {/* Guides for Child and Parent */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Child Guide */}
        <section
          aria-label="Instrukcja dla dziecka"
          className="rounded-3xl border border-stone-200 bg-white p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
              <Smile className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-stone-900">
                Instrukcja dla dziecka
              </h2>
              <p className="text-xs text-stone-500">Jak krok po kroku uczyć się i bawić</p>
            </div>
          </div>

          <ol className="space-y-3 text-sm leading-relaxed text-stone-700">
            <li className="flex gap-2.5">
              <span className="shrink-0 font-semibold tabular-nums text-amber-700">1.</span>
              <span>
                Wejdź do zakładki <strong>Nauka</strong> i wybierz modlitwę lub prawdę wiary. Kliknij <strong>Podświetlaj tekst</strong>, aby spokojnie czytać słowo po słowie (możesz też włączyć lektora PL i zmienić tempo lub wielkość liter).
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="shrink-0 font-semibold tabular-nums text-amber-700">2.</span>
              <span>
                Kiedy tekst jest już znany, włącz tryb pamięciówki (<strong>Co 4. słowo</strong>, <strong>Co 2. słowo</strong> lub <strong>Pierwsze litery</strong>). Klikaj zakryte słowa albo użyj klawiszy Enter / Spacja, aby je podglądać.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="shrink-0 font-semibold tabular-nums text-amber-700">3.</span>
              <span>
                W zakładce <strong>Gry i Quizy</strong> utrwalaj materiał w czterech grach: <em>Uzupełnij luki</em>, <em>Ułóż kolejność</em>, <em>Quiz pytań</em> i <em>Dopasuj pary</em>.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="shrink-0 font-semibold tabular-nums text-amber-700">4.</span>
              <span>
                Wszystkie teksty zawsze znajdziesz w zakładce <strong>Słownik</strong>. Możesz wyszukiwać bez polskich znaków — na przykład wpisując „zdrowas”, znajdziesz „Zdrowaś Maryjo”.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="shrink-0 font-semibold tabular-nums text-amber-700">5.</span>
              <span>
                Gdy nauczysz się tematu, kliknij <strong>Oznacz jako poznane</strong> i sprawdź swoje wyniki w zakładce <strong>Postępy</strong>.
              </span>
            </li>
          </ol>
        </section>

        {/* Parent Guide */}
        <section
          aria-label="Instrukcja dla rodzica"
          className="rounded-3xl border border-stone-200 bg-white p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-stone-900">
                Instrukcja dla rodzica
              </h2>
              <p className="text-xs text-stone-500">Jak dostosować program do etapu nauki</p>
            </div>
          </div>

          <ol className="space-y-3 text-sm leading-relaxed text-stone-700">
            <li className="flex gap-2.5">
              <span className="shrink-0 font-semibold tabular-nums text-emerald-700">1.</span>
              <span>
                W zakładce <strong>Dla rodziców</strong> zaznacz wyłącznie te tematy, których dziecko uczy się aktualnie — tylko one będą widoczne w zakładce <strong>Nauka</strong>. Pełny zestaw pozostaje zawsze w <strong>Słowniku</strong> i grach.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="shrink-0 font-semibold tabular-nums text-emerald-700">2.</span>
              <span>
                Po wspólnym przepytaniu ustnym kliknij <strong>Zalicz ustnie</strong>. Przyciski wrażliwe (zaliczanie ustne i zerowanie postępów) są chronione <strong>bramką rodzica</strong> — prostym mnożeniem dwóch liczb. Po odblokowaniu dostęp działa do opuszczenia zakładki.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="shrink-0 font-semibold tabular-nums text-emerald-700">3.</span>
              <span>
                Wynik quizu przy konkretnym temacie w <strong>Wielkim Quizie</strong> aktualizuje się dopiero wtedy, gdy w rundzie wylosowano co najmniej 3 pytania z tego tematu. Jedno trafione pytanie nie daje 100%.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="shrink-0 font-semibold tabular-nums text-emerald-700">4.</span>
              <span>
                Zainstaluj aplikację na telefonie lub tablecie przyciskiem <strong>Zainstaluj na telefonie</strong> (lub w Safari: <em>Udostępnij → Do ekranu początkowego</em>), aby działała wygodnie na pełnym ekranie i bez internetu.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="shrink-0 font-semibold tabular-nums text-emerald-700">5.</span>
              <span>
                Wszystkie postępy zapisują się wyłącznie w przeglądarce na danym urządzeniu. Gdy pojawi się aktualizacja aplikacji, w rogu ekranu zobaczysz komunikat <em>Dostępna nowa wersja — Odśwież</em>.
              </span>
            </li>
          </ol>
        </section>
      </div>

      {/* Changelog */}
      <section
        aria-label="Historia zmian"
        className="rounded-3xl border border-stone-200 bg-white p-5 sm:p-6 space-y-5"
      >
        <div className="flex items-center gap-3 border-b border-stone-100 pb-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-stone-100 text-stone-700">
            <History className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-stone-900">
              Historia zmian
            </h2>
            <p className="text-xs text-stone-500">Najważniejsze etapy rozwoju aplikacji</p>
          </div>
        </div>

        <div className="divide-y divide-stone-100">
          {CHANGELOG.map((entry) => {
            const isExpanded = Boolean(expandedVersions[entry.version]);
            const buttonId = `changelog-toggle-${entry.version}`;
            const panelId = `changelog-panel-${entry.version}`;

            return (
              <div key={entry.version}>
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  onClick={() => toggleVersion(entry.version)}
                  className="flex min-h-[44px] w-full items-center justify-between gap-3 py-3 text-left transition-colors hover:bg-stone-50/80 rounded-lg px-1.5 -mx-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <span className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <span className="font-display text-lg font-semibold tabular-nums text-blue-700">
                      v{entry.version}
                    </span>
                    <span className="text-sm font-semibold text-stone-900">{entry.title}</span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-stone-500 transition-transform ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isExpanded && (
                  <div id={panelId} role="region" aria-labelledby={buttonId} className="pb-4 pt-1">
                    <ul className="space-y-1.5 pl-4 text-sm leading-relaxed text-stone-600 list-disc">
                      {entry.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Legal Documents & Third-Party Notices */}
      <LegalDocumentsSection />

      {/* Author & Contact */}
      <section
        aria-label="Autor i dane kontaktowe"
        className="rounded-3xl border border-stone-200 bg-stone-50 p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-700 border border-stone-200">
            <User className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-stone-900">
              Autor i kontakt
            </h2>
            <p className="text-xs text-stone-500">
              Uwagi, zgłoszenia błędów i propozycje nowych treści
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-2xl border border-stone-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-base font-semibold text-stone-900">mgr Krzysztof Jureczek</p>
            <a
              href={`mailto:${authorEmail}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:underline"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{authorEmail}</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => void handleCopyEmail()}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-4 py-2 text-xs font-semibold text-stone-800 transition-colors hover:bg-stone-100 whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span>Skopiowano adres</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-stone-500" aria-hidden="true" />
                <span>Kopiuj e-mail</span>
              </>
            )}
          </button>
        </div>

        <p className="flex items-start gap-2 text-xs leading-relaxed text-stone-500">
          <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-stone-400" aria-hidden="true" />
          <span>
            W razie zauważenia literówki lub propozycji dodania kolejnej modlitwy czy zestawu pytań, proszę o wiadomość e-mail z nazwą tematu.
          </span>
        </p>
      </section>
    </div>
  );
}
