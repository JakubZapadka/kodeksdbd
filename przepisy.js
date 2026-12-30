// Każdy artykuł ma własny numer w obrębie kodeksu. Numery są też częścią linków.
const chapters = [
  { id: "ogolne", label: "Zasady ogólne", icon: "scales" },
  { id: "poscig", label: "Pościg i palety", icon: "footprints" },
  { id: "haki", label: "Haki i ratunek", icon: "hook" },
  { id: "final", label: "Koniec próby", icon: "gate" }
];

const books = {
  zabojca: {
    title: "Kodeks Zabójcy",
    rules: [
      {
        number: 1, chapter: "ogolne", art: 0, title: "Zakaz tunelowania",
        text: "Zabójcy zabrania się ścigania Ocalałego, który właśnie zszedł z haka. Jeżeli Ocalały sam wbiegnie pod broń, Zabójca ma obowiązek ominąć go i przeprosić.",
        ruling: "O tym, jak długo trwa „właśnie”, rozstrzyga zainteresowany Ocalały po zakończeniu meczu.",
        tags: "tunnel tunneling tunelowanie"
      },
      {
        number: 2, chapter: "ogolne", art: 1, title: "Zakaz kampienia",
        text: "Po zawieszeniu Ocalałego na haku Zabójca ma obowiązek niezwłocznie udać się na drugi koniec mapy i tam przemyśleć swoje zachowanie.",
        ruling: "Jeżeli z drugiego końca mapy nadal widać hak, należy odwrócić się do ściany. Brak ściany nie stanowi okoliczności łagodzącej.",
        tags: "camp camping facecamp proxy camp kampowanie kampienie"
      },
      {
        number: 3, chapter: "ogolne", art: 2, title: "Zakaz gry na czas",
        text: "Powalonego Ocalałego należy podnieść bezzwłocznie. Zwłoka dłuższa niż czas potrzebny na ustawienie się kolegi z latarką stanowi slugowanie.",
        ruling: "W razie wątpliwości czas liczy kolega z latarką. Jeżeli spudłuje, pomiar należy powtórzyć.",
        tags: "slug slugging ziemia"
      },
      {
        number: 4, chapter: "ogolne", art: 3, title: "Zasada równego traktowania",
        text: "Zanim ktokolwiek trafi na hak po raz drugi, wszyscy muszą wisieć po raz pierwszy. Zabójca sam prowadzi ewidencję, również w przypadku czterech identycznych Meg.",
        ruling: "Na rozprawie ustalono, że Meg w czerwonej koszulce to była zupełnie inna Meg w czerwonej koszulce.",
        tags: "hooki kolejność"
      },
      {
        number: 5, chapter: "poscig", art: 4, title: "Prawo do udanego pościgu",
        text: "Każdemu Ocalałemu przysługują trzy pełne okrążenia przeszkody. Zmiana kierunku biegu przez Zabójcę zeruje licznik.",
        ruling: "Skracanie drogi znane jako mindgame stanowi próbę obejścia przepisu. Dosłownie.",
        tags: "loop pętla chase"
      },
      {
        number: 6, chapter: "poscig", art: 5, title: "Pierwszeństwo palety",
        text: "Zabójca, który dostrzegł Ocalałego czekającego przy palecie, ma obowiązek wejść pod paletę. Cofnięcie się w ostatniej chwili narusza zasadę zaufania.",
        ruling: "Dopuszcza się ominięcie palety za pisemną zgodą osoby, która od czterdziestu sekund za nią stoi.",
        tags: "stun pallet"
      },
      {
        number: 7, chapter: "poscig", art: 6, title: "Nietykalność okna",
        text: "Jeżeli na ekranie Ocalałego obie jego stopy znalazły się już za oknem, wszelkie dalsze roszczenia Zabójcy do trafienia wygasają z mocy prawa.",
        ruling: "Nagranie z perspektywy Zabójcy oddalono. Przedstawia inny przebieg zdarzeń.",
        tags: "ping lag vault hit"
      },
      {
        number: 8, chapter: "poscig", art: 7, title: "Obowiązek kontaktu wzrokowego",
        text: "Podczas podnoszenia Ocalałego Zabójca ma obowiązek patrzeć w kierunku najbliższej włączonej latarki. Patrzenie w ścianę uznaje się za brak kultury.",
        ruling: "Jeżeli świecą dwie osoby, pierwszeństwo ma ta, która ma dziś zadanie dzienne.",
        tags: "flashlight save blind lightborn"
      },
      {
        number: 9, chapter: "haki", art: 8, title: "Ochrona debiutanta",
        text: "Zabójca odstępuje od trzeciego powieszenia gracza, który oświadczył, że dopiero się uczy. Oświadczenie może złożyć czat w imieniu streamera.",
        ruling: "Dwa tysiące godzin w menu głównym nie przesądza o znajomości gry.",
        tags: "nowy gracz stream"
      },
      {
        number: 10, chapter: "haki", art: 9, title: "Korytarz życia",
        text: "Osobie biegnącej na ratunek należy ustąpić pierwszeństwa. Jeżeli na ratunek biegną wszyscy, Zabójca powinien zabezpieczyć teren i kierować ruchem.",
        ruling: "Uderzenie ratownika w drodze na miejsce zdarzenia uznano za utrudnianie czynności służbowych.",
        tags: "unhook odbicie"
      },
      {
        number: 11, chapter: "haki", art: 10, title: "Tajemnica szafki",
        text: "Wejście Ocalałego do szafki przerywa kontakt wzrokowy. Nawet jeśli odbyło się na oczach Zabójcy, miejsce pobytu Ocalałego pozostaje prawnie nieznane.",
        ruling: "Wystająca przez drzwi część płaszcza nie jest samodzielnym uczestnikiem próby.",
        tags: "locker head on"
      },
      {
        number: 12, chapter: "haki", art: 11, title: "Przerwa na leczenie",
        text: "Dwóch kucających pod hakiem Ocalałych tworzy tymczasową placówkę medyczną. Do czasu zakończenia leczenia na jej terenie obowiązuje cisza nocna.",
        ruling: "Zabójca z piłą mechaniczną zobowiązany jest wyłączyć silnik i poczekać na korytarzu.",
        tags: "heal apteczka"
      },
      {
        number: 13, chapter: "final", art: 12, title: "Prawo do włazu",
        text: "Ostatniemu Ocalałemu przysługuje właz. Jeżeli nie zna drogi, Zabójca zapewnia bezpłatny transport na ramieniu i rozładunek na miejscu.",
        ruling: "Szamotanie się pasażera nie stanowi rezygnacji z przewozu. Pasażer po prostu jeszcze nie wie, że jedzie do domu.",
        tags: "hatch klapa 4k wiggle"
      },
      {
        number: 14, chapter: "final", art: 13, title: "Protokół pożegnalny",
        text: "Po otwarciu bramy Zabójca stawia się przy wyjściu, aby obejrzeć pożegnalne przysiady. Nieobecność uniemożliwia Ocalałym opuszczenie terenu próby.",
        ruling: "Argument „mogli po prostu wyjść” wielokrotnie rozpatrywano i każdorazowo odrzucano.",
        tags: "teabag tbag brama exit gate"
      },
      {
        number: 15, chapter: "final", art: 14, title: "Zakaz wygrywania debiutu",
        text: "Zabójca, który po raz pierwszy uruchomił grę i wyeliminował całą czwórkę, ma obowiązek publicznie potwierdzić, że trafił na boty.",
        ruling: "Jeśli wszyscy czterej przeciwnicy protestują na czacie, uznaje się, że boty zostały znacznie ulepszone.",
        tags: "4k stream boty mmr"
      },
      {
        number: 16, chapter: "final", art: 15, title: "Prawo do ostatniego słowa",
        text: "Po zakończeniu próby Zabójca wpisuje „gg” i pozostaje na czacie do czasu otrzymania pełnej listy perków, których nie wolno mu było użyć.",
        ruling: "Wykaz obowiązuje z mocą wsteczną od początku właśnie zakończonego meczu.",
        tags: "czat chat build noed"
      }
    ]
  },
  ocalaly: {
    title: "Kodeks Ocalałego",
    rules: [
      {
        number: 1, chapter: "ogolne", art: 2, title: "Domniemanie naprawy generatora",
        text: "Ocalały ma prawo zakładać, że ktoś inny naprawia generator. Jeżeli z prawa tego skorzysta cała czwórka, winę za brak postępu ponosi osoba w pościgu.",
        ruling: "Trzy minuty pościgu przy pięciu generatorach uznano za czas niewystarczający na wybór generatora.",
        tags: "gen rush genrush"
      },
      {
        number: 2, chapter: "ogolne", art: 10, title: "Prawo do pracy zdalnej",
        text: "Dwight przebywający w szafce może wykonywać obowiązki koordynatora zespołu. Do jego zadań należy ustalenie, czy Zabójca już sobie poszedł.",
        ruling: "Przy dwóch Dwightach drugi pełni funkcję zastępcy w sąsiedniej szafce.",
        tags: "locker"
      },
      {
        number: 3, chapter: "ogolne", art: 3, title: "Odpowiedzialność za wybuch",
        text: "Po nieudanym teście umiejętności należy natychmiast spojrzeć na najbliższego współpracownika. Pierwsza osoba, która odwróci wzrok, przyjmuje winę.",
        ruling: "Jeżeli przy generatorze była tylko jedna osoba, do protokołu wpisuje się skok pingu.",
        tags: "skillcheck skill check gen"
      },
      {
        number: 4, chapter: "ogolne", art: 14, title: "Zasada pełnej gotowości",
        text: "Ostatni Ocalały w lobby zaznacza gotowość dopiero po upływie czasu niezbędnego na zmianę stroju, przeczytanie czterech perków i powrót do poprzedniego stroju.",
        ruling: "Czynności tych nie można było dokonać w ciągu ośmiu minut oczekiwania na mecz, bo wtedy nikt nie patrzył.",
        tags: "skin perk ready"
      },
      {
        number: 5, chapter: "poscig", art: 4, title: "Obowiązek dzielenia się pościgiem",
        text: "Ocalały ścigany dłużej niż dziesięć sekund powinien przekazać pościg koledze. Kolegę najłatwiej znaleźć przy generatorze naprawionym w 99 procentach.",
        ruling: "Okrzyk „nie tutaj” potwierdza, że kolega zauważył przybycie zmiennika.",
        tags: "chase gen"
      },
      {
        number: 6, chapter: "poscig", art: 5, title: "Ochrona palety w chacie",
        text: "Paleta w chacie Zabójcy stanowi dobro wspólne i podlega ścisłej ochronie. Zrzucenie jej przy pięciu generatorach wymaga zgody konserwatora zabytków.",
        ruling: "Zgody nie wydano. Wniosek wpłynął już po rozebraniu zabytku.",
        tags: "shack god pallet"
      },
      {
        number: 7, chapter: "poscig", art: 6, title: "Prawo do powtórki",
        text: "Ocalały, któremu udało się raz zmylić Zabójcę przy oknie, zobowiązany jest wykonać identyczny manewr po raz drugi, aby upewnić się, że już nie działa.",
        ruling: "Przy trzeciej próbie okno zamyka sam Byt, kończąc postępowanie dowodowe.",
        tags: "loop shack vault"
      },
      {
        number: 8, chapter: "poscig", art: 7, title: "Licencja na latarkę",
        text: "Posiadacz latarki jest zwolniony z naprawy generatorów na czas podążania za Zabójcą. Do ważności licencji wystarczy raz skutecznie oślepić drzewo.",
        ruling: "W przypadku braku drzew można użyć potylicy Zabójcy.",
        tags: "flashlight save blind"
      },
      {
        number: 9, chapter: "haki", art: 1, title: "Zasada trzech ratowników",
        text: "Na pierwszy hak ruszają wszyscy trzej wolni Ocalali. Po nawiązaniu kontaktu wzrokowego wszyscy trzej wracają do generatorów, zakładając, że ktoś zostanie.",
        ruling: "Osobę na haku poucza się, by następnym razem lepiej koordynowała akcję.",
        tags: "unhook solo queue"
      },
      {
        number: 10, chapter: "haki", art: 9, title: "Ustawowy termin ratunku",
        text: "Ratunek należy rozpocząć w ostatniej możliwej sekundzie. Dojazd, korki na paletach oraz czas potrzebny na ominięcie kamienia wliczają się do terminu.",
        ruling: "Stwierdzenie „u mnie jeszcze był pasek” nie przywraca poprzedniej fazy haka.",
        tags: "unhook drugi stage"
      },
      {
        number: 11, chapter: "haki", art: 11, title: "Wybór lekarza prowadzącego",
        text: "Po zdjęciu z haka należy oddalić się od osoby z apteczką o co najmniej pół mapy, po czym przykucnąć i zażądać od niej natychmiastowego leczenia.",
        ruling: "Jeżeli lekarz nie dotarł na miejsce, należy wrócić pod hak i tam go poszukać.",
        tags: "heal medkit"
      },
      {
        number: 12, chapter: "haki", art: 0, title: "Immunitet po odhaczeniu",
        text: "Ocalały zdjęty z haka może z własnej woli zasłonić zdrowego kolegę. Po otrzymaniu ciosu nabywa prawo do złożenia skargi o tunelowanie.",
        ruling: "Fakt, że Zabójca trzykrotnie próbował go ominąć, dowodzi uporczywości pościgu.",
        tags: "tunnel body block bodyblock"
      },
      {
        number: 13, chapter: "final", art: 12, title: "Pierwszeństwo do włazu",
        text: "Prawo do włazu nabywa Ocalały, który jako pierwszy przewidział porażkę drużyny i podjął przygotowania do niej już przy pięciu generatorach.",
        ruling: "Wielominutowe przebywanie na skraju mapy zakwalifikowano jako oględziny terenu.",
        tags: "hatch klapa"
      },
      {
        number: 14, chapter: "final", art: 13, title: "Zasada dziewięćdziesięciu dziewięciu procent",
        text: "Bramę należy otworzyć prawie do końca, a następnie odejść. Ostatni procent pozostawia się rannemu koledze, który właśnie biegnie do niej z Zabójcą na plecach.",
        ruling: "Z protokołu wynika, że kolega był przekonany, iż brama jest otwarta. Taki właśnie efekt zamierzano osiągnąć.",
        tags: "99 exit gate"
      },
      {
        number: 15, chapter: "final", art: 8, title: "Obowiązek pożegnania",
        text: "Przed wyjściem należy wykonać dwa przysiady w obecności Zabójcy. W przypadku nagłego zgonu na progu wyjścia przysiady uznaje się za wykonane.",
        ruling: "Rada przypomina, że w sprawach przeciwko Łowcy Śmierci odległość od bramy mierzy się po zwinięciu łańcucha.",
        tags: "teabag tbag brama just leave"
      },
      {
        number: 16, chapter: "final", art: 15, title: "Protokół pomeczowy",
        text: "W razie ucieczki należy napisać „ez”. W razie porażki należy szczegółowo objaśnić Zabójcy, w jaki sposób powinien był przegrać.",
        ruling: "Gracze konsolowi mogą wygłosić uzasadnienie do wyłączonego mikrofonu.",
        tags: "czat chat gg"
      }
    ]
  }
};

const glossary = [
  ["4K", "Mecz, w którym Zabójca wyeliminował wszystkich czterech Ocalałych. Zwykle początek obrad Rady Mgły."],
  ["Bodyblock", "Zastawienie komuś drogi własną postacią. Niekiedy po to, żeby przyjąć cios za kolegę."],
  ["Byt", "Tajemnicza siła, która więzi uczestników prób we Mgle. W korespondencji urzędowej występuje jako organizator."],
  ["Camping (kampienie)", "Pilnowanie okolicy haka przez Zabójcę, żeby utrudnić odbicie wiszącej osoby."],
  ["Chase", "Pościg. Czas, w którym ścigany gracz liczy na naprawę generatorów przez resztę zespołu."],
  ["Gen", "Generator. Maszyna, którą Ocalali naprawiają, aby zasilić bramy wyjściowe."],
  ["GG", "Od angielskiego „good game”, czyli podziękowanie za grę. Znaczenie zależy od liczby wykrzykników."],
  ["Hatch", "Właz, przez który ostatni Ocalały może uciec z próby."],
  ["Killer", "Zabójca. W postępowaniu przed Radą Mgły występuje najczęściej jako strona pozwana."],
  ["Loop", "Pętla, czyli trasa wokół przeszkody, którą Ocalały wykorzystuje do przedłużenia pościgu."],
  ["Perk", "Umiejętność wybierana przed meczem. Zestaw wybranych umiejętności gracze nazywają buildem."],
  ["Próba", "Pojedynczy mecz w Dead by Daylight."],
  ["Shack", "Chata Zabójcy. Niewielki budynek z oknem i wyjątkowo cenną paletą."],
  ["Slugowanie", "Pozostawienie powalonego Ocalałego na ziemi zamiast podniesienia go i zaniesienia na hak."],
  ["Surv", "Skrót od angielskiego „survivor”, czyli Ocalały. Jeden z czterech członków zespołu."],
  ["Teabagowanie", "Szybkie, powtarzane kucanie. Zależnie od sytuacji może oznaczać podziękowanie, zaczepkę albo wniosek o leczenie."],
  ["Tunelowanie", "Skupienie pościgów na jednym Ocalałym, zwłaszcza tuż po zdjęciu go z haka, żeby szybko wyeliminować go z meczu."]
];
