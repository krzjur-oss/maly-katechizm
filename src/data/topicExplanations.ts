import { TopicExplanation } from '../types/catechism';

/**
 * Pełne wyjaśnienia dla 12 podstawowych tematów (modlitwy, przykazania, główne prawdy wiary).
 * Powiązane z katalogiem tematów przez `topicId` — bez ingerencji w oryginalne teksty w `catechismData.ts`.
 *
 * Aby zaktualizować lub dodać wyjaśnienie dla kolejnego tematu (np. 13–28),
 * wystarczy dopisać nowy wpis z odpowiadającym `topicId` z `CATECHISM_TOPICS`.
 */
export const TOPIC_EXPLANATIONS: Record<string, TopicExplanation> = {
  'znak-krzyza': {
    topicId: 'znak-krzyza',
    sections: [
      {
        title: 'Znaczenie',
        paragraphs: [
          'Znak krzyża jest krótkim wyznaniem wiary w jednego Boga w trzech Osobach: Ojca, Syna i Ducha Świętego. Przypomina także o Jezusie Chrystusie, który umarł za nas na krzyżu i zmartwychwstał.',
          'Wykonując znak krzyża, rozpoczynamy modlitwę i powierzamy siebie Bogu.',
        ],
      },
      {
        title: 'Jak wykonać znak krzyża?',
        paragraphs: [
          'W tradycji łacińskiej prawą dłonią dotykamy kolejno czoła, piersi, lewego i prawego ramienia. Wypowiadamy przy tym słowa:',
          '„W imię Ojca i Syna, i Ducha Świętego. Amen”.',
        ],
      },
      {
        title: 'Co oznacza „Amen”?',
        paragraphs: [
          'Słowo „Amen” wyraża naszą zgodę i potwierdzenie tego, co wypowiadamy. Można je rozumieć jako: „Niech tak będzie” lub „Tak wierzę”.',
        ],
      },
      {
        title: 'Kiedy czynimy znak krzyża?',
        paragraphs: [
          'Na początku i na zakończenie modlitwy, przed posiłkiem, przed ważnym zadaniem oraz wtedy, gdy chcemy świadomie powierzyć się Bogu.',
        ],
      },
      {
        title: 'Przykład z życia',
        paragraphs: [
          'Przed wyjściem do szkoły, pracy lub rozpoczęciem nauki możesz uczynić znak krzyża i krótko poprosić Boga o pomoc na cały dzień.',
        ],
      },
    ],
  },

  'ojcze-nasz': {
    topicId: 'ojcze-nasz',
    sections: [
      {
        title: 'Znaczenie',
        paragraphs: [
          '„Ojcze nasz” to modlitwa, której nauczył nas Jezus. Zwracamy się w niej do Boga jako do Ojca i powierzamy Mu nasze życie oraz potrzeby innych ludzi. Prosimy o to, by wypełniała się Jego wola, a także o codzienny chleb, przebaczenie i pomoc w walce ze złem.',
        ],
      },
      {
        title: 'Wyjaśnienie słów i próśb',
        quotes: [
          {
            phrase: 'Ojcze nasz, któryś jest w niebie',
            explanation:
              'zwracamy się z ufnością do Boga, który jest naszym Ojcem. Mówiąc „nasz”, pamiętamy, że tworzymy jedną rodzinę dzieci Bożych.',
          },
          {
            phrase: 'Święć się imię Twoje',
            explanation:
              'prosimy, aby Bóg był poznawany i czczony, a nasze życie ukazywało Jego dobroć.',
          },
          {
            phrase: 'Przyjdź królestwo Twoje',
            explanation:
              'prosimy, aby Boże królestwo wzrastało wśród nas i aby wypełniła się obietnica jego ostatecznego nadejścia.',
          },
          {
            phrase: 'Bądź wola Twoja jako w niebie, tak i na ziemi',
            explanation: 'prosimy o gotowość rozpoznawania i wypełniania woli Boga.',
          },
          {
            phrase: 'Chleba naszego powszedniego daj nam dzisiaj',
            explanation:
              'prosimy o to, co jest potrzebne do życia, i pamiętamy również o tych, którym brakuje jedzenia i bezpieczeństwa.',
          },
          {
            phrase: 'Odpuść nam nasze winy, jako i my odpuszczamy naszym winowajcom',
            explanation:
              'prosimy Boga o przebaczenie oraz uczymy się przebaczać tym, którzy nas zranili.',
          },
          {
            phrase: 'I nie wódź nas na pokuszenie',
            explanation:
              'prosimy Boga, aby pomagał nam nie ulegać pokusie i wybierać dobro.',
          },
          {
            phrase: 'Ale nas zbaw ode złego',
            explanation: 'prosimy o uwolnienie od zła i o Bożą pomoc w duchowej walce.',
          },
        ],
      },
      {
        title: 'Kiedy się modlić?',
        paragraphs: [
          'Modlitwę „Ojcze nasz” można odmawiać każdego dnia, podczas Mszy Świętej, modlitwy osobistej i rodzinnej oraz w chwilach radości, niepokoju czy podejmowania ważnych decyzji.',
        ],
      },
      {
        title: 'Przykład z życia',
        paragraphs: [
          'Kiedy trudno Ci komuś przebaczyć, zatrzymaj się przy słowach „jako i my odpuszczamy naszym winowajcom” i poproś Boga o pomoc w pojednaniu.',
        ],
      },
    ],
  },

  'zdrowas-maryjo': {
    topicId: 'zdrowas-maryjo',
    sections: [
      {
        title: 'Znaczenie',
        paragraphs: [
          'W tej modlitwie pozdrawiamy Maryję i prosimy Ją o wstawiennictwo, czyli o modlitwę za nami. Przypominamy sobie również o Jezusie, Synu Bożym, którego Maryja nosiła pod swoim sercem.',
        ],
      },
      {
        title: 'Wyjaśnienie słów',
        quotes: [
          {
            phrase: 'Zdrowaś Maryjo, łaski pełna, Pan z Tobą',
            explanation:
              'nawiązujemy do pozdrowienia anioła Gabriela. Maryja została obdarzona przez Boga szczególną łaską.',
          },
          {
            phrase: 'Błogosławionaś Ty między niewiastami',
            explanation:
              'powtarzamy słowa świętej Elżbiety i uznajemy, że Maryja została wybrana do szczególnej misji.',
          },
          {
            phrase: 'I błogosławiony owoc żywota Twojego, Jezus',
            explanation: 'uwielbiamy Jezusa, Syna Maryi i Syna Bożego.',
          },
          {
            phrase: 'Święta Maryjo, Matko Boża',
            explanation:
              'zwracamy się do Maryi jako Matki Jezusa, który jest prawdziwym Bogiem i prawdziwym człowiekiem.',
          },
          {
            phrase: 'Módl się za nami grzesznymi, teraz i w godzinę śmierci naszej',
            explanation:
              'prosimy Maryję, aby wstawiała się za nami u Boga przez całe nasze życie i w chwili śmierci.',
          },
        ],
      },
      {
        title: 'Kiedy się modlić?',
        paragraphs: [
          'Podczas modlitwy osobistej, rodzinnej, różańca, w chwilach niepokoju oraz wtedy, gdy chcemy zawierzyć Bogu siebie lub innych ludzi przez wstawiennictwo Maryi.',
        ],
      },
      {
        title: 'Przykład z życia',
        paragraphs: [
          'Możesz odmówić „Zdrowaś Maryjo” w intencji osoby chorej, prosząc Maryję o wstawiennictwo za nią.',
        ],
      },
    ],
  },

  'chwala-ojcu': {
    topicId: 'chwala-ojcu',
    sections: [
      {
        title: 'Znaczenie',
        paragraphs: [
          '„Chwała Ojcu” jest krótką modlitwą uwielbienia Trójcy Świętej: Ojca, Syna i Ducha Świętego. Uznajemy w niej wielkość Boga i oddajemy Mu chwałę.',
        ],
      },
      {
        title: 'Wyjaśnienie słów',
        quotes: [
          {
            phrase: 'Chwała Ojcu i Synowi, i Duchowi Świętemu',
            explanation: 'wielbimy jednego Boga w trzech Osobach.',
          },
          {
            phrase: 'Jak była na początku, teraz i zawsze, i na wieki wieków',
            explanation: 'wyznajemy, że Bóg jest wieczny i że Jego chwała trwa zawsze.',
          },
          {
            phrase: 'Amen',
            explanation: 'potwierdzamy naszą wiarę i uwielbienie.',
          },
        ],
      },
      {
        title: 'Kiedy się modlić?',
        paragraphs: [
          'Na zakończenie modlitwy, po dziesiątce różańca, w czasie Liturgii Godzin lub wtedy, gdy chcemy po prostu uwielbić Boga.',
        ],
      },
      {
        title: 'Przykład z życia',
        paragraphs: [
          'Po otrzymaniu dobrej wiadomości możesz podziękować Bogu i odmówić „Chwała Ojcu”.',
        ],
      },
    ],
  },

  'akt-wiary': {
    topicId: 'akt-wiary',
    sections: [
      {
        title: 'Znaczenie',
        paragraphs: [
          'Akt wiary jest modlitwą, w której wyznajemy, że wierzymy Bogu i przyjmujemy prawdy, które objawił i które przekazuje Kościół.',
          'Wiara jest Bożym darem. Pomaga nam poznawać Boga, ufać Mu i patrzeć na życie w świetle Ewangelii.',
        ],
      },
      {
        title: 'Co wyrażamy?',
        paragraphs: [
          'Wyznajemy, że Bóg jest prawdomówny i wierny, dlatego można Mu zaufać. Przyjmujemy wiarę Kościoła i chcemy według niej żyć.',
        ],
      },
      {
        title: 'Kiedy się modlić?',
        paragraphs: [
          'Podczas codziennej modlitwy, przed wyznaniem wiary, w chwilach pytań lub wątpliwości oraz wtedy, gdy chcemy odnowić swoją więź z Bogiem.',
        ],
      },
      {
        title: 'Przykład z życia',
        paragraphs: [
          'Gdy stajesz przed trudnym wyborem, możesz odmówić akt wiary i zapytać siebie, jak postąpić w świetle nauki Jezusa.',
        ],
      },
    ],
  },

  'akt-nadziei': {
    topicId: 'akt-nadziei',
    sections: [
      {
        title: 'Znaczenie',
        paragraphs: [
          'Akt nadziei jest modlitwą ufności w Boże obietnice. Wyznajemy, że dzięki Jezusowi Chrystusowi i Bożej łasce możemy oczekiwać życia wiecznego oraz pomocy potrzebnej do osiągnięcia zbawienia.',
        ],
      },
      {
        title: 'Co wyrażamy?',
        paragraphs: [
          'Ufamy, że Bóg jest wierny i miłosierny. Zwracamy się do Niego o przebaczenie, siłę do czynienia dobra i wytrwanie przy Nim.',
        ],
      },
      {
        title: 'Kiedy się modlić?',
        paragraphs: [
          'W codziennej modlitwie, w trudnościach, chorobie, zniechęceniu lub wtedy, gdy potrzebujemy odnowić zaufanie Bogu.',
        ],
      },
      {
        title: 'Przykład z życia',
        paragraphs: [
          'Po niepowodzeniu możesz odmówić akt nadziei i poprosić Boga o siłę, by rozpocząć od nowa.',
        ],
      },
    ],
  },

  'akt-milosci': {
    topicId: 'akt-milosci',
    sections: [
      {
        title: 'Znaczenie',
        paragraphs: [
          'Akt miłości jest modlitwą, w której wyznajemy miłość do Boga. Odpowiadamy na Jego miłość i wyrażamy pragnienie, aby kochać Go ponad wszystko oraz miłować bliźnich.',
        ],
      },
      {
        title: 'Co wyrażamy?',
        paragraphs: [
          'Miłość do Boga nie polega jedynie na uczuciach. Wyraża się także w zaufaniu, modlitwie, wyborze dobra i trosce o innych ludzi.',
        ],
      },
      {
        title: 'Kiedy się modlić?',
        paragraphs: [
          'Każdego dnia, zwłaszcza wtedy, gdy chcemy świadomie odpowiedzieć na Bożą miłość i prosić o serce otwarte na innych.',
        ],
      },
      {
        title: 'Przykład z życia',
        paragraphs: [
          'Możesz odmówić akt miłości rano, a następnie okazać życzliwość osobie, która potrzebuje pomocy lub cierpliwego wysłuchania.',
        ],
      },
    ],
  },

  'akt-zalu': {
    topicId: 'akt-zalu',
    sections: [
      {
        title: 'Znaczenie',
        paragraphs: [
          'Akt żalu to modlitwa, w której przepraszamy Boga za popełnione grzechy. Wyrażamy smutek z powodu zła oraz pragnienie poprawy i powrotu do Boga.',
        ],
      },
      {
        title: 'Co wyrażamy?',
        paragraphs: [
          'Uznajemy, że zgrzeszyliśmy, ufamy Bożemu miłosierdziu i pragniemy z pomocą łaski Bożej unikać grzechu oraz naprawiać wyrządzone krzywdy.',
        ],
      },
      {
        title: 'Kiedy się modlić?',
        paragraphs: [
          'Podczas codziennego rachunku sumienia, po uświadomieniu sobie grzechu oraz w przygotowaniu do sakramentu pokuty i pojednania.',
        ],
      },
      {
        title: 'Przykład z życia',
        paragraphs: [
          'Jeśli kogoś niesprawiedliwie obraziłeś, przeproś Boga w akcie żalu, a następnie postaraj się przeprosić tę osobę i naprawić wyrządzone zło.',
        ],
      },
    ],
  },

  'dziesiec-przykazan': {
    topicId: 'dziesiec-przykazan',
    intro:
      'Dziesięć przykazań Bożych, nazywanych Dekalogiem, wskazuje drogę życia w przyjaźni z Bogiem i w miłości do drugiego człowieka. Jezus uczy nas odczytywać przykazania w świetle miłości Boga i bliźniego.',
    items: [
      {
        number: '1.',
        title: '„Nie będziesz miał bogów cudzych przede Mną”.',
        meaning:
          'Bóg jest jeden i Jemu należy oddawać cześć. Przykazanie wzywa do wiary, nadziei i miłości oraz do stawiania Boga na pierwszym miejscu.',
        example:
          'Znajduj czas na modlitwę i nie traktuj pieniędzy, popularności czy sukcesu jako najwyższego celu życia.',
      },
      {
        number: '2.',
        title: '„Nie będziesz brał imienia Pana Boga twego nadaremno”.',
        meaning:
          'Imię Boga jest święte. Należy wypowiadać je z szacunkiem i nie używać go lekkomyślnie, w przekleństwach lub do fałszywych przysiąg.',
        example: 'Mów o Bogu z szacunkiem, również wtedy, gdy jesteś zdenerwowany.',
      },
      {
        number: '3.',
        title: '„Pamiętaj, abyś dzień święty święcił”.',
        meaning:
          'Niedziela jest dniem Pańskim. To czas uczestnictwa we Mszy Świętej, modlitwy, odpoczynku, spotkania z bliskimi i czynienia dobra.',
        example:
          'Zaplanuj niedzielę tak, aby znaleźć czas na Eucharystię, odpoczynek i obecność dla rodziny.',
      },
      {
        number: '4.',
        title: '„Czcij ojca swego i matkę swoją”.',
        meaning:
          'Przykazanie wzywa do szacunku, wdzięczności i troski wobec rodziców. Przypomina również o odpowiedzialności członków rodziny za siebie nawzajem.',
        example:
          'Okaż rodzicom szacunek w rozmowie i pomóż im odpowiednio do swoich możliwości.',
      },
      {
        number: '5.',
        title: '„Nie zabijaj”.',
        meaning:
          'Życie człowieka jest darem Boga i należy je szanować. Przykazanie wzywa także do troski o zdrowie i unikania przemocy oraz nienawiści.',
        example: 'Nie stosuj przemocy; pomóż osobie, której dzieje się krzywda.',
      },
      {
        number: '6.',
        title: '„Nie cudzołóż”.',
        meaning:
          'Przykazanie wzywa do czystości oraz szacunku dla ludzkiego ciała i seksualności. Chroni miłość i wierność małżeńską.',
        example: 'Traktuj innych z szacunkiem i dochowuj wierności podjętym zobowiązaniom.',
      },
      {
        number: '7.',
        title: '„Nie kradnij”.',
        meaning:
          'Należy szanować cudzą własność, uczciwie korzystać z dóbr i naprawiać krzywdy wyrządzone przez kradzież lub oszustwo.',
        example:
          'Nie zabieraj cudzych rzeczy; jeśli coś przywłaszczyłeś, oddaj to i postaraj się naprawić szkodę.',
      },
      {
        number: '8.',
        title: '„Nie mów fałszywego świadectwa przeciw bliźniemu swemu”.',
        meaning:
          'Przykazanie wzywa do prawdomówności i ochrony dobrego imienia innych. Zakazuje kłamstwa, oszczerstwa i niesprawiedliwego obmawiania.',
        example:
          'Nie rozpowszechniaj nieprawdziwych informacji o innej osobie, również w internecie.',
      },
      {
        number: '9.',
        title: '„Nie pożądaj żony bliźniego swego”.',
        meaning:
          'Przykazanie wzywa do czystości serca oraz szacunku dla małżeństwa i godności drugiej osoby. Uczy, by nie traktować człowieka jak rzeczy służącej zaspokojeniu własnych pragnień.',
        example:
          'Szanuj więzi innych osób i dbaj o to, by Twoje myśli oraz decyzje prowadziły do wiernej, odpowiedzialnej miłości.',
      },
      {
        number: '10.',
        title: '„Ani żadnej rzeczy, która jego jest”.',
        meaning:
          'Przykazanie przestrzega przed chciwością i zazdrosnym pragnieniem tego, co należy do innych. Uczy wdzięczności i sprawiedliwości.',
        example:
          'Zamiast zazdrościć komuś jego rzeczy, doceń to, co masz, i uczciwie pracuj na to, czego potrzebujesz.',
      },
    ],
  },

  'przykazanie-milosci': {
    topicId: 'przykazanie-milosci',
    intro:
      'Jezus uczy, że najważniejsze jest miłować Boga całym sercem oraz miłować bliźniego jak siebie samego. W tym podwójnym przykazaniu streszcza się droga życia chrześcijańskiego.',
    items: [
      {
        title: 'Miłość Boga',
        meaning:
          'Kochać Boga to ufać Mu, modlić się, słuchać Jego słowa i starać się wypełniać Jego wolę. Miłość do Boga obejmuje całe życie, nie tylko chwile modlitwy.',
        example: 'Poświęć Bogu czas na modlitwę i podejmuj decyzje zgodne z Ewangelią.',
      },
      {
        title: 'Miłość bliźniego',
        meaning:
          'Kochać bliźniego to pragnąć jego dobra, szanować jego godność, pomagać mu i przebaczać. Naszym bliźnim jest również osoba, której nie znamy, a także ta, z którą trudno nam się porozumieć.',
        example: 'Zauważ osobę samotną lub potrzebującą i okaż jej konkretną pomoc.',
      },
    ],
  },

  'piec-przykazan-koscielnych': {
    topicId: 'piec-przykazan-koscielnych',
    intro:
      'Przykazania kościelne pomagają wierzącym uczestniczyć w życiu Kościoła, wzrastać w wierze i praktykować pokutę oraz miłość.',
    items: [
      {
        number: '1.',
        title: 'Uczestnictwo we Mszy Świętej w niedziele i święta nakazane.',
        meaning:
          'Kościół zaprasza nas do wspólnego świętowania dnia Pańskiego i najważniejszych świąt przez udział w Eucharystii.',
        example: 'Zaplanuj niedzielę tak, by uczestniczyć we Mszy Świętej.',
      },
      {
        number: '2.',
        title: 'Spowiedź przynajmniej raz w roku.',
        meaning:
          'Sakrament pokuty i pojednania jest spotkaniem z miłosiernym Bogiem, który przebacza grzechy i pomaga rozpocząć na nowo.',
        example: 'Znajdź czas na rachunek sumienia i przygotuj się do spowiedzi.',
      },
      {
        number: '3.',
        title: 'Przyjęcie Komunii Świętej przynajmniej raz w roku w okresie wielkanocnym.',
        meaning:
          'Kościół przypomina o potrzebie przyjmowania Chrystusa w Eucharystii. Komunię Świętą przyjmujemy z odpowiednim przygotowaniem.',
        example:
          'Zaplanuj przyjęcie Komunii Świętej w okresie wielkanocnym, troszcząc się o właściwe przygotowanie duchowe.',
      },
      {
        number: '4.',
        title:
          'Zachowywać nakazane posty i wstrzemięźliwość od pokarmów mięsnych, a w czasie Wielkiego Postu powstrzymywać się od udziału w zabawach.',
        meaning:
          'Post i wstrzemięźliwość od pokarmów mięsnych, a także powstrzymywanie się od udziału w zabawach w czasie Wielkiego Postu, pomagają nam nawracać serce, panować nad sobą i otwierać się na potrzeby innych.',
        example:
          'W wyznaczonym dniu podejmij praktykę pokutną zgodną z obowiązującymi zasadami i połącz ją z modlitwą lub pomocą potrzebującym.',
      },
      {
        number: '5.',
        title: 'Troska o potrzeby wspólnoty Kościoła.',
        meaning:
          'Wszyscy wierzący są współodpowiedzialni za życie Kościoła i mogą wspierać jego działalność zgodnie ze swoimi możliwościami.',
        example:
          'Pomóż w działaniach parafii, poświęć swój czas potrzebującym lub wesprzyj utrzymanie wspólnoty.',
      },
    ],
  },

  'glowne-prawdy-wiary': {
    topicId: 'glowne-prawdy-wiary',
    intro:
      'Główne prawdy wiary pomagają zapamiętać podstawowe treści wiary katolickiej. Rozwijamy je, poznając Pismo Święte, wyznanie wiary Kościoła i nauczanie katechizmowe.',
    items: [
      {
        number: '1.',
        title: 'Jest jeden Bóg.',
        meaning:
          'Wierzymy w jednego Boga, Stwórcę wszystkiego, co istnieje. Bóg zna i kocha każdego człowieka.',
        example: 'Powierzaj Bogu swoje życie w codziennej modlitwie.',
      },
      {
        number: '2.',
        title: 'Bóg jest Sędzią sprawiedliwym, który za dobro wynagradza, a za zło karze.',
        meaning:
          'Bóg jest sprawiedliwy i miłosierny. Nasze wybory mają znaczenie, a On wzywa nas do nawrócenia i życia w miłości.',
        example:
          'Podejmując decyzję, zastanów się, czy jest ona dobra i sprawiedliwa, a gdy zgrzeszysz, zwróć się do Boga z ufnością.',
      },
      {
        number: '3.',
        title: 'Są trzy Osoby Boskie: Bóg Ojciec, Syn Boży i Duch Święty.',
        meaning:
          'Wierzymy w jednego Boga w trzech Osobach. Tę tajemnicę nazywamy tajemnicą Trójcy Świętej.',
        example:
          'Czyniąc znak krzyża, świadomie wyznawaj wiarę w Ojca, Syna i Ducha Świętego.',
      },
      {
        number: '4.',
        title: 'Syn Boży stał się człowiekiem i umarł na krzyżu dla naszego zbawienia.',
        meaning:
          'Jezus Chrystus jest prawdziwym Bogiem i prawdziwym człowiekiem. Umarł za nas i zmartwychwstał, otwierając nam drogę do życia wiecznego.',
        example:
          'Rozważając krzyż Jezusa, pamiętaj o Jego miłości i ucz się ofiarności wobec innych.',
      },
      {
        number: '5.',
        title: 'Dusza ludzka jest nieśmiertelna.',
        meaning:
          'Życie człowieka nie kończy się wraz ze śmiercią ciała. Kościół wyznaje również wiarę w zmartwychwstanie ciała i życie wieczne.',
        example:
          'Módl się za zmarłych i pamiętaj o chrześcijańskiej nadziei zmartwychwstania.',
      },
      {
        number: '6.',
        title: 'Łaska Boża jest do zbawienia koniecznie potrzebna.',
        meaning:
          'Łaska jest darmowym darem Boga. Dzięki niej Bóg daje nam udział w swoim życiu i pomaga nam odpowiadać na Jego miłość.',
        example:
          'Proś Boga o pomoc w czynieniu dobra i korzystaj z darów, które otrzymujesz w życiu Kościoła.',
      },
    ],
  },

  'siedem-sakramentow': {
    topicId: 'siedem-sakramentow',
    introParagraphs: [
      'Sakramenty są skutecznymi znakami łaski, ustanowionymi przez Chrystusa i powierzonymi Kościołowi. Przez nie Chrystus działa w życiu człowieka: udziela mu życia Bożego, umacnia go, przebacza mu grzechy i uzdalnia do służby innym.',
      'Kościół wyróżnia trzy grupy sakramentów: sakramenty wtajemniczenia chrześcijańskiego, sakramenty uzdrowienia oraz sakramenty w służbie komunii i posłania wiernych.',
    ],
    items: [
      {
        number: '1.',
        title: 'Chrzest',
        meaning:
          'Włącza człowieka w Chrystusa i w Kościół. Gładzi grzech pierworodny oraz wszystkie grzechy osobiste, jeśli przyjmujący chrzest je popełnił. Jest początkiem życia chrześcijańskiego i bramą do pozostałych sakramentów.',
      },
      {
        number: '2.',
        title: 'Bierzmowanie',
        meaning:
          'Umacnia łaskę chrztu. Przez dar Ducha Świętego chrześcijanin zostaje ściślej związany z Kościołem oraz umocniony do dawania świadectwa wiary słowem i życiem.',
      },
      {
        number: '3.',
        title: 'Eucharystia',
        meaning:
          'Jest sakramentem Ciała i Krwi Chrystusa oraz uobecnieniem Jego ofiary. W Komunii Świętej wierzący przyjmuje Chrystusa, który jednoczy go ze sobą i z całym Kościołem.',
      },
      {
        number: '4.',
        title: 'Pokuta i pojednanie',
        meaning:
          'Jest spotkaniem z miłosiernym Chrystusem, który przez posługę kapłana przebacza grzechy tym, którzy za nie żałują, wyznają je i pragną poprawy.',
      },
      {
        number: '5.',
        title: 'Namaszczenie chorych',
        meaning:
          'Przynosi osobie poważnie chorej umocnienie, pokój i łaskę do przeżywania choroby w zjednoczeniu z Chrystusem. Może także przynieść zdrowie ciała, jeśli służy ono zbawieniu. Jest przeznaczone nie tylko dla osób znajdujących się bezpośrednio przed śmiercią.',
      },
      {
        number: '6.',
        title: 'Święcenia',
        meaning:
          'Przez ten sakrament niektórzy ochrzczeni zostają ustanowieni do posługi w Kościele. Stopniami święceń są: diakonat, prezbiterat i episkopat.',
      },
      {
        number: '7.',
        title: 'Małżeństwo',
        meaning:
          'Jest przymierzem ochrzczonych mężczyzny i kobiety, którzy oddają się sobie we wzajemnej miłości. Chrystus umacnia ich do wierności, budowania wspólnoty życia oraz przyjęcia i wychowania dzieci.',
      },
    ],
    closing:
      'Pierwsze trzy sakramenty wprowadzają w życie chrześcijańskie; pokuta i namaszczenie chorych są sakramentami uzdrowienia; święcenia i małżeństwo służą budowaniu wspólnoty i wypełnianiu szczególnego powołania.',
  },

  'siedem-grzechow': {
    topicId: 'siedem-grzechow',
    intro:
      'Grzechy główne to wady, które stają się źródłem innych grzechów i złych przyzwyczajeń. Słowo „główne” wskazuje więc przede wszystkim na to, że mogą dawać początek kolejnym grzechom.',
    items: [
      {
        number: '1.',
        title: 'Pycha',
        meaning:
          'Nieuporządkowane wywyższanie siebie, stawianie własnej osoby ponad Bogiem lub innymi ludźmi. Może wyrażać się w pogardzie dla innych i niechęci do uznania własnych błędów. Przeciwna jest jej pokora, czyli życie w prawdzie o sobie przed Bogiem.',
      },
      {
        number: '2.',
        title: 'Chciwość',
        meaning:
          'Nieuporządkowane pragnienie posiadania. Człowiek zaczyna przywiązywać się do pieniędzy lub rzeczy tak mocno, że zaniedbuje Boga i potrzeby bliźnich. Lekarstwem są hojność i dzielenie się.',
      },
      {
        number: '3.',
        title: 'Nieczystość',
        meaning:
          'Nieuporządkowane korzystanie ze sfery seksualnej lub traktowanie drugiej osoby jako przedmiotu użycia. Przeciwna jest jej czystość, która pomaga przeżywać seksualność z poszanowaniem godności osoby i zgodnie ze swoim powołaniem.',
      },
      {
        number: '4.',
        title: 'Zazdrość',
        meaning:
          'Smutek lub niechęć wywołane dobrem drugiego człowieka. Może prowadzić do obmowy, rywalizacji i życzenia bliźniemu zła. Pomaga jej przezwyciężanie wdzięcznością za własne dary i radością z dobra innych.',
      },
      {
        number: '5.',
        title: 'Nieumiarkowanie w jedzeniu i piciu',
        meaning:
          'Brak właściwego panowania nad korzystaniem z pokarmów i napojów. Cnotą przeciwną jest umiarkowanie.',
      },
      {
        number: '6.',
        title: 'Gniew',
        meaning:
          'Gniew staje się grzechem, gdy prowadzi do nieuporządkowanego pragnienia odwetu albo do krzywdzenia innych. Samo uczucie gniewu nie jest jeszcze grzechem; ważne jest to, jak człowiek na nie odpowiada.',
      },
      {
        number: '7.',
        title: 'Lenistwo',
        meaning:
          'Zaniedbywanie dobra i obowiązków, które człowiek powinien wypełniać. W życiu duchowym może przybrać postać zniechęcenia wobec dobra Bożego i unikania wysiłku potrzebnego do życia w przyjaźni z Bogiem. Nie należy go utożsamiać ze zmęczeniem czy potrzebą odpoczynku.',
      },
    ],
  },

  'warunki-dobrej-spowiedzi': {
    topicId: 'warunki-dobrej-spowiedzi',
    intro:
      'Pięć warunków dobrej spowiedzi pomaga człowiekowi rozpoznać grzech, odwrócić się od niego i przyjąć Boże przebaczenie. Nie chodzi jedynie o wykonanie kolejnych czynności, lecz o nawrócenie serca.',
    items: [
      {
        number: '1.',
        title: 'Rachunek sumienia',
        meaning:
          'To spokojne przypomnienie sobie własnych grzechów od ostatniej dobrej spowiedzi. Pomocą są przykazania Boże i kościelne, Ewangelia oraz obowiązki wynikające z naszego stanu życia.\n\nWarto zapytać siebie między innymi: Jak wyglądała moja relacja z Bogiem? Jak traktowałem innych? Jakie dobro zaniedbałem?',
      },
      {
        number: '2.',
        title: 'Żal za grzechy',
        meaning:
          'To wewnętrzne odrzucenie popełnionego zła i smutek z powodu grzechów. Żal nie musi oznaczać silnych emocji ani łez: jest przede wszystkim postawą serca i woli.\n\nŻal doskonały wypływa z miłości do Boga; żal niedoskonały może wynikać na przykład z rozpoznania brzydoty grzechu lub obawy przed jego skutkami. Oba prowadzą do pragnienia pojednania z Bogiem w sakramencie.',
      },
      {
        number: '3.',
        title: 'Mocne postanowienie poprawy',
        meaning:
          'To szczera decyzja, by nie wracać do grzechu i podejmować konkretne kroki ku zmianie życia. Nie oznacza ona pewności, że człowiek już nigdy nie upadnie, lecz rzeczywistą wolę walki z grzechem i unikania jego okazji.',
      },
      {
        number: '4.',
        title: 'Szczera spowiedź',
        meaning:
          'Polega na wyznaniu kapłanowi grzechów. Należy wyznać wszystkie przypomniane sobie grzechy ciężkie, określając ich rodzaj oraz liczbę; warto również wyznawać grzechy powszednie, by otrzymać pomoc w życiu duchowym.\n\nSzczerość oznacza, że człowiek nie zataja świadomie grzechu ciężkiego. Jeśli nie wie, jak coś nazwać lub ma trudność z wyznaniem, może poprosić spowiednika o pomoc.',
      },
      {
        number: '5.',
        title: 'Zadośćuczynienie Panu Bogu i bliźniemu',
        meaning:
          'Obejmuje wypełnienie pokuty zadanej przez spowiednika oraz – o ile to możliwe – naprawienie wyrządzonej szkody, na przykład oddanie zabranej rzeczy, odwołanie oszczerstwa czy przeproszenie.\n\nRozgrzeszenie jest darem Bożego miłosierdzia. Zadośćuczynienie wyraża gotowość usuwania skutków zła i odbudowywania relacji.',
      },
    ],
  },

  'pod-twoja-obrone': {
    topicId: 'pod-twoja-obrone',
    sections: [
      {
        title: 'Znaczenie',
        paragraphs: [
          'To modlitwa, w której wierni zwracają się do Maryi jako Matki Bożej i powierzają się Jej opiece. Należy do najstarszych znanych modlitw maryjnych; św. Jan Paweł II wskazywał, że znane wezwanie Sub tuum praesidium sięga starożytności chrześcijańskiej.',
        ],
      },
      {
        title: 'Najważniejsze treści modlitwy',
        points: [
          {
            phrase: 'Ufność w opiekę Maryi',
            explanation: 'człowiek zwraca się do Niej w trudnościach i zagrożeniach.',
          },
          {
            phrase: 'Prośba o wysłuchanie próśb',
            explanation:
              'wierni przedstawiają Maryi swoje potrzeby, licząc na Jej macierzyńskie wstawiennictwo.',
          },
          {
            phrase: 'Uznanie Jej miejsca w dziele zbawienia',
            explanation:
              'tytuł „Święta Boża Rodzicielka” przypomina, że Maryja jest Matką Jezusa Chrystusa, prawdziwego Boga i prawdziwego człowieka.',
          },
        ],
      },
    ],
    closing:
      'Modlitwa uczy, by nie pozostawać samemu ze swoimi trudnościami, lecz z ufnością powierzać je Bogu wraz z Maryją.',
  },

  'spowiedz-powszechna': {
    topicId: 'spowiedz-powszechna',
    sections: [
      {
        title: 'Znaczenie',
        paragraphs: [
          'Spowiedź powszechna to modlitwa rozpoczynająca się od słów „Spowiadam się Bogu wszechmogącemu…”. Wypowiadana jest między innymi podczas aktu pokuty na początku Mszy Świętej.',
          'Osoba modląca się uznaje, że zgrzeszyła myślą, mową, uczynkiem i zaniedbaniem. Przyznaje się więc nie tylko do zła, które uczyniła, ale także do dobra, którego nie podjęła. Prosi również Maryję, aniołów, świętych oraz obecnych braci i siostry o modlitwę. Taką strukturę wyznania odnajdujemy w obrzędach pokuty Kościoła.',
          'Wyznanie „moja wina” uczy odpowiedzialności za własne postępowanie i otwiera na prośbę o przebaczenie.',
        ],
      },
      {
        title: 'Spowiedź powszechna a sakrament pokuty',
        paragraphs: [
          'Spowiedź powszechna nie jest tym samym co sakrament pokuty i pojednania. Wspólne uznanie grzechów podczas Mszy nie zastępuje indywidualnej spowiedzi sakramentalnej wymaganej po popełnieniu grzechu ciężkiego.',
        ],
      },
    ],
  },

  'aniele-bozy': {
    topicId: 'aniele-bozy',
    sections: [
      {
        title: 'Znaczenie',
        paragraphs: [
          'To modlitwa do Anioła Stróża, w której prosimy o opiekę, prowadzenie i pomoc na drodze do zbawienia.',
          'Przypomina ona, że Bóg troszczy się o człowieka i posyła swoich aniołów. Kościół zachęca do wdzięczności Bogu za ich opiekę oraz do ufności w trudnościach.',
        ],
      },
      {
        title: 'Poszczególne prośby modlitwy',
        points: [
          {
            phrase: '„Stróżu mój”',
            explanation: 'zwracam się do anioła, którego opiece powierzam swoje życie.',
          },
          {
            phrase: 'Prośba o strzeżenie i kierowanie',
            explanation: 'proszę o pomoc w rozpoznawaniu dobra i unikaniu zła.',
          },
          {
            phrase: 'Prośba o zaprowadzenie do życia wiecznego',
            explanation: 'przypominam sobie, że ostatecznym celem życia jest spotkanie z Bogiem.',
          },
        ],
      },
    ],
    closing: 'Jest to modlitwa odpowiednia zarówno dla dzieci, jak i dla dorosłych.',
  },

  'sklad-apostolski': {
    topicId: 'sklad-apostolski',
    introParagraphs: [
      'Skład Apostolski, nazywany też Symbolem Apostolskim, jest krótkim wyznaniem podstawowych prawd wiary chrześcijańskiej. Wywodzi się ze starożytnego wyznania chrzcielnego Kościoła rzymskiego.',
      'Jego treść ma układ związany z wiarą w Boga Ojca, Syna Bożego i Ducha Świętego.',
    ],
    sections: [
      {
        title: 'Wiara w Boga Ojca',
        paragraphs: [
          'Wyznajemy Boga jako Ojca wszechmogącego i Stworzyciela nieba i ziemi. Wszystko, co istnieje, zawdzięcza swoje istnienie Bogu.',
        ],
      },
      {
        title: 'Wiara w Jezusa Chrystusa',
        paragraphs: [
          'Wyznajemy, że Jezus jest jedynym Synem Bożym i naszym Panem. Dla naszego zbawienia przyjął ludzką naturę, narodził się z Maryi Dziewicy, cierpiał, umarł i został pogrzebany. Trzeciego dnia zmartwychwstał, wstąpił do nieba i powróci, aby sądzić żywych i umarłych.',
          'Wyrażenie „zstąpił do piekieł” odnosi się do zstąpienia Chrystusa do krainy zmarłych: Jezus prawdziwie umarł i ogłosił swoje zwycięstwo nad śmiercią.',
        ],
      },
      {
        title: 'Wiara w Ducha Świętego i życie Kościoła',
        paragraphs: [
          'Wyznajemy wiarę w Ducha Świętego, Kościół, świętych obcowanie, odpuszczenie grzechów, zmartwychwstanie ciała i życie wieczne.',
          'Świętych obcowanie oznacza duchową jedność wierzących w Chrystusa: pielgrzymujących na ziemi, oczyszczających się po śmierci oraz zbawionych w niebie.',
        ],
      },
    ],
  },

  'credo-nicejsko-konstantynopolitanskie': {
    topicId: 'credo-nicejsko-konstantynopolitanskie',
    intro:
      'Symbol nicejsko-konstantynopolitański jest bardziej rozwiniętym wyznaniem tej samej wiary, którą wyraża Skład Apostolski. Wywodzi się z pierwszych dwóch soborów powszechnych: nicejskiego i konstantynopolitańskiego.',
    sections: [
      {
        title: 'W sposób szczególny wyjaśnia, kim jest Jezus Chrystus',
        quotes: [
          {
            phrase: 'Bóg z Boga, Światłość ze Światłości',
            explanation: 'Syn jest prawdziwym Bogiem.',
          },
          {
            phrase: 'Zrodzony, a nie stworzony',
            explanation: 'Syn nie jest jednym ze stworzeń; odwiecznie istnieje jako Syn Ojca.',
          },
          {
            phrase: 'Współistotny Ojcu',
            explanation: 'Syn ma tę samą Boską naturę co Ojciec.',
          },
          {
            phrase: 'Dla nas ludzi i dla naszego zbawienia',
            explanation: 'wcielenie Syna Bożego jest wyrazem Bożej miłości i służy naszemu zbawieniu.',
          },
        ],
      },
    ],
    closing:
      'Credo wyznaje także Ducha Świętego jako Pana i Ożywiciela. Kończy się wyznaniem wiary w jeden, święty, powszechny i apostolski Kościół, jeden chrzest na odpuszczenie grzechów, zmartwychwstanie umarłych i życie wieczne.',
  },

  'uczynki-milosierdzia-cialo': {
    topicId: 'uczynki-milosierdzia-cialo',
    intro:
      'Są to konkretne działania, przez które pomagamy bliźnim w ich potrzebach materialnych i cielesnych. Chrystus utożsamia się z potrzebującymi: dobro okazane im jest zarazem dobrem okazanym Jemu.',
    items: [
      {
        number: '1.',
        title: 'Głodnych nakarmić',
        meaning: 'Podzielić się żywnością albo pomóc w jej zdobyciu.',
      },
      {
        number: '2.',
        title: 'Spragnionych napoić',
        meaning: 'Dać wodę lub inny potrzebny napój.',
      },
      {
        number: '3.',
        title: 'Nagich przyodziać',
        meaning: 'Zapewnić potrzebującym odzież i inne konieczne rzeczy.',
      },
      {
        number: '4.',
        title: 'Podróżnych w dom przyjąć',
        meaning: 'Okazać gościnność i pomóc osobom pozbawionym schronienia.',
      },
      {
        number: '5.',
        title: 'Więźniów pocieszać',
        meaning: 'Pamiętać o osobach pozbawionych wolności i okazywać im ludzką oraz duchową pomoc.',
      },
      {
        number: '6.',
        title: 'Chorych nawiedzać',
        meaning: 'Odwiedzać chorych, towarzyszyć im i pomagać w codziennych potrzebach.',
      },
      {
        number: '7.',
        title: 'Umarłych pogrzebać',
        meaning: 'Z szacunkiem zatroszczyć się o pochówek zmarłych oraz wesprzeć ich bliskich.',
      },
    ],
    closing:
      'Uczynki te przypominają, że miłość bliźniego wyraża się nie tylko w uczuciach, ale również w konkretnych czynach.',
  },

  'uczynki-milosierdzia-dusza': {
    topicId: 'uczynki-milosierdzia-dusza',
    intro:
      'Dotyczą duchowych potrzeb człowieka: poszukiwania prawdy, przeżywania cierpienia, nawrócenia, pojednania i modlitwy.',
    items: [
      {
        number: '1.',
        title: 'Grzeszących upominać',
        meaning:
          'Z miłością i roztropnością zwrócić uwagę na zło, pomagając człowiekowi dostrzec możliwość zmiany.',
      },
      {
        number: '2.',
        title: 'Nieumiejętnych pouczać',
        meaning:
          'Dzielić się wiedzą i wyjaśniać to, czego ktoś nie rozumie, szczególnie w sprawach wiary i dobra.',
      },
      {
        number: '3.',
        title: 'Wątpiącym dobrze radzić',
        meaning: 'Pomagać w rozeznaniu, cierpliwie wysłuchać i wskazywać drogę ku prawdzie.',
      },
      {
        number: '4.',
        title: 'Strapionych pocieszać',
        meaning: 'Być blisko człowieka w smutku, samotności lub cierpieniu.',
      },
      {
        number: '5.',
        title: 'Krzywdy cierpliwie znosić',
        meaning:
          'Nie odpowiadać złem na zło i nie kierować się pragnieniem zemsty. Cierpliwość nie oznacza rezygnacji z szukania ochrony i sprawiedliwości.',
      },
      {
        number: '6.',
        title: 'Urazy chętnie darować',
        meaning: 'Przebaczać, rezygnując z nienawiści i odwetu.',
      },
      {
        number: '7.',
        title: 'Modlić się za żywych i umarłych',
        meaning: 'Powierzać Bogu potrzeby ludzi żyjących oraz prosić o miłosierdzie dla zmarłych.',
      },
    ],
  },

  'egzorcyzm-prosty-michal-archaniol': {
    topicId: 'egzorcyzm-prosty-michal-archaniol',
    sections: [
      {
        title: 'Znaczenie',
        paragraphs: [
          'W modlitwie do św. Michała prosimy go o pomoc i obronę w walce duchowej. Zwracamy się także do Boga z pokorną prośbą, by powstrzymał działanie złego ducha.',
          'Święty Michał jest w Piśmie Świętym ukazany jako obrońca ludu Bożego i przeciwnik szatana. Kościół prosi o jego wstawiennictwo, aby wierni mogli pozostawać wierni Chrystusowi.',
        ],
      },
      {
        title: 'O czym przypomina ta modlitwa?',
        list: [
          'życie chrześcijańskie obejmuje walkę z pokusą i złem;',
          'człowiek potrzebuje Bożej pomocy;',
          'w tej walce może prosić o wstawiennictwo świętych aniołów.',
        ],
      },
    ],
    closing:
      'Bywa ona nazywana „egzorcyzmem prostym”. Krótką modlitwę do św. Michała mogą odmawiać także wierni świeccy. Należy ją odróżnić od uroczystego egzorcyzmu sprawowanego według obrzędów Kościoła przez upoważnionego kapłana.',
  },

  'aniol-panski': {
    topicId: 'aniol-panski',
    sections: [
      {
        title: 'Znaczenie',
        paragraphs: [
          '„Anioł Pański” to modlitwa przypominająca zwiastowanie Maryi i wcielenie Syna Bożego. Tradycyjnie odmawia się ją rano, w południe i wieczorem.',
        ],
      },
      {
        title: 'Trzy wydarzenia modlitwy',
        points: [
          {
            phrase: 'Anioł zwiastuje Maryi',
            explanation: 'Bóg objawia Jej swoje zbawcze zamierzenie.',
          },
          {
            phrase: 'Maryja odpowiada Bogu',
            explanation: 'przyjmuje Jego wolę z wiarą i zaufaniem.',
          },
          {
            phrase: 'Słowo staje się ciałem',
            explanation: 'odwieczny Syn Boży przyjmuje ludzką naturę i zamieszkuje pośród ludzi.',
          },
        ],
      },
    ],
    closing:
      'Po każdym z trzech wezwań odmawia się „Zdrowaś Maryjo”. Modlitwa końcowa łączy tajemnicę wcielenia z męką, krzyżem i zmartwychwstaniem Chrystusa. „Anioł Pański” uczy zatrzymania się w ciągu dnia, wdzięczności za przyjście Jezusa oraz gotowości do odpowiadania Bogu na wzór Maryi.',
  },

  'cnoty-boskie': {
    topicId: 'cnoty-boskie',
    intro:
      'Cnoty teologalne to wiara, nadzieja i miłość. Nazywamy je boskimi, ponieważ odnoszą człowieka bezpośrednio do Boga i są Jego darem. Ożywiają całe życie chrześcijańskie.',
    items: [
      {
        number: '1.',
        title: 'Wiara',
        meaning:
          'Uzdalnia do uwierzenia Bogu i przyjęcia tego, co objawił. Dzięki wierze człowiek powierza się Bogu i stara się żyć według Jego słowa.',
      },
      {
        number: '2.',
        title: 'Nadzieja',
        meaning:
          'Pozwala ufać Bożym obietnicom i oczekiwać życia wiecznego oraz łaski potrzebnej do jego osiągnięcia. Pomaga wytrwać mimo trudności.',
      },
      {
        number: '3.',
        title: 'Miłość',
        meaning:
          'Uzdalnia do miłowania Boga ponad wszystko oraz bliźniego ze względu na Boga. Wyraża się w posłuszeństwie Bogu i konkretnym dobru czynionym innym.',
      },
    ],
    closing:
      'W uproszczeniu: wiara pozwala przylgnąć do Boga, nadzieja Mu zaufać, a miłość zjednoczyć się z Nim i kochać bliźniego.',
  },

  'cnoty-glowne': {
    topicId: 'cnoty-glowne',
    intro:
      'Cnoty kardynalne są podstawowymi cnotami moralnymi, które pomagają człowiekowi dobrze postępować. Wokół nich skupiają się inne sprawności służące życiu moralnemu.',
    items: [
      {
        number: '1.',
        title: 'Roztropność',
        meaning:
          'Pomaga rozpoznać prawdziwe dobro w konkretnej sytuacji i wybrać właściwe środki, aby je osiągnąć. Nie jest samą ostrożnością: prowadzi do mądrej decyzji i działania.',
      },
      {
        number: '2.',
        title: 'Sprawiedliwość',
        meaning:
          'Polega na stałej woli oddawania Bogu i ludziom tego, co im się należy. Wyraża się między innymi w uczciwości i poszanowaniu praw innych.',
      },
      {
        number: '3.',
        title: 'Męstwo',
        meaning:
          'Pozwala wytrwale czynić dobro mimo trudności, lęku lub sprzeciwu. Pomaga zarówno podejmować trudne działania, jak i cierpliwie znosić przeciwności.',
      },
      {
        number: '4.',
        title: 'Umiarkowanie',
        meaning:
          'Pomaga zachować wewnętrzną wolność i właściwą miarę w korzystaniu z przyjemności oraz dóbr.',
      },
    ],
    closing:
      'Różnica: cnoty teologalne odnoszą nas bezpośrednio do Boga, natomiast cnoty kardynalne porządkują nasze decyzje i postępowanie.',
  },

  'dary-ducha-swietego': {
    topicId: 'dary-ducha-swietego',
    intro:
      'Dary Ducha Świętego są trwałymi uzdolnieniami, dzięki którym człowiek staje się bardziej otwarty na działanie i prowadzenie Ducha Świętego. Pomagają wzrastać w wierze i doskonalą cnoty.',
    items: [
      {
        number: '1.',
        title: 'Dar mądrości',
        meaning:
          'Pomaga patrzeć na życie i świat w świetle Boga oraz wybierać to, co prowadzi do Niego.',
      },
      {
        number: '2.',
        title: 'Dar rozumu',
        meaning: 'Pomaga głębiej rozumieć prawdy wiary i słowo Boże.',
      },
      {
        number: '3.',
        title: 'Dar rady',
        meaning:
          'Pomaga rozeznawać, jak postąpić zgodnie z wolą Boga, szczególnie w trudnych sytuacjach.',
      },
      {
        number: '4.',
        title: 'Dar męstwa',
        meaning: 'Umacnia w czynieniu dobra i pokonywaniu trudności oraz pokus.',
      },
      {
        number: '5.',
        title: 'Dar umiejętności',
        meaning: 'Pomaga właściwie poznawać rzeczy stworzone i dostrzegać w nich ślady Boga.',
      },
      {
        number: '6.',
        title: 'Dar pobożności',
        meaning: 'Budzi dziecięcą ufność wobec Boga, miłość do Niego i pragnienie modlitwy.',
      },
      {
        number: '7.',
        title: 'Dar bojaźni Bożej',
        meaning:
          'Jest pełnym miłości szacunkiem wobec Boga i Jego woli. Nie oznacza lęku przed Bogiem jako kimś złym, lecz pragnienie, by Go nie obrażać i nie oddalać się od Niego.',
      },
    ],
  },

  'owoce-ducha-swietego': {
    topicId: 'owoce-ducha-swietego',
    intro:
      'Owoce Ducha Świętego to przejawy życia kształtowanego przez Ducha Świętego. Wzrastają w człowieku dzięki Bożej łasce i jego współpracy z nią. Tradycja katechetyczna, odwołując się do łacińskiej Wulgaty, wymienia dwanaście owoców.',
    items: [
      {
        number: '1.',
        title: 'Miłość',
        meaning: 'Pragnienie i czynienie dobra wobec Boga i bliźnich.',
      },
      {
        number: '2.',
        title: 'Radość',
        meaning: 'Duchowa radość zakorzeniona w relacji z Bogiem.',
      },
      {
        number: '3.',
        title: 'Pokój',
        meaning: 'Wewnętrzny ład i dążenie do zgody z innymi.',
      },
      {
        number: '4.',
        title: 'Cierpliwość',
        meaning: 'Wytrwałość w trudnościach i gotowość do spokojnego znoszenia przeciwności.',
      },
      {
        number: '5.',
        title: 'Uprzejmość',
        meaning: 'Życzliwy i pełen szacunku sposób odnoszenia się do innych.',
      },
      {
        number: '6.',
        title: 'Dobroć',
        meaning: 'Gotowość do czynienia dobra i pomagania.',
      },
      {
        number: '7.',
        title: 'Wspaniałomyślność',
        meaning: 'Hojność serca i wielkoduszność w relacjach z innymi.',
      },
      {
        number: '8.',
        title: 'Łagodność',
        meaning: 'Sposób postępowania wolny od gwałtowności i chęci dominowania.',
      },
      {
        number: '9.',
        title: 'Wierność',
        meaning: 'Stałość wobec Boga, przyjętych zobowiązań i drugiego człowieka.',
      },
      {
        number: '10.',
        title: 'Skromność',
        meaning:
          'Właściwa postawa wobec siebie, bez wywyższania się i szukania uznania za wszelką cenę.',
      },
      {
        number: '11.',
        title: 'Opanowanie',
        meaning: 'Panowanie nad swoimi reakcjami i pragnieniami.',
      },
      {
        number: '12.',
        title: 'Czystość',
        meaning:
          'Uporządkowane przeżywanie własnej seksualności oraz szacunek dla godności swojej i innych.',
      },
    ],
    closing:
      'W niektórych przekładach Listu do Galatów wymienia się dziewięć owoców, natomiast tradycyjny wykaz katechetyczny podaje ich dwanaście. Nie zmienia to zasadniczego sensu: chodzi o dobro, które Duch Święty rodzi w życiu człowieka.',
  },
};
