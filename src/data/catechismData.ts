import { CatechismTopic, QuizQuestion } from '../types/catechism';

export const CATECHISM_TOPICS: CatechismTopic[] = [
  {
    id: 'znak-krzyza',
    number: 1,
    title: 'Znak krzyża Świętego',
    category: 'modlitwy',
    categoryLabel: 'Codzienne modlitwy',
    isOrderedList: false,
    segments: [
      { id: 'zk-1', text: 'W imię Ojca' },
      { id: 'zk-2', text: 'i Syna,' },
      { id: 'zk-3', text: 'i Ducha Świętego.' },
      { id: 'zk-4', text: 'Amen.' },
    ],
    summaryForChild:
      'To najkrótsza modlitwa i wyznanie wiary w jednego Boga w Trzech Osobach. Rozpoczynamy nią i kończymy każdą modlitwę oraz ważną chwilę dnia.',
    practiceTip:
      'Czoło — w imię Ojca, serce — i Syna, lewe i prawe ramię — i Ducha Świętego. Na koniec mówimy „Amen”, czyli „Niech tak się stanie”.',
    keyWordsForBlanks: ['Ojca', 'Syna', 'Ducha', 'Świętego', 'Amen'],
    quizQuestions: [
      {
        id: 'q-zk-1',
        topicId: 'znak-krzyza',
        question: 'Jakie słowa wypowiadamy na sam koniec Znaku krzyża Świętego?',
        options: ['Chwała', 'Amen', 'Alleluja', 'Pokój'],
        correctIndex: 1,
        explanation: 'Znak krzyża kończymy słowem „Amen”, które oznacza „niech tak się stanie” lub „tak, wierzę”.',
      },
      {
        id: 'q-zk-2',
        topicId: 'znak-krzyza',
        question: 'Kogo wspominamy podczas czynienia Znaku krzyża?',
        options: [
          'Aniołów i Świętych',
          'Ojca, Syna i Ducha Świętego',
          'Tylko Matkę Bożą',
          'Apostołów',
        ],
        correctIndex: 1,
        explanation: 'W Znaku krzyża wyznajemy wiarę w Trójcę Świętą: Boga Ojca, Syna Bożego i Ducha Świętego.',
      },
    ],
  },
  {
    id: 'ojcze-nasz',
    number: 2,
    title: 'Ojcze nasz',
    category: 'modlitwy',
    categoryLabel: 'Codzienne modlitwy',
    isOrderedList: false,
    segments: [
      { id: 'on-1', text: 'Ojcze nasz, któryś jest w niebie,' },
      { id: 'on-2', text: 'święć się imię Twoje;' },
      { id: 'on-3', text: 'przyjdź królestwo Twoje;' },
      { id: 'on-4', text: 'bądź wola Twoja jako w niebie tak i na ziemi.' },
      { id: 'on-5', text: 'Chleba naszego powszedniego daj nam dzisiaj;' },
      { id: 'on-6', text: 'i odpuść nam nasze winy,' },
      { id: 'on-7', text: 'jako i my odpuszczamy naszym winowajcom;' },
      { id: 'on-8', text: 'i nie wódź nas na pokuszenie,' },
      { id: 'on-9', text: 'ale nas zbaw ode złego. Amen.' },
    ],
    summaryForChild:
      'Modlitwa Pańska, której nauczył nas sam Pan Jezus. Zwracamy się w niej do Boga jak do kochającego Taty.',
    practiceTip:
      'Zwróć uwagę na słowa „jako i my odpuszczamy naszym winowajcom” — prosimy Boga o wybaczenie, tak jak sami wybaczamy innym.',
    keyWordsForBlanks: ['niebie', 'imię', 'królestwo', 'Chleba', 'powszedniego', 'winy', 'winowajcom', 'pokuszenie', 'złego'],
    quizQuestions: [
      {
        id: 'q-on-1',
        topicId: 'ojcze-nasz',
        question: 'Kto nauczył ludzi modlitwy „Ojcze nasz”?',
        options: ['Święty Piotr', 'Pan Jezus', 'Mojżesz', 'Anioł Gabriel'],
        correctIndex: 1,
        explanation: '„Ojcze nasz” to Modlitwa Pańska — nauczył jej swoich uczniów sam Pan Jezus.',
      },
      {
        id: 'q-on-2',
        topicId: 'ojcze-nasz',
        question: 'Jakie słowa następują zaraz po prośbie „Chleba naszego powszedniego daj nam dzisiaj”?',
        options: [
          'bądź wola Twoja jako w niebie tak i na ziemi',
          'i odpuść nam nasze winy, jako i my odpuszczamy naszym winowajcom',
          'święć się imię Twoje',
          'ale nas zbaw ode złego',
        ],
        correctIndex: 1,
        explanation: 'Po prośbie o chleb powszedni prosimy o odpuszczenie win, przypominając, że sami też przebaczamy.',
      },
      {
        id: 'q-on-3',
        topicId: 'ojcze-nasz',
        question: 'Jak kończy się modlitwa „Ojcze nasz”?',
        options: [
          'teraz i na wieki wieków. Amen.',
          'i nie wódź nas na pokuszenie, ale nas zbaw ode złego. Amen.',
          'módl się za nami grzesznymi. Amen.',
          'bądź nam miłościw. Amen.',
        ],
        correctIndex: 1,
        explanation: 'Ostatnie dwie prośby to obrona przed pokusą i wybawienie od zła.',
      },
    ],
  },
  {
    id: 'zdrowas-maryjo',
    number: 3,
    title: 'Zdrowaś Maryjo',
    category: 'modlitwy',
    categoryLabel: 'Codzienne modlitwy',
    isOrderedList: false,
    segments: [
      { id: 'zm-1', text: 'Zdrowaś Maryjo, łaski pełna, Pan z Tobą,' },
      { id: 'zm-2', text: 'błogosławionaś Ty między niewiastami' },
      { id: 'zm-3', text: 'i błogosławiony owoc żywota Twojego, Jezus.' },
      { id: 'zm-4', text: 'Święta Maryjo, Matko Boża,' },
      { id: 'zm-5', text: 'módl się za nami grzesznymi' },
      { id: 'zm-6', text: 'teraz i w godzinę śmierci naszej. Amen.' },
    ],
    summaryForChild:
      'Pozdrowienie Anielskie, w którym witamy Maryję słowami Archanioła Gabriela oraz świętej Elżbiety i prosimy Ją o opiekę.',
    practiceTip:
      'Pierwsza część pochodzi z Ewangelii, a druga to nasza wspólna prośba do Matki Bożej.',
    keyWordsForBlanks: ['łaski', 'niewiastami', 'owoc', 'żywota', 'Jezus', 'Matko', 'grzesznymi', 'śmierci'],
    quizQuestions: [
      {
        id: 'q-zm-1',
        topicId: 'zdrowas-maryjo',
        question: 'Które słowa wypowiadamy na początku modlitwy „Zdrowaś Maryjo”?',
        options: [
          'Święta Maryjo, Matko Boża',
          'Zdrowaś Maryjo, łaski pełna, Pan z Tobą',
          'Pod Twoją obronę uciekamy się',
          'Chwała Ojcu i Synowi',
        ],
        correctIndex: 1,
        explanation: 'Modlitwa zaczyna się od słów Archanioła Gabriela: „Zdrowaś Maryjo, łaski pełna, Pan z Tobą”.',
      },
      {
        id: 'q-zm-2',
        topicId: 'zdrowas-maryjo',
        question: 'Kto jest „błogosławionym owocem żywota” Maryi?',
        options: ['Jan Chrzciciel', 'Jezus', 'Józef', 'Dawid'],
        correctIndex: 1,
        explanation: 'W modlitwie mówimy: „i błogosławiony owoc żywota Twojego, Jezus”.',
      },
    ],
  },
  {
    id: 'chwala-ojcu',
    number: 4,
    title: 'Chwała Ojcu',
    category: 'modlitwy',
    categoryLabel: 'Codzienne modlitwy',
    isOrderedList: false,
    segments: [
      { id: 'co-1', text: 'Chwała Ojcu i Synowi,' },
      { id: 'co-2', text: 'i Duchowi Świętemu.' },
      { id: 'co-3', text: 'Jak była na początku,' },
      { id: 'co-4', text: 'teraz i zawsze,' },
      { id: 'co-5', text: 'i na wieki wieków. Amen.' },
    ],
    summaryForChild:
      'Krótka modlitwa uwielbienia całej Trójcy Świętej. Często odmawiamy ją po dziesiątce różańca lub po psalmie.',
    practiceTip:
      'To modlitwa radości i dziękczynienia — oddajemy w niej cześć Bogu, który jest zawsze taki sam, pełen miłości.',
    keyWordsForBlanks: ['Chwała', 'Ojcu', 'Synowi', 'Duchowi', 'początku', 'zawsze', 'wieków'],
    quizQuestions: [
      {
        id: 'q-co-1',
        topicId: 'chwala-ojcu',
        question: 'Uzupełnij zdanie: „Jak była na początku, teraz i zawsze, ...”',
        options: [
          'i odpuść nam nasze winy',
          'i na wieki wieków. Amen.',
          'bądź mi zawsze ku pomocy',
          'w Trójcy Jedyny, prawdziwy',
        ],
        correctIndex: 1,
        explanation: 'Pełne zakończenie brzmi: „Jak była na początku, teraz i zawsze, i na wieki wieków. Amen.”',
      },
    ],
  },
  {
    id: 'akt-wiary',
    number: 5,
    title: 'Akt wiary',
    category: 'akty',
    categoryLabel: 'Akty cnót i żalu',
    isOrderedList: false,
    segments: [
      { id: 'aw-1', text: 'Wierzę w Ciebie, Boże żywy,' },
      { id: 'aw-2', text: 'w Trójcy Jedyny, prawdziwy.' },
      { id: 'aw-3', text: 'Wierzę w coś objawił, Boże,' },
      { id: 'aw-4', text: 'Twe słowo mylić nie może.' },
    ],
    summaryForChild:
      'Mówimy Bogu, że mocno wierzymy w Jego obecność i prawdę tego, co przekazał nam w Piśmie Świętym i nauczaniu Kościoła.',
    practiceTip:
      'Zwróć uwagę na rym: żywy – prawdziwy, Boże – nie może. Dzięki rytmowi łatwo ją zapamiętać!',
    keyWordsForBlanks: ['żywy', 'Trójcy', 'Jedyny', 'prawdziwy', 'objawił', 'słowo', 'mylić'],
    quizQuestions: [
      {
        id: 'q-aw-1',
        topicId: 'akt-wiary',
        question: 'Dokończ wiersz Aktu wiary: „Wierzę w coś objawił, Boże, ...”',
        options: [
          'boś Ty dobro nieskończone',
          'Twe słowo mylić nie może',
          'łaskę i wieczne zbawienie',
          'dla Ciebie odpuszczam bliźniemu',
        ],
        correctIndex: 1,
        explanation: 'W Akcie wiary wyznajemy zaufanie Bożemu słowu: „Twe słowo mylić nie może”.',
      },
      {
        id: 'q-aw-2',
        topicId: 'akt-wiary',
        question: 'Jak określamy Boga w pierwszym wersie Aktu wiary?',
        options: ['Boże łaskawy', 'Boże żywy', 'Boże mocny', 'Boże ukryty'],
        correctIndex: 1,
        explanation: 'Akt wiary zaczyna się od słów: „Wierzę w Ciebie, Boże żywy, w Trójcy Jedyny, prawdziwy”.',
      },
    ],
  },
  {
    id: 'akt-nadziei',
    number: 6,
    title: 'Akt nadziei',
    category: 'akty',
    categoryLabel: 'Akty cnót i żalu',
    isOrderedList: false,
    segments: [
      { id: 'an-1', text: 'Ufam Tobie, boś Ty wierny,' },
      { id: 'an-2', text: 'wszechmocny i miłosierny.' },
      { id: 'an-3', text: 'Dasz mi grzechów odpuszczenie,' },
      { id: 'an-4', text: 'łaskę i wieczne zbawienie.' },
    ],
    summaryForChild:
      'Wyznanie zaufania Bogu — wiemy, że On nigdy nas nie zawiedzie i pragnie dać nam przebaczenie oraz niebo.',
    practiceTip:
      'Trzy przymioty Boga w tym akcie to: wierny, wszechmocny i miłosierny.',
    keyWordsForBlanks: ['Ufam', 'wierny', 'wszechmocny', 'miłosierny', 'odpuszczenie', 'łaskę', 'zbawienie'],
    quizQuestions: [
      {
        id: 'q-an-1',
        topicId: 'akt-nadziei',
        question: 'Od jakich słów zaczyna się Akt nadziei?',
        options: [
          'Wierzę w Ciebie, Boże żywy',
          'Ufam Tobie, boś Ty wierny',
          'Boże, choć Cię nie pojmuję',
          'Ach, żałuję za me złości',
        ],
        correctIndex: 1,
        explanation: 'Nadzieja to zaufanie — dlatego zaczynamy słowami „Ufam Tobie, boś Ty wierny”.',
      },
      {
        id: 'q-an-2',
        topicId: 'akt-nadziei',
        question: 'Co według Aktu nadziei daje nam Bóg?',
        options: [
          'grzechów odpuszczenie, łaskę i wieczne zbawienie',
          'bogactwo i sławę na ziemi',
          'tylko zdrowie ciała',
          'brak trudnych zadań',
        ],
        correctIndex: 0,
        explanation: 'W dwóch ostatnich wersach mówimy: „Dasz mi grzechów odpuszczenie, łaskę i wieczne zbawienie”.',
      },
    ],
  },
  {
    id: 'akt-milosci',
    number: 7,
    title: 'Akt miłości',
    category: 'akty',
    categoryLabel: 'Akty cnót i żalu',
    isOrderedList: false,
    segments: [
      { id: 'am-1', text: 'Boże, choć Cię nie pojmuję,' },
      { id: 'am-2', text: 'jednak nad wszystko miłuję,' },
      { id: 'am-3', text: 'nad wszystko, co jest stworzone,' },
      { id: 'am-4', text: 'boś Ty dobro nieskończone.' },
    ],
    summaryForChild:
      'Choć nie widzimy Boga oczami i nie umiemy Go w pełni zrozumieć rozumem, kochamy Go najbardziej na świecie.',
    practiceTip:
      'Słowo „nie pojmuję” oznacza „nie ogarniam w pełni rozumem”, bo Bóg jest nieskończenie wielki i dobry.',
    keyWordsForBlanks: ['pojmuję', 'wszystko', 'miłuję', 'stworzone', 'dobro', 'nieskończone'],
    quizQuestions: [
      {
        id: 'q-am-1',
        topicId: 'akt-milosci',
        question: 'Dlaczego w Akcie miłości kochamy Boga nad wszystko, co jest stworzone?',
        options: [
          'boś Ty dobro nieskończone',
          'boś Ty sędzia surowy',
          'bo znamy wszystkie tajemnice',
          'bo mieszkamy w kościele',
        ],
        correctIndex: 0,
        explanation: 'Ostatni wers Aktu miłości brzmi: „boś Ty dobro nieskończone”.',
      },
    ],
  },
  {
    id: 'akt-zalu',
    number: 8,
    title: 'Akt żalu',
    category: 'akty',
    categoryLabel: 'Akty cnót i żalu',
    isOrderedList: false,
    segments: [
      { id: 'az-1', text: 'Ach, żałuję za me złości' },
      { id: 'az-2', text: 'jedynie dla Twej miłości.' },
      { id: 'az-3', text: 'Bądź miłościw mnie grzesznemu,' },
      { id: 'az-4', text: 'dla Ciebie odpuszczam bliźniemu.' },
    ],
    summaryForChild:
      'Przepraszamy Boga za nasze grzechy nie ze strachu, ale dlatego, że Go kochamy i zasmuciliśmy Go naszym złym czynem.',
    practiceTip:
      'Akt żalu odmawiamy w modlitwie wieczornej podczas rachunku sumienia oraz przy konfesjonale podczas spowiedzi.',
    keyWordsForBlanks: ['żałuję', 'złości', 'miłości', 'miłościw', 'grzesznemu', 'odpuszczam', 'bliźniemu'],
    quizQuestions: [
      {
        id: 'q-az-1',
        topicId: 'akt-zalu',
        question: 'Z jakiego powodu przepraszamy Boga w Akcie żalu?',
        options: [
          'ze strachu przed karą',
          'jedynie dla Twej miłości',
          'bo nikt nie patrzył',
          'żeby dostać nagrodę',
        ],
        correctIndex: 1,
        explanation: 'Najlepszy żal płynie z miłości do Boga: „Ach, żałuję za me złości jedynie dla Twej miłości”.',
      },
      {
        id: 'q-az-2',
        topicId: 'akt-zalu',
        question: 'Co obiecujemy w ostatnim wersie Aktu żalu?',
        options: [
          'dla Ciebie odpuszczam bliźniemu',
          'już nigdy nie pójdę spać późno',
          'przeczytam całą księgę',
          'będę milczeć cały dzień',
        ],
        correctIndex: 0,
        explanation: 'Kto prosi Boga o przebaczenie, sam również wybacza innym: „dla Ciebie odpuszczam bliźniemu”.',
      },
    ],
  },
  {
    id: 'dziesiec-przykazan',
    number: 9,
    title: 'Dziesięć przykazań Bożych',
    category: 'prawdy',
    categoryLabel: 'Przykazania i prawdy',
    isOrderedList: true,
    segments: [
      {
        id: 'dp-0',
        label: 'Wstęp',
        text: 'Jam jest Pan Bóg twój, który cię wywiódł z ziemi egipskiej, z domu niewoli.',
      },
      { id: 'dp-1', label: '1.', text: 'Nie będziesz miał bogów cudzych przede Mną.' },
      { id: 'dp-2', label: '2.', text: 'Nie będziesz brał imienia Pana Boga twego nadaremno.' },
      { id: 'dp-3', label: '3.', text: 'Pamiętaj, abyś dzień święty święcił.' },
      { id: 'dp-4', label: '4.', text: 'Czcij ojca swego i matkę swoją.' },
      { id: 'dp-5', label: '5.', text: 'Nie zabijaj.' },
      { id: 'dp-6', label: '6.', text: 'Nie cudzołóż.' },
      { id: 'dp-7', label: '7.', text: 'Nie kradnij.' },
      { id: 'dp-8', label: '8.', text: 'Nie mów fałszywego świadectwa przeciw bliźniemu swemu.' },
      { id: 'dp-9', label: '9.', text: 'Nie pożądaj żony bliźniego swego.' },
      { id: 'dp-10', label: '10.', text: 'Ani żadnej rzeczy, która jego jest.' },
    ],
    summaryForChild:
      'Dekalog — dziesięć drogowskazów danych ludziom przez Boga na górze Synaj przez Mojżesza. Pierwsze trzy mówią o miłości do Boga, a kolejne siedem o miłości do ludzi.',
    practiceTip:
      'Zapamiętaj podział: 3 przykazania o Bogu + 7 przykazań o bliźnim = 10 przykazań Bożych.',
    keyWordsForBlanks: ['bogów', 'imienia', 'nadaremno', 'święty', 'Czcij', 'ojca', 'matkę', 'zabijaj', 'kradnij', 'fałszywego', 'świadectwa'],
    quizQuestions: [
      {
        id: 'q-dp-1',
        topicId: 'dziesiec-przykazan',
        question: 'Jak brzmi czwarte przykazanie Boże?',
        options: [
          'Pamiętaj, abyś dzień święty święcił.',
          'Czcij ojca swego i matkę swoją.',
          'Nie kradnij.',
          'Nie będziesz miał bogów cudzych przede Mną.',
        ],
        correctIndex: 1,
        explanation: 'Czwarte przykazanie uczy nas szacunku i miłości wobec rodziców: „Czcij ojca swego i matkę swoją”.',
      },
      {
        id: 'q-dp-2',
        topicId: 'dziesiec-przykazan',
        question: 'Które z kolei jest przykazanie: „Pamiętaj, abyś dzień święty święcił”?',
        options: ['Pierwsze', 'Drugie', 'Trzecie', 'Piąte'],
        correctIndex: 2,
        explanation: 'To trzecie przykazanie Boże — wzywa nas do świętowania niedzieli i spotykania się z Bogiem.',
      },
      {
        id: 'q-dp-3',
        topicId: 'dziesiec-przykazan',
        question: 'Czego zabrania ósme przykazanie Boże?',
        options: [
          'Kradzieży rzeczy',
          'Mówienia fałszywego świadectwa (kłamstwa i oszczerstwa)',
          'Opuszczania modlitwy',
          'Zazdrości o rzeczy',
        ],
        correctIndex: 1,
        explanation: 'Ósme przykazanie brzmi: „Nie mów fałszywego świadectwa przeciw bliźniemu swemu” — chroni prawdę.',
      },
    ],
  },
  {
    id: 'przykazanie-milosci',
    number: 10,
    title: 'Przykazanie miłości',
    category: 'prawdy',
    categoryLabel: 'Przykazania i prawdy',
    isOrderedList: false,
    segments: [
      { id: 'pm-1', text: 'Będziesz miłował Pana Boga swego' },
      { id: 'pm-2', text: 'z całego serca swego,' },
      { id: 'pm-3', text: 'z całej duszy swojej' },
      { id: 'pm-4', text: 'i ze wszystkich sił swoich,' },
      { id: 'pm-5', text: 'a bliźniego swego jak siebie samego.' },
    ],
    summaryForChild:
      'Najważniejsze przykazanie Pana Jezusa, które podsumowuje wszystkie inne: kochaj Boga całym sobą i kochaj każdego człowieka tak, jak siebie samego.',
    practiceTip:
      'Zauważ trzy wyrażenia opisujące miłość do Boga: z całego serca, z całej duszy i ze wszystkich sił.',
    keyWordsForBlanks: ['miłował', 'serca', 'duszy', 'sił', 'bliźniego', 'siebie'],
    quizQuestions: [
      {
        id: 'q-pm-1',
        topicId: 'przykazanie-milosci',
        question: 'Jak mamy kochać naszego bliźniego według Przykazania miłości?',
        options: [
          'tylko wtedy, gdy jest miły',
          'jak siebie samego',
          'raz w tygodniu',
          'bardziej niż Pana Boga',
        ],
        correctIndex: 1,
        explanation: 'Pan Jezus powiedział: „a bliźniego swego jak siebie samego”.',
      },
    ],
  },
  {
    id: 'piec-przykazan-koscielnych',
    number: 11,
    title: 'Pięć przykazań Kościelnych',
    category: 'prawdy',
    categoryLabel: 'Przykazania i prawdy',
    isOrderedList: true,
    segments: [
      {
        id: 'pk-1',
        label: '1.',
        text: 'W niedzielę i święta nakazane uczestniczyć we Mszy Świętej i powstrzymać się od prac niekoniecznych.',
      },
      {
        id: 'pk-2',
        label: '2.',
        text: 'Przynajmniej raz w roku przystąpić do sakramentu pokuty.',
      },
      {
        id: 'pk-3',
        label: '3.',
        text: 'Przynajmniej raz w roku, w okresie wielkanocnym, przyjąć Komunię Świętą.',
      },
      {
        id: 'pk-4',
        label: '4.',
        text: 'Zachowywać nakazane posty i wstrzemięźliwość od pokarmów mięsnych, a w okresach pokuty powstrzymywać się od udziału w zabawach.',
      },
      {
        id: 'pk-5',
        label: '5.',
        text: 'Troszczyć się o potrzeby wspólnoty Kościoła.',
      },
    ],
    summaryForChild:
      'Pięć prostych zasad wspólnoty Kościoła, które pomagają nam dbać o przyjaźń z Bogiem w niedzielę, w okresie Wielkanocy i na co dzień.',
    practiceTip:
      'Wspomnij dziecku, że to minimum chrześcijanina — na przykład Komunię Świętą możemy przyjmować znacznie częściej, nawet co niedzielę!',
    keyWordsForBlanks: ['niedzielę', 'Mszy', 'pokuty', 'wielkanocnym', 'Komunię', 'posty', 'wspólnoty'],
    quizQuestions: [
      {
        id: 'q-pk-1',
        topicId: 'piec-przykazan-koscielnych',
        question: 'W jakim okresie należy przynajmniej raz w roku przyjąć Komunię Świętą?',
        options: [
          'W okresie wakacyjnym',
          'W okresie wielkanocnym',
          'Tylko w Boże Narodzenie',
          'Raz na pięć lat',
        ],
        correctIndex: 1,
        explanation: 'Trzecie przykazanie kościelne mówi: „Przynajmniej raz w roku, w okresie wielkanocnym, przyjąć Komunię Świętą”.',
      },
      {
        id: 'q-pk-2',
        topicId: 'piec-przykazan-koscielnych',
        question: 'O co wzywa nas troszczyć piąte przykazanie kościelne?',
        options: [
          'O potrzeby wspólnoty Kościoła',
          'O własne zabawki',
          'O pogodę w niedzielę',
          'O codzienne posty',
        ],
        correctIndex: 0,
        explanation: 'Piąte przykazanie kościelne brzmi: „Troszczyć się o potrzeby wspólnoty Kościoła”.',
      },
    ],
  },
  {
    id: 'glowne-prawdy-wiary',
    number: 12,
    title: 'Główne prawdy wiary',
    category: 'prawdy',
    categoryLabel: 'Przykazania i prawdy',
    isOrderedList: true,
    segments: [
      { id: 'gp-1', label: '1.', text: 'Jest jeden Bóg.' },
      {
        id: 'gp-2',
        label: '2.',
        text: 'Bóg jest sędzią sprawiedliwym, który za dobro wynagradza, a za zło karze.',
      },
      {
        id: 'gp-3',
        label: '3.',
        text: 'Są trzy Osoby Boskie: Bóg Ojciec, Syn Boży i Duch Święty.',
      },
      {
        id: 'gp-4',
        label: '4.',
        text: 'Syn Boży stał się człowiekiem i umarł na krzyżu dla naszego zbawienia.',
      },
      { id: 'gp-5', label: '5.', text: 'Dusza ludzka jest nieśmiertelna.' },
      { id: 'gp-6', label: '6.', text: 'Łaska Boża jest do zbawienia koniecznie potrzebna.' },
    ],
    summaryForChild:
      'Sześć najważniejszych fundamentów naszej wiary chrześcijańskiej — mówią o tym, kim jest Bóg, kim jest Pan Jezus i jak ważna jest nasza dusza.',
    practiceTip:
      'Liczba 6 jest kluczem: 1. Jeden Bóg, 2. Sprawiedliwy Sędzia, 3. Trzy Osoby, 4. Zbawienie na krzyżu, 5. Nieśmiertelna dusza, 6. Łaska Boża.',
    keyWordsForBlanks: ['jeden', 'sprawiedliwym', 'wynagradza', 'Osoby', 'człowiekiem', 'krzyżu', 'nieśmiertelna', 'Łaska'],
    quizQuestions: [
      {
        id: 'q-gp-1',
        topicId: 'glowne-prawdy-wiary',
        question: 'Ile jest głównych prawd wiary?',
        options: ['Pięć', 'Sześć', 'Siedem', 'Dziesięć'],
        correctIndex: 1,
        explanation: 'Głównych prawd wiary jest sześć.',
      },
      {
        id: 'q-gp-2',
        topicId: 'glowne-prawdy-wiary',
        question: 'Jak brzmi piąta główna prawda wiary?',
        options: [
          'Jest jeden Bóg.',
          'Dusza ludzka jest nieśmiertelna.',
          'Łaska Boża jest do zbawienia koniecznie potrzebna.',
          'Są trzy Osoby Boskie.',
        ],
        correctIndex: 1,
        explanation: 'Piąta prawda wiary przypomina nam, że „Dusza ludzka jest nieśmiertelna”.',
      },
      {
        id: 'q-gp-3',
        topicId: 'glowne-prawdy-wiary',
        question: 'Czego dotyczy trzecia główna prawda wiary?',
        options: [
          'Trzech Osób Boskich: Boga Ojca, Syna Bożego i Ducha Świętego',
          'Siedmiu sakramentów',
          'Dziesięciu przykazań',
          'Stworzenia świata w sześć dni',
        ],
        correctIndex: 0,
        explanation: 'Trzecia prawda wiary mówi o Trójcy Świętej: Bogu Ojcu, Synu Bożym i Duchu Świętym.',
      },
    ],
  },
  {
    id: 'siedem-sakramentow',
    number: 13,
    title: 'Siedem sakramentów świętych',
    category: 'prawdy',
    categoryLabel: 'Przykazania i prawdy',
    isOrderedList: true,
    segments: [
      { id: 'ss-1', label: '1.', text: 'Chrzest' },
      { id: 'ss-2', label: '2.', text: 'Bierzmowanie' },
      { id: 'ss-3', label: '3.', text: 'Eucharystia' },
      { id: 'ss-4', label: '4.', text: 'Pokuta i pojednanie' },
      { id: 'ss-5', label: '5.', text: 'Namaszczenie chorych' },
      { id: 'ss-6', label: '6.', text: 'Kapłaństwo' },
      { id: 'ss-7', label: '7.', text: 'Małżeństwo' },
    ],
    summaryForChild:
      'Siedem widzialnych znaków niewidzialnej łaski Bożej, które ustanowił Pan Jezus, aby towarzyszyły nam przez całe życie.',
    practiceTip:
      'Można je łatwo pogrupować: 3 wtajemniczenia (Chrzest, Bierzmowanie, Eucharystia), 2 uzdrowienia (Pokuta, Namaszczenie) i 2 powołania (Kapłaństwo, Małżeństwo).',
    keyWordsForBlanks: ['Chrzest', 'Bierzmowanie', 'Eucharystia', 'Pokuta', 'Namaszczenie', 'Kapłaństwo', 'Małżeństwo'],
    quizQuestions: [
      {
        id: 'q-ss-1',
        topicId: 'siedem-sakramentow',
        question: 'Który sakrament jest pierwszym i otwiera drzwi do życia w Kościele?',
        options: ['Eucharystia', 'Chrzest', 'Bierzmowanie', 'Pokuta'],
        correctIndex: 1,
        explanation: 'Chrzest jest pierwszym sakramentem — czyni nas dziećmi Bożymi i członkami Kościoła.',
      },
      {
        id: 'q-ss-2',
        topicId: 'siedem-sakramentow',
        question: 'Która pozycja NIE należy do siedmiu sakramentów świętych?',
        options: ['Namaszczenie chorych', 'Rachunek sumienia', 'Bierzmowanie', 'Małżeństwo'],
        correctIndex: 1,
        explanation: 'Rachunek sumienia jest jednym z warunków dobrej spowiedzi, a nie osobnym sakramentem.',
      },
    ],
  },
  {
    id: 'siedem-grzechow',
    number: 14,
    title: 'Siedem grzechów głównych',
    category: 'prawdy',
    categoryLabel: 'Przykazania i prawdy',
    isOrderedList: true,
    segments: [
      { id: 'sg-1', label: '1.', text: 'Pycha' },
      { id: 'sg-2', label: '2.', text: 'Chciwość' },
      { id: 'sg-3', label: '3.', text: 'Nieczystość' },
      { id: 'sg-4', label: '4.', text: 'Zazdrość' },
      { id: 'sg-5', label: '5.', text: 'Nieumiarkowanie w jedzeniu i piciu' },
      { id: 'sg-6', label: '6.', text: 'Gniew' },
      { id: 'sg-7', label: '7.', text: 'Lenistwo' },
    ],
    summaryForChild:
      'Siedem głównych wad serca, z których rodzą się różne złe czyny. Znając je, możemy z nimi walczyć dzięki dobrym cnotom: pokorze, hojności czy cierpliwości.',
    practiceTip:
      'Dobrym ćwiczeniem jest wymienienie przeciwieństwa każdego z nich: Pycha ↔ Pokora, Lenistwo ↔ Pracowitość.',
    keyWordsForBlanks: ['Pycha', 'Chciwość', 'Nieczystość', 'Zazdrość', 'Nieumiarkowanie', 'Gniew', 'Lenistwo'],
    quizQuestions: [
      {
        id: 'q-sg-1',
        topicId: 'siedem-grzechow',
        question: 'Który grzech stoi na pierwszym miejscu listy siedmiu grzechów głównych?',
        options: ['Gniew', 'Pycha', 'Lenistwo', 'Chciwość'],
        correctIndex: 1,
        explanation: 'Pierwszym grzechem głównym jest Pycha — czyli przekonanie, że jest się lepszym od innych i nie potrzebuje się Boga.',
      },
      {
        id: 'q-sg-2',
        topicId: 'siedem-grzechow',
        question: 'Dokończ piąty grzech główny: „Nieumiarkowanie w ...”',
        options: [
          'mówieniu i słuchaniu',
          'jedzeniu i piciu',
          'spaniu i bieganiu',
          'zabawie i śmiechu',
        ],
        correctIndex: 1,
        explanation: 'Piąty grzech główny to „Nieumiarkowanie w jedzeniu i piciu”.',
      },
    ],
  },
  {
    id: 'warunki-dobrej-spowiedzi',
    number: 15,
    title: 'Warunki dobrej spowiedzi',
    category: 'prawdy',
    categoryLabel: 'Przykazania i prawdy',
    isOrderedList: true,
    segments: [
      { id: 'ws-1', label: '1.', text: 'Rachunek sumienia' },
      { id: 'ws-2', label: '2.', text: 'Żal za grzechy' },
      { id: 'ws-3', label: '3.', text: 'Mocne postanowienie poprawy' },
      { id: 'ws-4', label: '4.', text: 'Szczera spowiedź' },
      { id: 'ws-5', label: '5.', text: 'Zadośćuczynienie Panu Bogu i bliźniemu' },
    ],
    summaryForChild:
      'Pięć kroków, które przygotowują nasze serce do spotkania z Panem Jezusem w sakramencie pokuty i pojednania.',
    practiceTip:
      'Pięć palców jednej dłoni to świetna ściąga dla 5 warunków dobrej spowiedzi!',
    keyWordsForBlanks: ['Rachunek', 'sumienia', 'Żal', 'postanowienie', 'poprawy', 'Szczera', 'Zadośćuczynienie'],
    quizQuestions: [
      {
        id: 'q-ws-1',
        topicId: 'warunki-dobrej-spowiedzi',
        question: 'Który warunek dobrej spowiedzi wykonujemy jako pierwszy?',
        options: [
          'Szczera spowiedź',
          'Rachunek sumienia',
          'Zadośćuczynienie',
          'Mocne postanowienie poprawy',
        ],
        correctIndex: 1,
        explanation: 'Najpierw robimy rachunek sumienia, czyli przypominamy sobie w obecności Boga nasze dobre i złe czyny.',
      },
      {
        id: 'q-ws-2',
        topicId: 'warunki-dobrej-spowiedzi',
        question: 'Co jest piątym, ostatnim warunkiem dobrej spowiedzi?',
        options: [
          'Żal za grzechy',
          'Zadośćuczynienie Panu Bogu i bliźniemu',
          'Post o chlebie i wodzie',
          'Przeczytanie modlitwy',
        ],
        correctIndex: 1,
        explanation: 'Piąty warunek to zadośćuczynienie — odprawienie pokuty oraz naprawienie krzywdy wyrządzonej innym.',
      },
    ],
  },
  {
    id: 'pod-twoja-obrone',
    number: 16,
    title: 'Pod Twoją obronę',
    category: 'modlitwy',
    categoryLabel: 'Codzienne modlitwy',
    isOrderedList: false,
    segments: [
      { id: 'pt-1', text: 'Pod Twoją obronę uciekamy się, Święta Boża Rodzicielko,' },
      { id: 'pt-2', text: 'naszymi prośbami racz nie gardzić w potrzebach naszych,' },
      { id: 'pt-3', text: 'ale od wszelakich złych przygód racz nas zawsze wybawiać,' },
      { id: 'pt-4', text: 'Panno chwalebna i błogosławiona.' },
      { id: 'pt-5', text: 'O Pani nasza, Orędowniczko nasza, Pośredniczko nasza, Pocieszycielko nasza.' },
      { id: 'pt-6', text: 'Z Synem swoim nas pojednaj, Synowi swojemu nas polecaj, swojemu Synowi nas oddawaj. Amen.' },
    ],
    summaryForChild:
      'Jedna z najstarszych modlitw do Matki Bożej na świecie! Prosimy w niej Maryję o opiekę, pocieszenie i prowadzenie do Jezusa.',
    practiceTip:
      'Zwróć uwagę na dwa zestawy słów na końcu: 4 tytuły Maryi (Pani, Orędowniczko, Pośredniczko, Pocieszycielko) i 3 prośby (pojednaj, polecaj, oddawaj).',
    keyWordsForBlanks: ['obronę', 'Rodzicielko', 'potrzebach', 'przygód', 'wybawiać', 'chwalebna', 'Orędowniczko', 'Pocieszycielko', 'pojednaj'],
    quizQuestions: [
      {
        id: 'q-pt-1',
        topicId: 'pod-twoja-obrone',
        question: 'Jakimi czterema tytułami zwracamy się do Maryi w drugiej części modlitwy „Pod Twoją obronę”?',
        options: [
          'Królowo, Gwiazdo, Matko, Siostro',
          'O Pani nasza, Orędowniczko nasza, Pośredniczko nasza, Pocieszycielko nasza',
          'Dziewico, Panno, Matko, Opiekunko',
          'Święta, Dobra, Czysta, Wierząca',
        ],
        correctIndex: 1,
        explanation: 'Te cztery piękne tytuły to: Pani nasza, Orędowniczko nasza, Pośredniczko nasza, Pocieszycielko nasza.',
      },
      {
        id: 'q-pt-2',
        topicId: 'pod-twoja-obrone',
        question: 'O co prosimy Maryję w ostatnim zdaniu: „Z Synem swoim nas pojednaj, Synowi swojemu nas polecaj, ...”?',
        options: [
          'swojemu Synowi nas oddawaj. Amen.',
          'zawsze nas pamiętaj. Amen.',
          'do nieba nas prowadź. Amen.',
          'od złego nas broń. Amen.',
        ],
        correctIndex: 0,
        explanation: 'Trzy prośby na końcu to: pojednaj, polecaj i oddawaj swojemu Synowi.',
      },
    ],
  },
  {
    id: 'spowiedz-powszechna',
    number: 17,
    title: 'Spowiedź powszechna',
    category: 'modlitwy',
    categoryLabel: 'Codzienne modlitwy',
    isOrderedList: false,
    segments: [
      { id: 'sp-1', text: 'Spowiadam się Bogu wszechmogącemu' },
      { id: 'sp-2', text: 'i wam, bracia i siostry,' },
      { id: 'sp-3', text: 'że bardzo zgrzeszyłem myślą, mową, uczynkiem i zaniedbaniem:' },
      { id: 'sp-4', text: 'moja wina, moja wina, moja bardzo wielka wina.' },
      { id: 'sp-5', text: 'Przeto błagam Najświętszą Maryję zawsze Dziewicę,' },
      { id: 'sp-6', text: 'wszystkich Aniołów i Świętych,' },
      { id: 'sp-7', text: 'i was, bracia i siostry,' },
      { id: 'sp-8', text: 'o modlitwę za mnie do Pana Boga naszego. Amen.' },
    ],
    summaryForChild:
      'Modlitwa, którą wspólnie odmawiamy na początku Mszy Świętej, aby przeprosić Boga i innych ludzi za nasze słabości przed spotkaniem z Jezusem.',
    practiceTip:
      'Zapamiętaj cztery sposoby, w jakie można zgrzeszyć: myślą, mową, uczynkiem i zaniedbaniem (czyli gdy nie zrobiliśmy dobra, które mogliśmy zrobić).',
    keyWordsForBlanks: ['wszechmogącemu', 'bracia', 'myślą', 'mową', 'uczynkiem', 'zaniedbaniem', 'wina', 'Aniołów', 'modlitwę'],
    quizQuestions: [
      {
        id: 'q-sp-1',
        topicId: 'spowiedz-powszechna',
        question: 'Jakie cztery słowa wymieniają rodzaje grzechów w Spowiedzi powszechnej?',
        options: [
          'wzrokiem, słuchem, krokiem i snem',
          'myślą, mową, uczynkiem i zaniedbaniem',
          'gniewem, pychą, kłamstwem i lenistwem',
          'rano, wieczór, we dnie i w nocy',
        ],
        correctIndex: 1,
        explanation: 'W Spowiedzi powszechnej mówimy: „że bardzo zgrzeszyłem myślą, mową, uczynkiem i zaniedbaniem”.',
      },
      {
        id: 'q-sp-2',
        topicId: 'spowiedz-powszechna',
        question: 'Kiedy wspólnie odmawiamy „Spowiedź powszechną” w kościele?',
        options: [
          'Na samym końcu Mszy Świętej',
          'Na początku Mszy Świętej, podczas aktu pokuty',
          'Dopiero w Wielkanoc',
          'Tylko przed obiadem',
        ],
        correctIndex: 1,
        explanation: 'Spowiedź powszechna otwiera Mszę Świętą, abyśmy z czystym sercem słuchali Słowa Bożego.',
      },
    ],
  },
  {
    id: 'aniele-bozy',
    number: 18,
    title: 'Aniele Boży',
    category: 'modlitwy',
    categoryLabel: 'Codzienne modlitwy',
    isOrderedList: false,
    segments: [
      { id: 'ab-1', text: 'Aniele Boży, stróżu mój,' },
      { id: 'ab-2', text: 'Ty zawsze przy mnie stój.' },
      { id: 'ab-3', text: 'Rano, wieczór, we dnie, w nocy' },
      { id: 'ab-4', text: 'bądź mi zawsze ku pomocy,' },
      { id: 'ab-5', text: 'strzeż duszy, ciała mego,' },
      { id: 'ab-6', text: 'zaprowadź mnie do żywota wiecznego. Amen.' },
    ],
    summaryForChild:
      'Modlitwa do naszego Anioła Stróża — przyjaciela od Pana Boga, który opiekuje się nami każdego dnia i każdej nocy.',
    practiceTip:
      'Świetna modlitwa zarówno rano po przebudzeniu, jak i wieczorem przed zaśnięciem!',
    keyWordsForBlanks: ['Aniele', 'stróżu', 'stój', 'wieczór', 'pomocy', 'duszy', 'ciała', 'żywota', 'wiecznego'],
    quizQuestions: [
      {
        id: 'q-ab-1',
        topicId: 'aniele-bozy',
        question: 'Czego ma strzec nasz Anioł Stróż według modlitwy „Aniele Boży”?',
        options: [
          'tylko naszego pokoju',
          'duszy i ciała mego',
          'książek i zabawek',
          'naszego ogrodu',
        ],
        correctIndex: 1,
        explanation: 'Prosimy Anioła Stróża: „strzeż duszy, ciała mego, zaprowadź mnie do żywota wiecznego”.',
      },
      {
        id: 'q-ab-2',
        topicId: 'aniele-bozy',
        question: 'Dokąd ma nas zaprowadzić Anioł Stróż?',
        options: [
          'do szkoły',
          'do żywota wiecznego',
          'na daleką wyspę',
          'do głębokiego lasu',
        ],
        correctIndex: 1,
        explanation: 'Ostatnie słowa modlitwy to: „zaprowadź mnie do żywota wiecznego. Amen.”',
      },
    ],
  },
];

export const ALL_QUIZ_QUESTIONS: QuizQuestion[] = CATECHISM_TOPICS.flatMap(
  (topic) => topic.quizQuestions
);

export interface MatchPairItem {
  id: string;
  left: string;
  right: string;
  topicId: string;
}

export const MATCH_PAIR_SETS: { id: string; title: string; pairs: MatchPairItem[] }[] = [
  {
    id: 'akty-poczatki',
    title: 'Akty cnót i żalu — początek i myśl główna',
    pairs: [
      { id: 'mp-1', left: 'Akt wiary', right: 'Wierzę w Ciebie, Boże żywy...', topicId: 'akt-wiary' },
      { id: 'mp-2', left: 'Akt nadziei', right: 'Ufam Tobie, boś Ty wierny...', topicId: 'akt-nadziei' },
      { id: 'mp-3', left: 'Akt miłości', right: 'Boże, choć Cię nie pojmuję...', topicId: 'akt-milosci' },
      { id: 'mp-4', left: 'Akt żalu', right: 'Ach, żałuję za me złości...', topicId: 'akt-zalu' },
    ],
  },
  {
    id: 'przykazania-numery',
    title: 'Przykazania Boże — numer i treść',
    pairs: [
      { id: 'mp-5', left: 'III Przykazanie', right: 'Pamiętaj, abyś dzień święty święcił', topicId: 'dziesiec-przykazan' },
      { id: 'mp-6', left: 'IV Przykazanie', right: 'Czcij ojca swego i matkę swoją', topicId: 'dziesiec-przykazan' },
      { id: 'mp-7', left: 'V Przykazanie', right: 'Nie zabijaj', topicId: 'dziesiec-przykazan' },
      { id: 'mp-8', left: 'VII Przykazanie', right: 'Nie kradnij', topicId: 'dziesiec-przykazan' },
    ],
  },
  {
    id: 'modlitwy-poczatki',
    title: 'Codzienne modlitwy — pierwsze słowa',
    pairs: [
      { id: 'mp-9', left: 'Ojcze nasz', right: 'Ojcze nasz, któryś jest w niebie...', topicId: 'ojcze-nasz' },
      { id: 'mp-10', left: 'Zdrowaś Maryjo', right: 'Zdrowaś Maryjo, łaski pełna...', topicId: 'zdrowas-maryjo' },
      { id: 'mp-11', left: 'Pod Twoją obronę', right: 'Pod Twoją obronę uciekamy się...', topicId: 'pod-twoja-obrone' },
      { id: 'mp-12', left: 'Aniele Boży', right: 'Aniele Boży, stróżu mój...', topicId: 'aniele-bozy' },
    ],
  },
  {
    id: 'sakramenty-warunki',
    title: 'Sakramenty i Spowiedź — pojęcia',
    pairs: [
      { id: 'mp-13', left: '1. warunek spowiedzi', right: 'Rachunek sumienia', topicId: 'warunki-dobrej-spowiedzi' },
      { id: 'mp-14', left: '5. warunek spowiedzi', right: 'Zadośćuczynienie Bogu i bliźniemu', topicId: 'warunki-dobrej-spowiedzi' },
      { id: 'mp-15', left: '1. sakrament', right: 'Chrzest', topicId: 'siedem-sakramentow' },
      { id: 'mp-16', left: '4. sakrament', right: 'Pokuta i pojednanie', topicId: 'siedem-sakramentow' },
    ],
  },
];
