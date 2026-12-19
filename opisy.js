// OPISY: narzędzia, technologie, rozwiązania cyfrowe i branże.
// Każdy wpis to karta, która otwiera się po kliknięciu.
// krotko = tekst na kafelku, opis = początek karty, sekcje = [nagłówek, [punkty]],
// zdj = zdjęcia z folderu img, grupy = przyciski do katalogu, maszyny = pasujące maszyny.
// Źródło: kapp-niles.com, stan na grudzień 2026.
const nz = (n, ile) => Array.from({ length: ile }, (_, i) => `narzedzia/${n}-${i + 1}.png`);
const CBN = ["Wykonanie pod konkretne zadanie klienta", "Zużyte ściernice można regenerować: korpus dostaje nowy nasyp CBN", "Nasyp CBN na spoiwie galwanicznym, bez obciągania"];

const NARZEDZIA = [
  { id:"n-sciernice-slimakowe-cbn", rodzaj:"Ściernice", img:"narzedzia/cbnschnecke.png", nazwa:"Ściernice ślimakowe CBN",
    krotko:"Wydajne szlifowanie uzębień zewnętrznych. Nie wymagają obciągania.",
    opis:"Walcowe ściernice w kształcie ślimaka do bardzo wydajnego szlifowania uzębień zewnętrznych i innych profili. Często pracują w parze ze ściernicą kształtową.",
    sekcje:[["Wersje", ["Zgrubna", "Wykończeniowa"]], ["Cechy", CBN]], zdj:nz("cbnschnecke", 3), grupy:["obwiedniowe"] },
  { id:"n-sciernice-ksztaltowe-cbn", rodzaj:"Ściernice", img:"narzedzia/cbnscheibe.png", nazwa:"Ściernice kształtowe CBN",
    krotko:"Uzębienia, gwinty, wirniki śrubowe i ślimaki.",
    opis:"Ściernice o kształcie dopasowanym do wrębu, jednoprofilowe lub wieloprofilowe, do obróbki zgrubnej albo wykończeniowej.",
    sekcje:[["Do czego służą", ["Uzębienia zewnętrzne i wewnętrzne w motoryzacji i lotnictwie", "Profile łukowe, gwinty, wirniki śrubowe i ślimaki", "Szlifowanie profili i uzębień z dużą prędkością", "Szlifowanie wgłębne, przecinanie i szlifowanie wałków"]], ["Cechy", CBN]], zdj:nz("cbnscheibe", 4), grupy:["ksztaltowe"] },
  { id:"n-sciernice-ceramiczne", rodzaj:"Ściernice", img:"narzedzia/korund.png", nazwa:"Ściernice ceramiczne",
    krotko:"Ściernice z korundu na spoiwie ceramicznym. Wymagają obciągania.",
    opis:"Na maszynach KAPP NILES pracują też ściernice uznanych producentów, które się obciąga. Najczęściej są to ściernice z korundu na spoiwie ceramicznym.",
    sekcje:[["Jaki materiał do czego", ["Stal: korund spiekany, stabilny i wydajny", "Żeliwo szare: elektrokorund szlachetny"]], ["Dostępne kształty", ["Ściernica ślimakowa do szlifowania obwiedniowego", "Ściernica tarczowa do szlifowania kształtowego"]]], zdj:["narzedzia/korund-2.png", "narzedzia/korund-1.png"], grupy:["obwiedniowe", "ksztaltowe"] },
  { id:"n-rolki-profilowe", rodzaj:"Obciągacze", img:"narzedzia/profilrolle.png", nazwa:"Rolki profilowe diamentowe",
    krotko:"Obciąganie ściernic ślimakowych, także do napędów elektrycznych.",
    opis:"Rolki do elastycznego lub topologicznego obciągania ceramicznych ściernic ślimakowych oraz ściernic ślimakowych CBN, które się obciąga.",
    sekcje:[["Cechy", ["Trwałe wkładki CVD o dużej odporności na zużycie", "Najwyższa dokładność profilu", "Można je wielokrotnie szlifować i pokrywać na nowo"]], ["Wersje", ["Do produkcji seryjnej: wbudowany obciągacz wierzchołka zwoju ściernicy, dzięki któremu szlifuje się też stopę zęba", "Do napędów elektrycznych: osobna wersja o podwyższonej dokładności"]]], zdj:["narzedzia/profilrolle-2.png", "narzedzia/profilrolle-1.png"], grupy:["obwiedniowe"] },
  { id:"n-rolki-ksztaltowe", rodzaj:"Obciągacze", img:"narzedzia/formrolle.png", nazwa:"Rolki obciągające do ściernic kształtowych",
    krotko:"Profilowanie ściernic do szlifowania kształtowego. Można je regenerować.",
    opis:"Spiekane rolki do profilowania ściernic kształtowych, sterowane CNC. Mają długą żywotność i można je kilka razy przeszlifować.",
    sekcje:[["Wersje", ["Ekonomiczna z diamentem naturalnym", "O długiej żywotności, z osadzanymi płytkami diamentu CVD", "O podwyższonej dokładności, do napędów elektrycznych"]]], zdj:nz("formrolle", 1), grupy:["ksztaltowe"] },
  { id:"n-rolki-pelnoprofilowe", rodzaj:"Obciągacze", img:"narzedzia/vollprofil.png", nazwa:"Rolki pełnoprofilowe",
    krotko:"Obciąganie kilku zwojów naraz w produkcji wielkoseryjnej.",
    opis:"Rolki diamentowe obejmujące kilka zwojów, do szybkiego obciągania ceramicznych ściernic ślimakowych w dużych seriach.",
    sekcje:[["Cechy", ["Wytwarzane galwanicznie metodą odwrotną", "Szeroki zakres modułów i liczby zwojów"]]], zdj:nz("vollprofil", 3), grupy:["obwiedniowe"] },
  { id:"n-kola-do-honowania", rodzaj:"Obciągacze", img:"narzedzia/honen.png", nazwa:"Koła obciągające do honowania",
    krotko:"Profilowanie pierścieni do honowania uzębień.",
    opis:"Diamentowe koła zębate do profilowania pierścieni honujących.",
    sekcje:[["Wersje", ["Samo koło obciągające", "Zestaw: koło z wbudowaną rolką, która cofa wierzchołek zęba na pierścieniu honującym"]]], zdj:nz("honen", 1) }
];

const TECHNOLOGIE = [
  { id:"t-topologiczne", img:"grind.jpg", nazwa:"Szlifowanie topologiczne", krotko:"Bez niechcianego skręcenia boku zęba",
    opis:"Podczas szlifowania bok zęba może się lekko skręcić (ang. flank twist). Ta metoda pozwala tego uniknąć albo nadać skręcenie celowo.",
    sekcje:[["Jak to działa", ["Maszyna sama oblicza tory obciągania i szlifowania", "Sterowanie prowadzi operatora krok po kroku", "Metoda sprawdza się w produkcji seryjnej"]]], zdj:["grind.jpg"], grupy:["obwiedniowe", "ksztaltowe"] },
  { id:"t-polerskie", img:"technologia/fein.jpg", nazwa:"Szlifowanie dokładne i polerskie", krotko:"Chropowatość nawet poniżej Rz 1 µm",
    opis:"Gładszy bok zęba przenosi większe obciążenia i podnosi sprawność przekładni. Obróbka odbywa się na zwykłej szlifierce do uzębień, bez osobnej maszyny.",
    dane:[["Szlifowanie dokładne","Rz 1–2,5 µm"],["Szlifowanie polerskie","Rz < 1 µm"],["Chropowatość Ra","poniżej 0,2 µm"]],
    sekcje:[["Jak to działa", ["Jedna ściernica ma dwie strefy: do zwykłego szlifowania i do wykończenia", "Polerowanie może też być osobną operacją, na przykład po kulowaniu"]]], zdj:["technologia/fein.jpg"], grupy:["obwiedniowe", "ksztaltowe"] },
  { id:"t-male-narzedzia", img:"technologia/klein.jpg", nazwa:"Małe ściernice, trudny dostęp", krotko:"Uzębienia, przy których przeszkadza kołnierz lub drugie koło",
    opis:"Szybkoobrotowe wrzeciona HS pozwalają szlifować obwiedniowo detale, które wcześniej wymagały szlifowania kształtowego lub honowania.",
    dane:[["Wrzeciono ściernicy","do 25 000 obr./min"],["Napęd detalu","do 5000 obr./min"]],
    sekcje:[["Typowe detale", ["Wałki przekładni elektrycznych", "Małe koła napędów rowerowych"]]], zdj:["technologia/klein.jpg"], maszyny:["kng350hs","kxtwin"] },
  { id:"t-cykloidalne", img:"technologia/zyklo.jpg", nazwa:"Przekładnie cykloidalne", krotko:"Koła i pierścienie do robotów",
    opis:"Przekładnie cykloidalne przenoszą duże momenty, są sztywne i mało się zużywają. Ich dwie główne części wymagają bardzo dokładnego profilu.",
    sekcje:[["Co się szlifuje", ["Koła cykloidalne", "Pierścienie, w których osadza się rolki"]]], zdj:["technologia/zyklo.jpg"], maszyny:DETALE.find(d => d.img === "kurvenscheibe").m },
  { id:"t-daszkowe", img:"technologia/doppel.jpg", nazwa:"Uzębienia daszkowe (strzałkowe)", krotko:"Mała szczelina między połówkami koła",
    opis:"Koło daszkowe ma dwie połówki o przeciwnym pochyleniu zębów, więc siły osiowe się znoszą. Im mniejsza szczelina między nimi, tym lżejsza przekładnia i trudniejsze szlifowanie.",
    sekcje:[["Rozwiązania", ["Małe ściernice CBN dobrane do szerokości szczeliny", "Wrzeciona z dodatkowym podparciem", "Pomiar położenia punktu przecięcia połówek na szlifierce i na maszynie KNM"]], ["Przykład", ["Razem z producentem lotniczym KAPP NILES zmniejszył szczelinę z 30 do 15 mm"]]], zdj:["technologia/doppel.jpg","technologia/doppel2.jpg"], maszyny:["vx","kngmaster","ze","kng5p"] }
];

const CYFROWE = [
  { id:"c-kn-connect", img:"technologia/d-connect.png", nazwa:"KN connect", krotko:"Podłącza maszynę do sieci zakładu",
    opis:"Osobny komputer przemysłowy łączy maszynę z siecią zakładu. To podstawa pozostałych rozwiązań cyfrowych.",
    sekcje:[["Co daje", ["Dane z maszyny w standardach OPC UA i umati", "Zapora sieciowa i interfejs z certyfikatem TÜV", "Działa także ze starszymi maszynami"]]] },
  { id:"c-czujniki", img:"technologia/d-sensor.png", nazwa:"Pakiet czujników", krotko:"Dodatkowe pomiary wewnątrz maszyny",
    opis:"Dodatkowe czujniki rejestrują sygnały z maszyny, także o wysokiej częstotliwości.",
    sekcje:[["Do czego służy", ["Ocena stanu osi", "Analiza procesu szlifowania"]]] },
  { id:"c-closed-loop", img:"technologia/d-loop.png", nazwa:"Closed Loop", krotko:"Wynik pomiaru sam koryguje szlifowanie",
    opis:"Maszyna pomiarowa przesyła poprawki do szlifierki przez sieć lub USB. Korekta może być automatyczna albo ręczna.",
    sekcje:[["Co koryguje", ["Odchyłki położenia zarysu fHα i linii zęba fHβ", "Długość pomiarową przez zęby Wk i wymiar przez kulki"]], ["Co daje", ["Mniej braków", "Współpracę z maszynami innych producentów dzięki formatowi GDE"]]] },
  { id:"c-narzedzia", img:"technologia/d-tool.png", nazwa:"Zarządzanie narzędziami", krotko:"Prowadzi operatora przez przezbrojenie",
    opis:"System pokazuje kolejne kroki wymiany i dane każdego elementu: numer, geometrię i parametry pracy.",
    sekcje:[["Co daje", ["Krótsze przygotowanie maszyny", "Mniejsze ryzyko założenia złej części i kolizji", "Łatwiejsze planowanie i ocenę stanu narzędzi"]]] },
  { id:"c-stan-maszyny", img:"technologia/d-cond.png", nazwa:"Monitorowanie stanu maszyny", krotko:"Ostrzega przed zużyciem osi",
    opis:"Maszyna regularnie sprawdza osie liniowe i obrotowe. Zużycie podaje w skali od 0 do 100 razem z prognozą trwałości.",
    sekcje:[["Co daje", ["Mniej nieplanowanych przestojów", "Wymianę części wtedy, gdy naprawdę trzeba", "Stałą jakość produkcji"]]] },
  { id:"c-proces", img:"technologia/d-proc.png", nazwa:"Monitorowanie procesu", krotko:"Sprawdza każdą sztukę podczas szlifowania",
    opis:"System na bieżąco ocenia sygnały ze szlifowania. Wykrywa na przykład sztuki, które mogłyby hałasować w przekładni.",
    sekcje:[["Co daje", ["Kontrolę 100% detali w czasie rzeczywistym", "Wczesne odrzucanie podejrzanych sztuk", "Ocenę stanu ściernicy i falistości", "Limity ustawiane pod własne wymagania"]]] },
  { id:"c-sledzenie", img:"technologia/d-part.png", nazwa:"Śledzenie detali", krotko:"Historia obróbki każdej sztuki",
    opis:"Każdy detal dostaje numer i własny zapis danych ze szlifowania.",
    sekcje:[["Co daje", ["Pełną dokumentację produkcji", "Przekazywanie danych do systemów zakładu", "Szybsze szukanie przyczyn błędów"]]] }
];
CYFROWE.forEach(c => c.zdj = [c.img]);

const BRANZE = [
  { id:"b-elektromobilnosc", img:"twin.jpg", nazwa:"Elektromobilność", detal:"e-getriebewelle",
    opis:"Przekładnie aut elektrycznych muszą być ciche i wydajne w szerokim zakresie obrotów. Dlatego koła mają znacznie ciaśniejsze tolerancje niż w autach spalinowych.",
    sekcje:[["Rozwiązania", ["Szlifowanie dokładne i polerskie, które zmniejsza straty", "Małe ściernice do wałków z trudnym dostępem", "Monitorowanie procesu i analiza falistości, które wykrywają głośne koła", "Rolki obciągające o podwyższonej dokładności"]]], zdj:["twin.jpg","technologia/klein.jpg"], maszyny:["kng350hs","kxtwin","kng350","kx300p","knm2x"] },
  { id:"b-wiatr", img:"ring.jpg", nazwa:"Energetyka wiatrowa", detal:"planetenrad",
    opis:"Koła obiegowe, wieńce i zębniki turbin wiatrowych są duże, a mimo to wymagają bardzo dokładnych boków zębów.",
    sekcje:[["Co na czym", ["Koła obiegowe do 1250 mm: KNG master, większe: seria ZP", "Wieńce wewnętrzne: ZPI", "Zębniki: KNG master", "Pomiar: KNM 9X, a największe detale na serii KNM X"]], ["Automatyczna wymiana ściernicy", ["Trwa poniżej 2 minut i pozwala użyć kilku ściernic w jednym cyklu"]]], zdj:["ring.jpg","technologia/hohl.jpg","technologia/fein.jpg"], maszyny:["kngmaster","zp","zpi","zpie","knm9x","knm30x"] },
  { id:"b-lotnictwo", img:"shaft.jpg", nazwa:"Lotnictwo", detal:"antriebswelle",
    opis:"W lotnictwie liczy się najwyższa jakość każdej sztuki i pełna dokumentacja procesu. KAPP NILES pracuje dla tej branży od ponad 40 lat.",
    sekcje:[["Seria VX", ["Do sześciu ściernic CBN w jednym ustawieniu", "Pomiar detalu przed szlifowaniem i po nim", "Rozwiązania do kół daszkowych i potrójnych zębników"]], ["Ściernice CBN pro", ["Chropowatość detalu poniżej Ra 0,2 µm"]]], zdj:["shaft.jpg","technologia/vx.jpg","technologia/cbnpro.jpg"], maszyny:["vx","kngmaster","ze","kng5p","kx500","knm4x"] },
  { id:"b-robotyka", img:"conveyor.jpg", nazwa:"Robotyka", detal:"kurvenscheibe",
    opis:"Przeguby robotów potrzebują małych, sztywnych i dokładnych przekładni. Im mniejszy robot, tym drobniejsze uzębienie.",
    sekcje:[["Co się szlifuje", ["Małe koła obiegowe od modułu 0,3 mm", "Koła cykloidalne o promieniu profilu od 0,5 mm", "Pierścienie na rolki, także z pełnego materiału"]], ["Pomiar", ["KNM 2X z podparciem przystosowanym do małych i delikatnych części"]]], zdj:["conveyor.jpg","technologia/zyklo.jpg","technologia/robot.jpg"], maszyny:["kng350","kxdyn","kxtwin","kx300p","kx500","kng5p","knm2x"] }
];
