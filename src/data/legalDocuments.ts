export interface LegalDocSection {
  heading: string;
  items: string[];
  bulletsAfterIndex?: Record<number, string[]>;
  closingParagraph?: string;
}

export interface ThirdPartyLibraryEntry {
  name: string;
  version: string;
  author: string;
  license: string;
  kind: 'runtime' | 'font' | 'build';
}

export interface MaterialSourceEntry {
  title: string;
  origin: string;
  status: string;
}

export const LEGAL_DOC_META = {
  version: '1.0',
  effectiveDate: '28 grudnia 2026 r.',
  author: 'mgr Krzysztof Jureczek',
  email: 'kjureczek@proton.me',
};

export const LICENSE_SECTIONS: LegalDocSection[] = [
  {
    heading: '1. Postanowienia ogólne',
    items: [
      'Niniejsza licencja określa zasady korzystania z programu komputerowego pod nazwą „Mały Katechizm”, zwanego dalej „Programem”.',
      'Program jest prywatnym, niekomercyjnym projektem autorskim udostępnianym bezpłatnie w celach edukacyjnych.',
      'Licencjodawcą jest autor Programu, w zakresie praw, które rzeczywiście mu przysługują.',
      'Licencja nie obejmuje praw do elementów Programu, do których prawa przysługują osobom trzecim.',
      'Korzystanie z Programu nie oznacza nabycia jego własności ani przeniesienia autorskich praw majątkowych.',
      'Niniejsza licencja nie jest licencją open source ani licencją typu freeware w rozumieniu udzielenia nieograniczonego prawa do dalszego rozpowszechniania i modyfikowania kodu.',
    ],
  },
  {
    heading: '2. Zakres licencji',
    items: [
      'Autor udziela użytkownikowi nieodpłatnej, niewyłącznej i nieprzenoszalnej licencji na korzystanie z Programu w zakresie określonym w niniejszym dokumencie.',
      'Licencja obejmuje korzystanie z Programu w celach:',
      'Dozwolone jest w szczególności:',
      'Korzystanie z Programu w ramach nieodpłatnych zajęć edukacyjnych nie stanowi samo w sobie udzielenia prawa do kopiowania lub rozpowszechniania kodu źródłowego.',
    ],
    bulletsAfterIndex: {
      1: [
        'prywatnych;',
        'rodzinnych;',
        'edukacyjnych;',
        'dydaktycznych;',
        'katechetycznych;',
        'szkolnych;',
        'parafialnych;',
        'niekomercyjnych.',
      ],
      2: [
        'uruchamianie Programu w przeglądarce internetowej;',
        'korzystanie z Programu na komputerach, tabletach i telefonach;',
        'instalowanie Programu jako aplikacji PWA;',
        'korzystanie z funkcji dostępnych offline po pobraniu wymaganych zasobów;',
        'wyświetlanie Programu podczas zajęć edukacyjnych, lekcji, spotkań i katechez;',
        'korzystanie z Programu przez nauczycieli, katechetów, uczniów i członków rodzin;',
        'udostępnianie innym osobom oficjalnego adresu internetowego Programu.',
      ],
    },
  },
  {
    heading: '3. Ograniczenia licencji',
    items: [
      'Bez uprzedniej pisemnej zgody autora, z zastrzeżeniem wyjątków wynikających z bezwzględnie obowiązujących przepisów prawa, zabrania się:',
    ],
    bulletsAfterIndex: {
      0: [
        'kopiowania i rozpowszechniania całości lub istotnych części kodu źródłowego Programu;',
        'publikowania zmodyfikowanych kopii Programu;',
        'tworzenia i rozpowszechniania opracowań Programu;',
        'wykorzystywania Programu lub jego elementów do tworzenia produktów komercyjnych;',
        'odsprzedawania Programu lub udostępniania go w ramach płatnych usług;',
        'usuwania oznaczeń autorstwa, informacji o licencji lub innych informacji o prawach, jeżeli takie oznaczenia występują;',
        'przedstawiania Programu jako własnego autorstwa przez osobę inną niż rzeczywisty autor.',
      ],
    },
    closingParagraph:
      'Powyższe ograniczenia nie wyłączają czynności, na które zezwalają bezwzględnie obowiązujące przepisy prawa, w tym odpowiednie przepisy o dozwolonym użytku oraz ochronie programów komputerowych.',
  },
  {
    heading: '4. Publiczne repozytorium GitHub',
    items: [
      'Publiczne udostępnienie repozytorium Programu w serwisie GitHub nie oznacza udzielenia licencji open source.',
      'Użytkownicy GitHub mogą korzystać z funkcji serwisu, takich jak przeglądanie publicznego repozytorium, w zakresie wynikającym z aktualnych warunków korzystania z GitHub.',
      'Ewentualne uprawnienia techniczne lub licencyjne wynikające z warunków GitHub nie oznaczają udzielenia przez autora ogólnej zgody na dalsze rozpowszechnianie, modyfikowanie lub komercyjne wykorzystywanie Programu.',
      'Niniejsza licencja nie ogranicza uprawnień, których nie można wyłączyć na podstawie warunków korzystania z GitHub lub bezwzględnie obowiązujących przepisów prawa.',
    ],
  },
  {
    heading: '5. Prawa do kodu i elementów autorskich',
    items: [
      'Autorskie prawa majątkowe do kodu źródłowego, dokumentacji, układu i innych elementów Programu przysługują ich twórcom w zakresie, w jakim elementy te spełniają ustawowe przesłanki ochrony i prawa te rzeczywiście im przysługują.',
      'Autor zachowuje prawa do własnych utworów i twórczych opracowań zawartych w Programie.',
      'Ochrona nie obejmuje samych idei, metod, zasad działania, koncepcji ani innych elementów wyłączonych spod ochrony na mocy przepisów prawa.',
      'Licencja nie obejmuje praw, które przysługują osobom trzecim.',
    ],
  },
  {
    heading: '6. Grafiki i materiały wygenerowane przy użyciu sztucznej inteligencji',
    items: [
      'Część grafik i elementów wizualnych Programu została wygenerowana z wykorzystaniem narzędzi sztucznej inteligencji Google AI Studio.',
      'Autor nie przypisuje sobie automatycznie autorskich praw majątkowych do materiałów wygenerowanych autonomicznie przez sztuczną inteligencję.',
      'Ochrona prawna poszczególnych materiałów zależy od ich charakteru oraz zakresu twórczego wkładu człowieka.',
      'Licencja obejmuje wyłącznie te prawa do materiałów wizualnych, które rzeczywiście przysługują autorowi, w szczególności prawa do własnych twórczych opracowań, modyfikacji i kompozycji, jeżeli spełniają ustawowe przesłanki ochrony.',
      'Sam fakt wykorzystania Google AI Studio nie oznacza, że każdy wygenerowany materiał jest utworem chronionym prawem autorskim ani że autorowi przysługują do niego wyłączne prawa.',
      'Warunki korzystania z narzędzia, za pomocą którego wygenerowano materiał, pozostają odrębną kwestią i nie są zastępowane niniejszą licencją.',
      'W przypadku materiałów, w których występuje twórczy wkład człowieka, zaleca się zachowanie użytych promptów, historii edycji oraz kolejnych wersji grafik.',
    ],
  },
  {
    heading: '7. Biblioteki, fonty, ikony i inne materiały zewnętrzne',
    items: [
      'Program może zawierać biblioteki programistyczne, fonty, ikony i inne elementy udostępniane na podstawie odrębnych licencji.',
      'Elementy te nie są objęte niniejszą licencją w zakresie, w jakim obowiązują dla nich odrębne warunki.',
      'Użytkownik korzystający z tych elementów zobowiązany jest respektować właściwe dla nich licencje.',
      'Wykaz zidentyfikowanych komponentów i materiałów zewnętrznych został udostępniony w sekcji „Biblioteki i licencje zewnętrzne” oraz w pliku THIRD_PARTY_NOTICES.md.',
      'Nie należy interpretować niniejszej licencji jako przenoszącej na autora Programu prawa do bibliotek, fontów, ikon lub innych materiałów osób trzecich.',
    ],
  },
  {
    heading: '8. Teksty religijne i materiały edukacyjne',
    items: [
      'Program może zawierać teksty, modlitwy, cytaty, opracowania i materiały edukacyjne pochodzące z różnych źródeł.',
      'Niniejsza licencja obejmuje takie materiały wyłącznie w zakresie praw, które rzeczywiście przysługują autorowi Programu.',
      'Nie obejmuje ona automatycznie praw do współczesnych przekładów Pisma Świętego, cudzych opracowań, komentarzy ani innych chronionych materiałów.',
      'Korzystanie z materiałów osób trzecich odbywa się na zasadach wynikających z właściwych przepisów i licencji.',
      'Informacje o źródłach i licencjach materiałów są podawane w dokumentacji Programu, jeżeli są wymagane lub możliwe do ustalenia.',
    ],
  },
  {
    heading: '9. Dozwolony użytek i prawa ustawowe',
    items: [
      'Niniejsza licencja nie wyłącza ani nie ogranicza praw użytkownika wynikających z bezwzględnie obowiązujących przepisów prawa.',
      'W szczególności nie wyłącza dozwolonego użytku osobistego, edukacyjnego ani innych wyjątków i ograniczeń prawa autorskiego, o ile spełnione są przesłanki ich zastosowania.',
      'W odniesieniu do programów komputerowych zachowane pozostają uprawnienia wynikające z przepisów dotyczących legalnego korzystania, kopii zapasowych, obserwowania, badania i testowania funkcjonowania programu oraz interoperacyjności, w zakresie określonym ustawą.',
      'Postanowienia licencji nie mogą być interpretowane jako wyłączające prawa, których nie można wyłączyć umową.',
    ],
  },
  {
    heading: '10. Bezpłatność',
    items: [
      'Korzystanie z Programu na warunkach niniejszej licencji jest bezpłatne.',
      'Autor nie pobiera opłat za korzystanie z Programu.',
      'Licencja nie upoważnia osób trzecich do pobierania opłat za udostępnianie Programu jako własnego produktu.',
      'Ewentualne koszty dostępu do Internetu, transferu danych lub usług zewnętrznych ponoszone są zgodnie z umowami użytkownika z ich dostawcami.',
    ],
  },
  {
    heading: '11. Dostępność i odpowiedzialność',
    items: [
      'Program jest udostępniany w stanie, w jakim został przygotowany, w celach edukacyjnych.',
      'Autor dokłada starań, aby Program działał prawidłowo, jednak nie gwarantuje jego nieprzerwanej dostępności ani zgodności ze wszystkimi urządzeniami, przeglądarkami i konfiguracjami.',
      'Niektóre funkcje mogą zależeć od możliwości przeglądarki, systemu operacyjnego, dostępności połączenia internetowego lub innych czynników zewnętrznych.',
      'Żadne postanowienie niniejszej licencji nie wyłącza odpowiedzialności, której wyłączenie jest niedopuszczalne na podstawie bezwzględnie obowiązujących przepisów prawa, w szczególności odpowiedzialności za szkodę wyrządzoną umyślnie.',
    ],
  },
  {
    heading: '12. Naruszenie licencji',
    items: [
      'W przypadku stwierdzenia naruszenia praw do elementów Programu autor może podjąć działania przewidziane przez obowiązujące przepisy prawa.',
      'Przed podjęciem działań autor może, w miarę możliwości, zwrócić się o dobrowolne zaprzestanie naruszeń.',
      'Niniejszy punkt nie ogranicza ustawowych środków ochrony praw autorskich.',
    ],
  },
  {
    heading: '13. Zmiany licencji',
    items: [
      'Autor może aktualizować niniejszą licencję w kolejnych wersjach Programu.',
      'Zmiany nie powodują automatycznego pozbawienia użytkowników praw, które zostały im skutecznie udzielone na podstawie wcześniejszej wersji licencji, chyba że bezwzględnie obowiązujące przepisy stanowią inaczej.',
      'W dokumentacji należy wskazać datę i wersję aktualnie obowiązującej licencji.',
    ],
  },
  {
    heading: '14. Prawo właściwe',
    items: [
      'W zakresie, w jakim jest to dopuszczalne, do niniejszej licencji stosuje się prawo polskie, z uwzględnieniem bezwzględnie obowiązujących przepisów mających zastosowanie do użytkownika.',
    ],
  },
  {
    heading: '15. Kontakt',
    items: [
      'W sprawach dotyczących licencji, praw autorskich i wykorzystania Programu można skontaktować się z autorem pod adresem e-mail: kjureczek@proton.me.',
    ],
  },
];

export const TERMS_SECTIONS: LegalDocSection[] = [
  {
    heading: '§ 1. Informacje ogólne',
    items: [
      'Niniejszy dokument określa zasady korzystania z aplikacji edukacyjnej „Mały Katechizm”, zwanej dalej „Aplikacją”.',
      'Aplikacja jest prywatnym, niekomercyjnym projektem autorskim udostępnianym bezpłatnie.',
      'Aplikacja została przygotowana w celu wspierania nauki i utrwalania podstawowych treści katechizmowych.',
      'Aplikacja może być wykorzystywana do celów prywatnych, rodzinnych, edukacyjnych, szkolnych, dydaktycznych i katechetycznych.',
      'Autor nie prowadzi działalności gospodarczej związanej z Aplikacją ani nie oferuje jej jako odpłatnej usługi.',
      'Korzystanie z Aplikacji jest bezpłatne.',
      'Aplikacja nie wymaga zakładania konta użytkownika.',
      'Aplikacja nie oferuje płatnych funkcji, subskrypcji ani zakupów w aplikacji.',
      'Aplikacja nie wyświetla reklam ani nie wykorzystuje celowych mechanizmów śledzenia użytkowników.',
      'Regulamin ma charakter informacyjny i określa zasady korzystania z projektu oraz ograniczenia wynikające z praw autorskich. Nie stanowi deklaracji prowadzenia działalności gospodarczej ani zawodowego świadczenia usług.',
    ],
  },
  {
    heading: '§ 2. Definicje',
    items: [
      'Aplikacja – program komputerowy „Mały Katechizm” wraz z jego interfejsem, funkcjonalnościami, materiałami edukacyjnymi i dokumentacją.',
      'Autor – osoba, która stworzyła Aplikację lub posiada prawa do jej poszczególnych elementów w zakresie, w jakim prawa te jej przysługują.',
      'Użytkownik – osoba korzystająca z Aplikacji.',
      'PWA – aplikacja internetowa umożliwiająca m.in. instalację na urządzeniu i korzystanie z części funkcji bez aktywnego połączenia internetowego.',
      'Materiały – teksty, grafiki, ilustracje, pytania, odpowiedzi, ćwiczenia, elementy interfejsu i inne treści udostępnione w Aplikacji.',
      'Urządzenie – komputer, tablet, telefon lub inne urządzenie umożliwiające uruchomienie Aplikacji.',
    ],
  },
  {
    heading: '§ 3. Przeznaczenie Aplikacji',
    items: [
      'Aplikacja ma charakter edukacyjny.',
      'Jej celem jest ułatwienie poznawania, powtarzania i utrwalania treści katechizmowych.',
      'Aplikacja może zawierać w szczególności:',
      'Aplikacja nie zastępuje nauczania religii, katechezy, pracy nauczyciela, katechety ani indywidualnego kierownictwa duchowego.',
      'Materiały mają służyć jako pomoc dydaktyczna i mogą wymagać uzupełnienia o komentarz nauczyciela, katechety lub opiekuna.',
      'Użytkownik powinien uwzględniać, że materiały edukacyjne mogą być rozwijane i aktualizowane.',
    ],
    bulletsAfterIndex: {
      2: [
        'materiały tekstowe;',
        'pytania i odpowiedzi;',
        'quizy;',
        'gry edukacyjne;',
        'ćwiczenia utrwalające;',
        'wyjaśnienia zagadnień;',
        'elementy multimedialne;',
        'funkcje ułatwiające naukę.',
      ],
    },
  },
  {
    heading: '§ 4. Warunki korzystania',
    items: [
      'Korzystanie z Aplikacji nie wymaga rejestracji ani podawania danych osobowych.',
      'Aplikacja może być uruchamiana bezpośrednio w przeglądarce internetowej.',
      'Użytkownik może zainstalować Aplikację jako PWA, jeżeli jego przeglądarka i system operacyjny obsługują taką funkcję.',
      'Korzystanie z trybu offline wymaga wcześniejszego pobrania zasobów Aplikacji i prawidłowego działania mechanizmu PWA.',
      'Zakres funkcji dostępnych offline może zależeć od wersji Aplikacji, przeglądarki i urządzenia.',
      'Niektóre funkcje mogą wymagać połączenia internetowego.',
      'Użytkownik powinien korzystać z aktualnej wersji przeglądarki internetowej.',
      'Autor nie gwarantuje działania Aplikacji na każdym urządzeniu, systemie operacyjnym ani w każdej konfiguracji przeglądarki.',
      'Użytkownik może zakończyć korzystanie z Aplikacji w dowolnym momencie, zamykając kartę przeglądarki lub odinstalowując PWA.',
    ],
  },
  {
    heading: '§ 5. Zasady korzystania z Aplikacji',
    items: [
      'Użytkownik może korzystać z Aplikacji bezpłatnie w zakresie określonym w licencji.',
      'Dozwolone jest wykorzystywanie Aplikacji podczas:',
      'Dozwolone jest udostępnianie innym osobom oficjalnego adresu internetowego Aplikacji.',
      'Korzystanie z Aplikacji powinno odbywać się z poszanowaniem praw autorskich autora oraz osób trzecich.',
      'Użytkownik nie może przedstawiać Aplikacji jako własnego projektu ani usuwać oznaczeń autorstwa w celu wprowadzenia innych osób w błąd.',
      'Użytkownik nie może wykorzystywać Aplikacji w sposób sprzeczny z prawem.',
      'Szczegółowe zasady dotyczące kopiowania, rozpowszechniania i modyfikowania elementów Aplikacji określa plik LICENSE.md.',
    ],
    bulletsAfterIndex: {
      1: [
        'nauki indywidualnej;',
        'zajęć rodzinnych;',
        'lekcji religii;',
        'katechezy;',
        'zajęć edukacyjnych;',
        'spotkań parafialnych;',
        'niekomercyjnych zajęć dydaktycznych.',
      ],
    },
  },
  {
    heading: '§ 6. Przechowywanie postępów i ustawień',
    items: [
      'Aplikacja może zapisywać wybrane ustawienia, postępy i wyniki nauki lokalnie w pamięci przeglądarki użytkownika.',
      'Dane te są przechowywane na urządzeniu użytkownika z wykorzystaniem pamięci lokalnej przeglądarki (localStorage: postępy tematów, łączna liczba wygranych gier, wybór tematów do nauki, historia wylosowanych pytań i pozycji odpowiedzi oraz przesunięcia zakrywania słów).',
      'Zapisane postępy nie są automatycznie synchronizowane pomiędzy urządzeniami ani profilami przeglądarek.',
      'Użytkownik może utracić zapisane dane w przypadku:',
      'Autor nie gwarantuje możliwości odzyskania postępów utraconych z przyczyn niezależnych od Aplikacji.',
      'Jeżeli przeglądarka nie pozwala na zapis danych, Aplikacja może nadal działać, jednak postępy mogą nie zostać zachowane po zamknięciu lub odświeżeniu strony.',
      'Aplikacja nie przesyła postępów użytkownika do zewnętrznego serwera ani nie tworzy kont użytkowników w celu ich przechowywania.',
      'W przypadku zmiany sposobu przetwarzania lub przechowywania danych informacje w dokumentacji powinny zostać odpowiednio zaktualizowane.',
    ],
    bulletsAfterIndex: {
      3: [
        'wyczyszczenia danych przeglądarki;',
        'usunięcia pamięci witryny;',
        'zmiany urządzenia;',
        'zmiany profilu przeglądarki;',
        'używania trybu prywatnego;',
        'ograniczenia dostępu do pamięci lokalnej;',
        'awarii urządzenia lub przeglądarki;',
        'innych zdarzeń wpływających na lokalne przechowywanie danych.',
      ],
    },
  },
  {
    heading: '§ 7. Wymagania techniczne',
    items: [
      'Urządzenie z dostępem do przeglądarki internetowej oraz aktualna przeglądarka obsługująca standardy webowe.',
      'Włączona obsługa JavaScript oraz dostęp do Internetu w celu pierwszego pobrania Aplikacji i jej aktualizacji.',
      'Odpowiednia ilość wolnej pamięci urządzenia.',
      'Niektóre funkcje mogą wykorzystywać możliwości systemu operacyjnego lub przeglądarki, w szczególności syntezę mowy (Web Speech API). Ich działanie zależy od dostępności głosów systemowych i ustawień urządzenia.',
    ],
  },
  {
    heading: '§ 8. Prywatność i dane osobowe',
    items: [
      'Aplikacja została zaprojektowana jako lokalna aplikacja edukacyjna.',
      'Aplikacja nie wymaga podawania imienia, nazwiska, adresu e-mail ani innych danych osobowych w celu korzystania z jej podstawowych funkcji.',
      'Postępy i ustawienia użytkownika są zapisywane lokalnie w pamięci przeglądarki (localStorage).',
      'Autor nie deklaruje kontroli nad danymi technicznymi przetwarzanymi przez dostawcę hostingu, dostawcę przeglądarki, system operacyjny ani inne podmioty zewnętrzne.',
      'Dostawca infrastruktury hostingowej może przetwarzać dane techniczne związane z połączeniem z Aplikacją, zgodnie z własnymi zasadami i dokumentacją.',
      'Korzystanie z funkcji przeglądarkowych, takich jak synteza mowy, może wiązać się z przetwarzaniem danych przez mechanizmy systemowe lub przeglądarkowe. Zakres tego przetwarzania zależy od konkretnego urządzenia i dostawcy.',
      'Jeżeli użytkownik kontaktuje się z autorem za pośrednictwem poczty elektronicznej, w treści wiadomości może przekazać dane osobowe.',
      'Informacje dotyczące przetwarzania danych zawartych w korespondencji powinny być przedstawione w odrębnej informacji o prywatności, jeżeli taki obowiązek wynika z właściwych przepisów.',
      'Szczegółowe zasady dotyczące danych osobowych należy oceniać z uwzględnieniem faktycznego sposobu działania Aplikacji i infrastruktury, na której jest udostępniana.',
    ],
  },
  {
    heading: '§ 9. Materiały i prawa autorskie',
    items: [
      'Aplikacja może zawierać elementy objęte ochroną prawnoautorską.',
      'Prawa do kodu, treści, układu, opracowań i innych elementów przysługują ich twórcom lub uprawnionym podmiotom w zakresie wynikającym z obowiązujących przepisów.',
      'Nie wszystkie materiały znajdujące się w Aplikacji muszą być objęte prawami autora.',
      'Część grafik została wygenerowana przy użyciu Google AI Studio.',
      'Sam fakt wygenerowania grafiki za pomocą narzędzia AI nie oznacza automatycznie powstania autorskich praw majątkowych po stronie autora Aplikacji.',
      'Zakres ochrony poszczególnych materiałów zależy od ich charakteru i ewentualnego twórczego wkładu człowieka.',
      'Aplikacja korzysta z bibliotek, fontów, ikon i innych elementów zewnętrznych udostępnianych na odrębnych licencjach.',
      'Aplikacja może zawierać materiały religijne lub edukacyjne pochodzące ze źródeł zewnętrznych. Ich wykorzystanie podlega właściwym przepisom i warunkom licencyjnym.',
      'Szczegółowe zasady korzystania z Programu określa licencja (LICENSE.md).',
      'Wykaz rozpoznanych materiałów i komponentów zewnętrznych jest dostępny w sekcji „Biblioteki i licencje zewnętrzne” oraz w pliku THIRD_PARTY_NOTICES.md.',
    ],
  },
  {
    heading: '§ 10. Aktualizacje i dostępność',
    items: [
      'Autor może rozwijać i aktualizować Aplikację.',
      'Aktualizacje mogą obejmować poprawki błędów, zmiany techniczne, poprawę dostępności i rozwój funkcjonalności.',
      'Aktualizacja może wymagać ponownego pobrania zasobów przez przeglądarkę.',
      'Autor dokłada starań, aby aktualizacje nie powodowały utraty lokalnych postępów użytkownika.',
      'Nie można jednak zagwarantować zachowania danych w każdej konfiguracji urządzenia i przeglądarki.',
      'Autor może czasowo ograniczyć dostępność Aplikacji z przyczyn technicznych lub organizacyjnych.',
      'Autor może zakończyć rozwijanie lub udostępnianie projektu.',
      'Zakończenie udostępniania Aplikacji nie oznacza obowiązku zapewnienia dalszego działania infrastruktury zewnętrznej.',
    ],
  },
  {
    heading: '§ 11. Charakter edukacyjny i odpowiedzialność',
    items: [
      'Aplikacja jest pomocą edukacyjną.',
      'Autor dokłada starań, aby materiały były poprawne i użyteczne, jednak nie gwarantuje braku błędów redakcyjnych, merytorycznych lub technicznych.',
      'Wyniki quizów i ćwiczeń mają charakter pomocniczy i nie stanowią formalnej oceny szkolnej ani katechetycznej.',
      'Aplikacja nie zastępuje nauczyciela, katechety, podręczników ani innych materiałów wykorzystywanych w procesie nauczania.',
      'Użytkownik powinien uwzględniać możliwość wystąpienia błędów w działaniu urządzenia, przeglądarki lub samej Aplikacji.',
      'Autor nie gwarantuje nieprzerwanej dostępności Aplikacji.',
      'Autor nie ponosi odpowiedzialności za utratę danych wynikającą wyłącznie z działań użytkownika, awarii urządzenia, ustawień przeglądarki lub działania podmiotów zewnętrznych, z zastrzeżeniem bezwzględnie obowiązujących przepisów prawa.',
      'Żadne postanowienie niniejszego regulaminu nie wyłącza odpowiedzialności za szkodę wyrządzoną umyślnie ani innych form odpowiedzialności, których nie można wyłączyć na podstawie prawa.',
      'Postanowienia regulaminu nie ograniczają praw przysługujących użytkownikowi na podstawie bezwzględnie obowiązujących przepisów.',
    ],
  },
  {
    heading: '§ 12. Zgłaszanie problemów',
    items: [
      'Użytkownik może dobrowolnie zgłosić zauważony błąd, nieprawidłowość lub sugestię dotyczącą Aplikacji.',
      'Zgłoszenia można kierować na adres: kjureczek@proton.me.',
      'Zgłoszenie powinno, w miarę możliwości, zawierać opis problemu, informację o urządzeniu, nazwę i wersję przeglądarki oraz kroki pozwalające odtworzyć problem.',
      'Nie należy przesyłać haseł, danych logowania ani innych informacji poufnych.',
      'Zgłoszenia mają charakter dobrowolny.',
      'Autor może, w miarę możliwości i dostępnego czasu, udzielić odpowiedzi lub uwzględnić zgłoszenie w przyszłej aktualizacji.',
      'Niniejszy punkt nie stanowi deklaracji prowadzenia ustawowego postępowania reklamacyjnego, jeżeli odpowiednie przepisy nie mają zastosowania do charakteru projektu.',
    ],
  },
  {
    heading: '§ 13. Zmiany regulaminu',
    items: [
      'Autor może aktualizować regulamin w przypadku zmian w Aplikacji, sposobie jej udostępniania lub obowiązujących przepisach prawa.',
      'Aktualna wersja dokumentu powinna być dostępna w Aplikacji oraz w repozytorium projektu.',
      'W dokumencie należy wskazywać numer wersji i datę aktualizacji.',
      'Zmiany nie mogą być interpretowane jako ograniczenie praw użytkownika wynikających z bezwzględnie obowiązujących przepisów prawa.',
      'W przypadku istotnej zmiany sposobu działania Aplikacji należy odpowiednio zaktualizować informacje dotyczące prywatności i danych użytkownika.',
    ],
  },
  {
    heading: '§ 14. Charakter prawny projektu',
    items: [
      'Aplikacja jest prywatnym i niekomercyjnym projektem autorskim.',
      'Autor nie deklaruje prowadzenia działalności gospodarczej związanej z Aplikacją.',
      'Niniejszy regulamin opisuje zasady korzystania z projektu, ale sam w sobie nie stanowi oświadczenia o prowadzeniu działalności gospodarczej ani zawodowej.',
      'Zastosowanie przepisów dotyczących usług świadczonych drogą elektroniczną zależy od rzeczywistego charakteru działalności i okoliczności udostępniania Aplikacji.',
      'Jeżeli charakter projektu ulegnie zmianie, w szczególności gdyby Aplikacja stała się elementem działalności zarobkowej lub zawodowej, regulamin powinien zostać ponownie zweryfikowany pod kątem obowiązujących przepisów.',
    ],
  },
  {
    heading: '§ 15. Postanowienia końcowe',
    items: [
      'W sprawach nieuregulowanych niniejszym dokumentem zastosowanie mają właściwe przepisy prawa.',
      'W zakresie, w jakim jest to dopuszczalne, do zasad korzystania z Aplikacji stosuje się prawo polskie.',
      'Jeżeli którekolwiek postanowienie regulaminu okaże się nieważne lub bezskuteczne, nie wpływa to automatycznie na ważność pozostałych postanowień.',
      'Regulamin jest udostępniany bezpłatnie w formie elektronicznej.',
      'Użytkownik może zapoznać się z jego treścią w dowolnym momencie korzystania z Aplikacji.',
    ],
  },
  {
    heading: '§ 16. Kontakt',
    items: [
      'W sprawach dotyczących działania Aplikacji, regulaminu i zasad korzystania można skontaktować się z autorem pod adresem e-mail: kjureczek@proton.me.',
    ],
  },
];

export const MATERIAL_SOURCES: MaterialSourceEntry[] = [
  {
    title: 'Grafiki ilustracyjne (3 pliki WebP)',
    origin: 'Wygenerowano przy użyciu Google AI Studio',
    status:
      'Brak automatycznych praw autorskich do materiałów wygenerowanych autonomicznie przez AI; zakres ochrony zależy od twórczego wkładu człowieka.',
  },
  {
    title: 'Ikony aplikacji PWA (icon.svg, ikony PNG)',
    origin: 'Projekt aplikacji (szczegółowe pochodzenie do potwierdzenia przez autora)',
    status:
      'Jeśli zostały wygenerowane w Google AI Studio, podlegają tym samym zasadom co powyższe grafiki AI.',
  },
  {
    title: 'Tradycyjne modlitwy, przykazania i prawdy wiary',
    origin: 'Tradycja Kościoła katolickiego / przekaz liturgiczno-katechetyczny',
    status:
      'Licencja aplikacji nie przenosi na autora praw do cudzych tekstów, współczesnych przekładów Pisma Świętego ani chronionych opracowań.',
  },
  {
    title: 'Wyjaśnienia tematów w Słowniku i pytania quizowe',
    origin: 'Opracowania przygotowane dla projektu (z nawiązaniem do Katechizmu Kościoła Katolickiego i Kompendium Katechizmu)',
    status:
      'Licencja obejmuje wyłącznie prawa rzeczywiście przysługujące autorowi; szczegółowe źródła redakcyjne mogą podlegać dodatkowej weryfikacji.',
  },
  {
    title: 'Synteza mowy (lektor PL)',
    origin: 'Web Speech API przeglądarki / systemu operacyjnego użytkownika',
    status:
      'Funkcja zewnętrzna systemu użytkownika; nie jest biblioteką dołączaną do aplikacji.',
  },
];

export const THIRD_PARTY_LIBRARIES: ThirdPartyLibraryEntry[] = [
  { name: 'react', version: '19.3.1', author: 'Meta Platforms, Inc. i współautorzy', license: 'MIT', kind: 'runtime' },
  { name: 'react-dom', version: '19.3.1', author: 'Meta Platforms, Inc. i współautorzy', license: 'MIT', kind: 'runtime' },
  { name: 'lucide-react', version: '0.546.0', author: 'Eric Fennis', license: 'ISC', kind: 'runtime' },
  { name: 'workbox-window', version: '7.4.1', author: 'Google LLC / Workbox', license: 'MIT', kind: 'runtime' },
  { name: '@fontsource-variable/fraunces', version: '5.3.2', author: 'The Fraunces Project Authors', license: 'OFL-1.1', kind: 'font' },
  { name: '@fontsource/plus-jakarta-sans', version: '6.0.1', author: 'The Plus Jakarta Sans Project Authors', license: 'OFL-1.1', kind: 'font' },
  { name: 'vite', version: '8.4.1', author: 'Evan You', license: 'MIT', kind: 'build' },
  { name: '@vitejs/plugin-react', version: '6.3.1', author: 'Evan You', license: 'MIT', kind: 'build' },
  { name: 'vite-plugin-pwa', version: '2.0.0', author: 'Anthony Fu', license: 'MIT', kind: 'build' },
  { name: 'tailwindcss', version: '4.3.5', author: 'Tailwind Labs', license: 'MIT', kind: 'build' },
  { name: '@tailwindcss/vite', version: '4.3.5', author: 'Tailwind Labs', license: 'MIT', kind: 'build' },
  { name: 'typescript', version: '7.0.2', author: 'Microsoft Corp.', license: 'Apache-2.0', kind: 'build' },
  { name: 'vitest', version: '5.1.2', author: 'Anthony Fu', license: 'MIT', kind: 'build' },
  { name: '@types/node', version: '22.20.7', author: 'DefinitelyTyped', license: 'MIT', kind: 'build' },
  { name: '@types/react', version: '19.3.3', author: 'DefinitelyTyped', license: 'MIT', kind: 'build' },
  { name: '@types/react-dom', version: '19.3.0', author: 'DefinitelyTyped', license: 'MIT', kind: 'build' },
];
