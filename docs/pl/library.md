<!-- source: library.md 2644b0a6e226 -->

# Biblioteka

<!-- mac -->
Na Macu aplikacja czyta Biblie i książki z trzech miejsc i nigdy ich nie zmienia:

| Folder | Co |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | Twój folder modułów: to, co do niego skopiujesz, i moduły, które zbudujesz |
| Wewnątrz aplikacji | Moduły wbudowane (poniżej) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | Biblioteka e-Sword X, jeśli masz e-Sword X |

- Gdy moduł jest w więcej niż jednym miejscu, używany jest pierwszy z tej listy, chyba że wybierzesz kopię z e-Sword X w sekcji **Też w e-Sword X**.
- e-Sword X nie jest potrzebny. Bez niego ten folder jest pomijany.
- Aby pominąć bibliotekę e-Sword X, wyłącz **Czytaj w e-Sword X** na ekranie Biblioteka.
<!-- /mac -->

<!-- windows -->
W systemie Windows aplikacja czyta Biblie i książki z dwóch miejsc i nigdy ich nie zmienia:

| Folder | Co |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | Twój folder modułów: to, co do niego skopiujesz, i moduły, które zbudujesz |
| Wewnątrz aplikacji | Moduły wbudowane (poniżej) |

Gdy moduł jest w obu miejscach, używana jest kopia z Twojego folderu modułów.
<!-- /windows -->

<!-- github -->
**Spis treści:** [Ekran Biblioteka](#the-library-screen) · [Moduły wbudowane](#built-in-modules) · [Formaty](#formats) · [Dodawanie modułów](#adding-modules) · [Budowanie modułów](#building-modules) · [Bezpłatne moduły, które warto mieć](#free-modules-worth-having) · [Podziękowania dla e-Sword](#thanks-to-e-sword)
<!-- /github -->

## Ekran Biblioteka

- Wymienia każdy moduł, z jego rozmiarem i funkcjami. ⓘ obok modułu pokazuje jego opis, warunki (domena publiczna, otwarta licencja, użytek niekomercyjny lub osobisty) i folder, z którego pochodzi. Moduły budowane przez aplikację mają też krótką historię dzieła.
- **W oknie wyboru** określa, które Biblie pojawiają się w menu Biblii. Menu grupuje je według języka: najpierw angielskie, potem inne języki, potem języki oryginalne.
- Ustaw domyślną Biblię oraz kolejność [komentarzy](app:library#commentaries) i [słowników](app:library#dictionaries).
- **Skanuj ponownie** wczytuje moduły dodane od uruchomienia aplikacji.
- **Pokaż w <!-- mac -->Finderze<!-- /mac --><!-- github --> (Mac) lub <!-- /github --><!-- windows -->Eksploratorze plików<!-- /windows --><!-- github --> (Windows)<!-- /github -->** otwiera Twój folder modułów.
<!-- mac -->
- **Czytaj w e-Sword X** włącza lub wyłącza bibliotekę e-Sword X.
- [Też w e-Sword X](app:library#copies) wymienia moduły, które mają zarówno aplikacja, jak i e-Sword X, oraz która kopia jest czytana dla każdego z nich. Domyślna jest kopia aplikacji. ⓘ obok każdego wyboru go wyjaśnia.
<!-- /mac -->

## Moduły wbudowane

Aplikacja ma je w zestawie, więc działa bez instalowania czegokolwiek innego. Wszystkie są w domenie publicznej, chyba że tabela mówi inaczej. ⓘ każdego modułu pokazuje jego autorów i źródła.

| Moduł | Źródło |
|---|---|
| King James Version (KJV), ze słowami Chrystusa na czerwono | eBible.org i CrossWire |
| King James Version z numerami Strong's (KJV+) | eBible.org i CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | Policzona na podstawie KJV+ |
| Treasury of Scripture Knowledge (TSK), odsyłacze | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, z Christian Classics Ethereal Library |
| Easton's Bible Dictionary | CrossWire, z Christian Classics Ethereal Library |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), ze słowami Chrystusa na czerwono | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Angielska Septuaginta Brentona (1844), z apokryfami | eBible.org |
| Grecka Septuaginta Brentona (1844), z apokryfami | eBible.org |
| Biblia Tyndale'a (1526–1534) | CrossWire, z Wikiźródeł |
| Biblia genewska (1599) | CrossWire |
| Biblia Douay-Rheims (rewizja Challonera) | CrossWire |
| Wulgata łacińska (klementyńska, 1592) | Clementine Vulgate Project |
| Syryjski Nowy Testament Peszitty (1905) | CrossWire |
| Angielskie przekłady Nowego Testamentu Peszitty autorstwa Murdocka i Etheridge'a | CrossWire |
| Hebrajska Biblia Ginsburga (1894) i Ginsburg+ słowo po słowie | Projekt Ginsburg Hebrew Bible (Apache-2.0 i GPL-3.0); angielski tekst Ginsburg+ z WLC+ |
| Miqra według Masory (MAM): hebrajski Stary Testament Kodeksu z Aleppo i MAM+ słowo po słowie | Hebrajskie Wikiźródła (CC BY-SA); angielski tekst MAM+ z WLC+ |
| Targum (aramejski): Onkelos do Tory, Jonatan do Proroków, targumy do Pism | Sefaria: Onkelos z Torat Emet, Mikraot Gedolot, Kroniki z Wikiźródeł |
| Targum Pseudo-Jonatana (aramejski) | Sefaria, z Torat Emet |
| Targum Pseudo-Jonatana (angielski): przekład Etheridge'a (1862) | Sefaria; jeden werset z jej Community Translation (CC0) |
| Targum+ i Ps-Jon+: aramejski Targum i Targum Pseudo-Jonatana słowo po słowie, z numerami Strong's i tekstem angielskim. **Tylko do użytku niekomercyjnego** (CC BY-NC) | Tekst angielski i numery z WLC+ (STEPBible, CC BY), gdy słowo ma odpowiednik w hebrajskim, w przeciwnym razie ze słownika Jastrowa (digitalizacja Sefarii, CC BY-NC) |
| LXX-Brenton+: grecka Septuaginta słowo po słowie, z apokryfami, numerami Strong's i tekstem angielskim | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: Wulgata klementyńska słowo po słowie, z numerami Strong's i tekstem angielskim. **Tylko do użytku niekomercyjnego** (CC BY-NC-SA) | Tagger Stanza, wytrenowany na banku drzew PROIEL (CC BY-NC-SA); Whitaker's WORDS; numery z WLC+, Byz+ i LXX-Brenton+ |
| Peshitta+: syryjska Peszitta słowo po słowie, z tekstem angielskim i numerami Strong's z greckiego | Byz+ i STEPBible (CC BY), przekłady Murdocka i Etheridge'a |
| Grecki NT: bizantyjski Tekst Większościowy (Byz, 2018) | Robinson i Pierpont |
| Byz+: bizantyjski grecki NT słowo po słowie | Robinson i Pierpont; tekst angielski ze STEPBible (CC BY) |
| Kodeks Leningradzki w wydaniu Westminster (WLC), hebrajski Stary Testament, i WLC+ słowo po słowie | Open Scriptures; angielski tekst WLC+ ze STEPBible (CC BY) |
| Webster's Bible z numerami Strong's (Webster+) | eBible.org; numery przeniesione z KJV+ |
| Berean Standard Bible (BSB), ze słowami Chrystusa na czerwono | berean.bible |
| Berean Standard Bible z numerami Strong's (BSB+) | berean.bible, z jej tabel przekładu |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, z Christian Classics Ethereal Library |
| Adam Clarke's Commentary on the Bible | CrossWire, z Wikiźródeł |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, z Wikiźródeł |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, z Wikiźródeł |
| Spurgeon's Treasury of David (Psalmy) | CrossWire, ze Spurgeon Archive |
| OpenBible.info Cross-References, powiązania, które czytelnicy uznali za pomocne | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, z Christian Classics Ethereal Library |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, z Christian Classics Ethereal Library |
| Bible Places: gdzie leży każde miejsce i wersety, które je wymieniają | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, wydanie Akai Tsurugi (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), pełny | Wydanie Elirana Wonga |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, z Christian Classics Ethereal Library |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: piętnaście map, od patriarchów, Wyjścia i plemion, przez królestwo Dawida, podzielone królestwa oraz imperia asyryjskie, babilońskie i perskie, po ziemię i działalność Jezusa, podróże Pawła, siedem Kościołów i Cesarstwo Rzymskie, z planami Jerozolimy w czasach Starego Testamentu i w czasach Jezusa | Narysowane dla aplikacji na podstawie OpenBible.info (CC BY), danych o terenie NASA i USGS oraz Natural Earth |
| Dzieła Józefa Flawiusza (przekład Whistona): Autobiografia, Dawne dzieje Izraela, Wojna żydowska, Przeciw Apionowi | Christian Classics Ethereal Library |
| Edersheim, The Life and Times of Jesus the Messiah | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (wydanie Forbusha, 1926) | Project Gutenberg |
| Bunyan, The Pilgrim's Progress, obie części | Christian Classics Ethereal Library |
| Brat Wawrzyniec, The Practice of the Presence of God | Christian Classics Ethereal Library |
| Clarence Larkin: Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) i Rightly Dividing the Word (1921), z wykresami jako obrazami | Skany drukowanych książek z Internet Archive |
| E. M. Bounds o modlitwie: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity i The Weapon of Prayer | Christian Classics Ethereal Library |
| Sheldon, In His Steps (1896) | Christian Classics Ethereal Library |
| Strong's Systematic Theology (1907), wszystkie trzy tomy | Project Gutenberg |

<!-- mac -->
Jeśli e-Sword X też ma któryś z nich, możesz czytać jego kopię: wybierz **e-Sword X** obok niego w sekcji [Też w e-Sword X](app:library#copies) na ekranie Biblioteka. Ta lista jest widoczna tylko wtedy, gdy **Czytaj w e-Sword X** jest włączone.
<!-- /mac -->

## Formaty

Aplikacja czyta formaty e-Sword X dla Maca:

| Rozszerzenie | Co |
|---|---|
| `.bbli` | Biblie |
| `.cmti` | Komentarze |
| `.dcti` | Słowniki |
| `.lexi` | Leksykony |
| `.refi` | Książki źródłowe oraz mapy i osie czasu |
| `.devi` | Rozważania |

Ekran Biblioteka daje mapom i osiom czasu własną kartę, a także traktatom Talmudu.

Nie czyta formatów e-Sword dla Windows (`.bblx`, `.cmtx` itd.), EPUB ani modułów SWORD. Gdy moduł jest dostępny w obu formatach, pobierz wersję dla Maca, także w systemie Windows: e-Sword dla Windows szyfruje tekst swoich modułów, więc aplikacja nie może go odczytać.

## Dodawanie modułów

<!-- mac -->
- **Z e-Sword**: pobierz je w oknie Download w e-Sword X. Trafiają do jego biblioteki, którą aplikacja czyta.
<!-- /mac -->
- **Z innych źródeł**: skopiuj plik do swojego folderu modułów (nie do podfolderu). **Pokaż w <!-- mac -->Finderze<!-- /mac --><!-- github --> (Mac) lub <!-- /github --><!-- windows -->Eksploratorze plików<!-- /windows --><!-- github --> (Windows)<!-- /github -->** na ekranie Biblioteka go otwiera.

Potem naciśnij **Skanuj ponownie**.

Na telefonie lub tablecie otwórz ☰ › Biblioteka:

- **Do pobrania** wymienia więcej modułów: stuknij przycisk pobierania obok jednego z nich.
- **Dodaj z Plików** dodaje plik modułu, który masz na urządzeniu.
- Kosz obok pobranego lub dodanego modułu go usuwa.

## Budowanie modułów

Niektóre teksty nie są do pobrania z e-Sword. Skrypty w kodzie źródłowym aplikacji (nie w samej aplikacji) budują je z bezpłatnych źródeł. Potrzebują Pythona 3, na Macu lub w systemie Windows. Umieść zbudowany moduł w swoim folderze modułów, a pojawi się po **Skanuj ponownie**. Ich wersety są numerowane jak w KJV, więc w widoku Porównaj stoją równo obok niej.

| Tekst | Źródło |
|---|---|
| Targum (angielski), Talmud Babiloński. Aramejski Targum i Pseudo-Jonatan są wbudowane; buduj je tylko wtedy, gdy wolisz scalony tekst Sefarii | Sefaria |
| Grecki Nowy Testament Bezy (1598) i Beza 1598+ słowo po słowie | textus-receptus.com, STEPBible |
| Latin+, Wulgata Hieronima słowo po słowie, z numerami Strong's (wymaga Latin Vulgate z e-Sword) | Stanza, Whitaker's WORDS, STEPBible |
| Targum+ i Ps-Jon+, słowo po słowie. Oba są wbudowane; buduj je tylko wtedy, gdy wolisz je ze scalonego tekstu Sefarii | Sefaria, Jastrow |
| Peshitta SEDRA: Peszitta słowo po słowie, z syryjskimi glosami i gramatyką z SEDRA | ETCBC, SEDRA |
| Nowy Testament z Reims (1582), odczytany ze skanu książki | Internet Archive |
| Textus Receptus Stephanusa (1550), TR 1550+ słowo po słowie i Modern King James Version Greena w tekście z 1993 roku, jako MKJV 1993 (MKJV z e-Sword to jego rewizja z 1998 roku); każdy ma własne różnice względem KJV | CrossWire, STEPBible |

Wszystkie są w domenie publicznej lub na otwartej licencji, z wyjątkiem niektórych przekładów Sefarii, glos SEDRA, słownika Jastrowa i Textus Receptus, które są tylko do użytku niekomercyjnego, oraz Modern King James Version, chronionej prawem autorskim. Osobiste studium jest dozwolone.

## Bezpłatne moduły, które warto mieć

Te są w domenie publicznej. Oznaczone e-Sword pochodzą z okna Download w e-Sword X; pozostałe są na [Bible Support](https://www.biblesupport.com) (bezpłatne logowanie).

**Biblie**

- Greek NT INT+ (e-Sword): najlepsze pojedyncze narzędzie do greckiego tekstu stojącego za KJV i współczesnymi przekładami.
- Greek NT TR+ i WH+ (e-Sword): dwa kolejne teksty greckie z numerami Strong's i gramatyką.
- Greek OT+ i Hebrew OT+ (e-Sword): Stary Testament po grecku i hebrajsku, z numerami Strong's.

**Komentarze**

- Vincent's Word Studies (e-Sword): uwagi o greckich słowach, werset po wersecie. Robertson's Word Pictures (e-Sword) jest podobny, ale nie cały w domenie publicznej: jego dwa ostatnie tomy są chronione prawem autorskim w USA do 2028 i 2029 roku.
- The Cambridge Bible, Companion Bible Bullingera i Expositions MacLarena (e-Sword); Lange i Meyer (Bible Support).

**Książki i rozważania**

- Ojcowie przednicejscy (Ante-Nicene Fathers), Institutes Kalwina i History of the Christian Church Schaffa (e-Sword).
- Faith's Checkbook Spurgeona i jego kazania (Bible Support).

- Każdy moduł pobierz sam: modułów e-Sword nie wolno przekazywać dalej, więc nie kopiuj cudzych.
- Dzieła chronione prawem autorskim, np. współczesne przekłady i komentarze, sprzedaje w licencjonowanych modułach wysokiej jakości [eStudySource](https://estudysource.com/).
- Książkę, która istnieje tylko jako EPUB lub zwykły tekst, trzeba najpierw przekonwertować do `.refi`.

## Podziękowania dla e-Sword

Rick Meyers rozdaje e-Sword za darmo od 2000 roku, a program ten oddał Słowo Boże, wraz z komentarzami, słownikami i leksykonami gromadzonymi przez całe życie, w ręce milionów ludzi. Ta aplikacja czyta formaty e-Sword X i, jeśli masz e-Sword X, jego bibliotekę. Zawdzięcza to jego pracy. Dziękujemy, Rick.

- e-Sword jest darmowy, ale nie nam go rozpowszechniać. Jego licencja nie pozwala przekazywać modułów dalej, więc aplikacja nigdy ich nie kopiuje i nic z e-Sword nie jest w nią wbudowane.
- Aby wesprzeć jego pracę, zobacz [e-sword.net](https://www.e-sword.net/support.html).
