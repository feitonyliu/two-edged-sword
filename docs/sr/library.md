<!-- source: library.md 2644b0a6e226 -->

# Библиотека

<!-- mac -->
На Mac-у апликација чита Библије и књиге са три места и никада их не мења:

| Фасцикла | Шта |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | Ваша фасцикла модула: оно што у њу копирате и модули које направите |
| Унутар апликације | Уграђени модули (испод) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | Библиотека e-Sword X-а, ако имате e-Sword X |

- Када више места има исти модул, користи се прво на овом списку, осим ако под **Такође у e-Sword X** не изаберете примерак из e-Sword X-а.
- e-Sword X није потребан. Без њега се та фасцикла прескаче.
- Да изоставите библиотеку e-Sword X-а, искључите **Читајте e-Sword X** на екрану Библиотека.
<!-- /mac -->

<!-- windows -->
На Windows-у апликација чита Библије и књиге са два места и никада их не мења:

| Фасцикла | Шта |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | Ваша фасцикла модула: оно што у њу копирате и модули које направите |
| Унутар апликације | Уграђени модули (испод) |

Када оба места имају исти модул, користи се примерак из ваше фасцикле модула.
<!-- /windows -->

<!-- github -->
**Садржај:** [Екран Библиотека](#the-library-screen) · [Уграђени модули](#built-in-modules) · [Формати](#formats) · [Додавање модула](#adding-modules) · [Прављење модула](#building-modules) · [Бесплатни модули које вреди имати](#free-modules-worth-having) · [Хвала e-Sword-у](#thanks-to-e-sword)
<!-- /github -->

## Екран Библиотека

- Наводи сваки модул, са величином и могућностима. ⓘ поред модула приказује његов опис, услове (јавно власништво, отворена лиценца, некомерцијална или лична употреба) и из које фасцикле потиче. Модули које апликација прави имају и кратку историју тог рада.
- **У бирачу** бира које се Библије појављују у менију Библија. Мени их групише по језику: прво енглески, затим остали језици, затим изворни језици.
- Подесите подразумевану Библију и редослед [коментара](app:library#commentaries) и [речника](app:library#dictionaries).
- **Поново скенирајте** проналази модуле додате откако је апликација покренута.
- **Прикажите у <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) или <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** отвара вашу фасциклу модула.
<!-- mac -->
- **Читајте e-Sword X** укључује или искључује библиотеку e-Sword X-а.
- [Такође у e-Sword X](app:library#copies) наводи модуле које имају и апликација и e-Sword X, и који се примерак чита за сваки. Подразумеван је примерак саме апликације. ⓘ поред сваког избора га објашњава.
<!-- /mac -->

## Уграђени модули

Апликација долази са овим модулима, па ради и када ништа друго није инсталирано. Сви су у јавном власништву, осим ако табела не каже другачије. ⓘ сваког модула приказује заслуге.

| Модул | Извор |
|---|---|
| King James Version (KJV), са Христовим речима у црвеном | eBible.org и CrossWire |
| King James Version са Strong-овим бројевима (KJV+) | eBible.org и CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | Избројано из KJV+ |
| Treasury of Scripture Knowledge (TSK), паралелна места | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, из Christian Classics Ethereal Library |
| Easton's Bible Dictionary | CrossWire, из Christian Classics Ethereal Library |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), са Христовим речима у црвеном | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Brenton's English Septuagint (1844), са апокрифима | eBible.org |
| Brenton's Greek Septuagint (1844), са апокрифима | eBible.org |
| Tyndale's Bible (1526–1534) | CrossWire, из Wikisource |
| Geneva Bible (1599) | CrossWire |
| Douay-Rheims Bible (Челонерова ревизија) | CrossWire |
| Latin Vulgate (Клементинска, 1592) | Clementine Vulgate Project |
| Syriac Peshitta New Testament (1905) | CrossWire |
| Мердоков и Етериџов енглески превод Пешите Новог завета | CrossWire |
| Ginsburg's Hebrew Bible (1894) и Ginsburg+ реч по реч | Пројекат Ginsburg Hebrew Bible (Apache-2.0 и GPL-3.0); енглески у Ginsburg+ из WLC+ |
| Miqra according to the Masorah (MAM): јеврејски Стари завет Алепског кодекса, и MAM+ реч по реч | Јеврејски Викизворник (CC BY-SA); енглески у MAM+ из WLC+ |
| Таргум (арамејски): Онкелос на Тору, Јонатан на Пророке, таргуми Списа | Sefaria: Онкелос из Torat Emet, Mikraot Gedolot, Летописи из Wikisource |
| Targum Pseudo-Jonathan (арамејски) | Sefaria, из Torat Emet |
| Targum Pseudo-Jonathan (енглески): Етериџов превод (1862) | Sefaria; један стих из њеног Community Translation (CC0) |
| Targum+ и Ps-Jon+: арамејски Таргум и Targum Pseudo-Jonathan реч по реч, са Strong-овим бројевима и енглеским. **Само за некомерцијалну употребу** (CC BY-NC) | Енглески и бројеви из WLC+ (STEPBible, CC BY) где се реч поклапа са јеврејском, иначе из Јастровљевог речника (Sefaria-ина дигитализација, CC BY-NC) |
| LXX-Brenton+: грчка Септуагинта реч по реч, са апокрифима, Strong-овим бројевима и енглеским | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: Клементинска Вулгата реч по реч, са Strong-овим бројевима и енглеским. **Само за некомерцијалну употребу** (CC BY-NC-SA) | Stanza-ин означивач, обучен на PROIEL treebank-у (CC BY-NC-SA); Whitaker's WORDS; бројеви из WLC+, Byz+ и LXX-Brenton+ |
| Peshitta+: сиријска Пешита реч по реч, њен енглески и Strong-ови бројеви из грчког | Byz+ и STEPBible (CC BY), Мердоков и Етериџов превод |
| Greek NT: Byzantine Majority Text (Byz, 2018) | Робинсон и Пирпонт |
| Byz+: византијски грчки Нови завет реч по реч | Робинсон и Пирпонт; енглески из STEPBible (CC BY) |
| Westminster Leningrad Codex (WLC), јеврејски Стари завет, и WLC+ реч по реч | Open Scriptures; енглески у WLC+ из STEPBible (CC BY) |
| Webster's Bible са Strong-овим бројевима (Webster+) | eBible.org; бројеви пренети из KJV+ |
| Berean Standard Bible (BSB), са Христовим речима у црвеном | berean.bible |
| Berean Standard Bible са Strong-овим бројевима (BSB+) | berean.bible, из њених табела превода |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, из Christian Classics Ethereal Library |
| Adam Clarke's Commentary on the Bible | CrossWire, из Wikisource |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, из Wikisource |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, из Wikisource |
| Spurgeon's Treasury of David (Псалми) | CrossWire, из Spurgeon Archive |
| OpenBible.info Cross-References, везе које су читаоци оценили као корисне | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, из Christian Classics Ethereal Library |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, из Christian Classics Ethereal Library |
| Bible Places: где се свако место налази и стихови који га помињу | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, издање Akai Tsurugi (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), нескраћен | Издање Елирана Вонга |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, из Christian Classics Ethereal Library |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: петнаест карата, од патријараха, Изласка и племена, преко Давидовог царства, подељених царстава и асирског, вавилонског и персијског царства, до Исусове земље и службе, Павлових путовања, седам цркава и Римског царства, са плановима Јерусалима у Старом завету и у Исусово време | Нацртано за апликацију, према OpenBible.info (CC BY), рељефу NASA и USGS и Natural Earth |
| The Works of Flavius Josephus (Вистонов превод): његов Живот, Старине, Јудејски рат, Против Апиона | Christian Classics Ethereal Library |
| Едершајмов The Life and Times of Jesus the Messiah | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (Форбушово издање, 1926) | Project Gutenberg |
| Банијанов The Pilgrim's Progress, оба дела | Christian Classics Ethereal Library |
| The Practice of the Presence of God брата Лоренса | Christian Classics Ethereal Library |
| Кларенса Ларкина Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) и Rightly Dividing the Word (1921), са графиконима као сликама | Скенови штампаних књига из Internet Archive |
| E. M. Bounds о молитви: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity и The Weapon of Prayer | Christian Classics Ethereal Library |
| Шелдонов In His Steps (1896) | Christian Classics Ethereal Library |
| Strong's Systematic Theology (1907), сва три тома | Project Gutenberg |

<!-- mac -->
Ако и e-Sword X има неки од ових модула, можете уместо тога читати његов примерак: изаберите **e-Sword X** поред њега под [Такође у e-Sword X](app:library#copies) на екрану Библиотека. Тај списак се приказује само док је **Читајте e-Sword X** укључено.
<!-- /mac -->

## Формати

Апликација чита Mac формате e-Sword X-а:

| Екстензија | Шта |
|---|---|
| `.bbli` | Библије |
| `.cmti` | Коментари |
| `.dcti` | Речници |
| `.lexi` | Лексикони |
| `.refi` | Приручне књиге, као и карте и хронологије |
| `.devi` | Духовна размишљања |

Екран Библиотека даје картама и хронологијама сопствену картицу, као и трактатима Талмуда.

Не чита формате e-Sword-а за Windows (`.bblx`, `.cmtx` и тако даље), EPUB ни SWORD модуле. Када модул постоји у оба формата, узмите Mac верзију, и на Windows-у: e-Sword за Windows шифрује текст својих модула, па га апликација не може прочитати.

## Додавање модула

<!-- mac -->
- **Из e-Sword-а**: преузмите их у прозору Download у e-Sword X-у. Одлазе у његову библиотеку, коју апликација чита.
<!-- /mac -->
- **Из других извора**: копирајте датотеку у своју фасциклу модула (не у потфасциклу). **Прикажите у <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) или <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** на екрану Библиотека је отвара.

Затим притисните **Поново скенирајте**.

На телефону или таблету отворите ☰ › Библиотека:

- **За преузимање** наводи још модула: додирните дугме за преузимање поред једног.
- **Додајте из Датотека** додаје датотеку модула коју имате на уређају.
- Канта поред модула који сте преузели или додали уклања га.

## Прављење модула

Неки текстови нису међу преузимањима за e-Sword. Скрипте у изворном коду апликације (не у самој апликацији) праве их из бесплатних извора. Потребан им је Python 3, на Mac-у или на Windows-у. Ставите направљени модул у своју фасциклу модула и појавиће се после **Поново скенирајте**. Њихови стихови су нумерисани као у KJV-у, па се у Упореди поравнавају поред њега.

| Текст | Извор |
|---|---|
| Таргум (енглески), Вавилонски Талмуд. Арамејски Таргум и Pseudo-Jonathan су уграђени; правите их само ако уместо тога желите Sefaria-ин спојени текст | Sefaria |
| Безин грчки Нови завет (1598) и Beza 1598+ реч по реч | textus-receptus.com, STEPBible |
| Latin+, Јеронимова Вулгата реч по реч, са Strong-овим бројевима (потребна је Latin Vulgate из e-Sword-а) | Stanza, Whitaker's WORDS, STEPBible |
| Targum+ и Ps-Jon+, реч по реч. Оба су уграђена; правите их само ако их уместо тога желите из Sefaria-иног спојеног текста | Sefaria, Јастров |
| Peshitta SEDRA: Пешита реч по реч, са SEDRA-иним сиријским глосама и граматиком | ETCBC, SEDRA |
| Ремски Нови завет (1582), прочитан из скениране књиге | Internet Archive |
| Стефанусов Textus Receptus (1550), TR 1550+ реч по реч, и Гринова Modern King James Version у тексту из 1993, као MKJV 1993 (MKJV у e-Sword-у је његова ревизија из 1998); сваки има сопствене разлике у односу на KJV | CrossWire, STEPBible |

Сви су у јавном власништву или под отвореним лиценцама, осим неких Sefaria-иних превода, SEDRA-иних глоса, Јастровљевог речника и Textus Receptus-а, који су само за некомерцијалну употребу, и Modern King James Version, која је заштићена ауторским правом. Лично проучавање је у реду.

## Бесплатни модули које вреди имати

Ови су у јавном власништву. Они означени са e-Sword долазе из прозора Download у e-Sword X-у; остали су на [Bible Support](https://www.biblesupport.com) (бесплатна пријава).

**Библије**

- Greek NT INT+ (e-Sword): најбољи појединачни алат за грчки текст иза KJV-а и савремених превода.
- Greek NT TR+ и WH+ (e-Sword): још два грчка текста са Strong-овим бројевима и граматиком.
- Greek OT+ и Hebrew OT+ (e-Sword): Стари завет на грчком и јеврејском, са Strong-овим бројевима.

**Коментари**

- Vincent's Word Studies (e-Sword): белешке о грчким речима, стих по стих. Robertson's Word Pictures (e-Sword) је сличан, али није цео у јавном власништву: његова последња два тома су у САД заштићена ауторским правом до 2028. и 2029.
- The Cambridge Bible, Bullinger's Companion Bible и MacLaren's Expositions (e-Sword); Lange и Meyer (Bible Support).

**Књиге и духовна размишљања**

- The Ante-Nicene Fathers, Calvin's Institutes и Schaff's History of the Christian Church (e-Sword).
- Spurgeon's Faith's Checkbook и његове проповеди (Bible Support).

- Сваки модул преузмите сами: модули e-Sword-а не смеју се прослеђивати, па немојте копирати туђе.
- За дела заштићена ауторским правом, као што су савремени преводи и коментари, [eStudySource](https://estudysource.com/) продаје лиценциране, квалитетне модуле.
- Књига која постоји само као EPUB или обичан текст мора прво да се претвори у `.refi`.

## Хвала e-Sword-у

Рик Мејерс (Rick Meyers) бесплатно поклања e-Sword од 2000. године, и он је Божју реч, заједно са богатством коментара, речника и лексикона сакупљаним током читавог живота, ставио у руке милиона људи. Ова апликација чита формате e-Sword X-а и, ако имате e-Sword X, његову библиотеку. То дугује његовом раду. Хвала вам, Рик.

- e-Sword је бесплатан, али није наш да га делимо. Његова лиценца не дозвољава прослеђивање модула, па их апликација никада не копира, и ништа из e-Sword-а није у њу уграђено.
- Да подржите његов рад, погледајте [e-sword.net](https://www.e-sword.net/support.html).
