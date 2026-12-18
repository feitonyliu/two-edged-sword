<!-- source: library.md 2644b0a6e226 -->

# Бібліятэка

<!-- mac -->
На Mac праграма чытае Бібліі і кнігі з трох месцаў і ніколі іх не змяняе:

| Папка | Што |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | Ваша папка модуляў: тое, што вы капіруеце туды, і модулі, якія вы ствараеце |
| Унутры праграмы | Убудаваныя модулі (гл. ніжэй) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | Бібліятэка e-Sword X, калі ў вас ёсць e-Sword X |

- Калі модуль ёсць у некалькіх месцах, выкарыстоўваецца першы ў гэтым спісе, калі толькі вы не выберыце копію e-Sword X у раздзеле **Таксама ў e-Sword X**.
- e-Sword X не абавязковы. Без яго гэтая папка прапускаецца.
- Каб не ўключаць бібліятэку e-Sword X, выключыце **Чытаць у e-Sword X** на экране «Бібліятэка».
<!-- /mac -->

<!-- windows -->
У Windows праграма чытае Бібліі і кнігі з двух месцаў і ніколі іх не змяняе:

| Папка | Што |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | Ваша папка модуляў: тое, што вы капіруеце туды, і модулі, якія вы ствараеце |
| Унутры праграмы | Убудаваныя модулі (гл. ніжэй) |

Калі модуль ёсць у абодвух месцах, выкарыстоўваецца копія з вашай папкі модуляў.
<!-- /windows -->

<!-- github -->
**Змест:** [Экран «Бібліятэка»](#the-library-screen) · [Убудаваныя модулі](#built-in-modules) · [Фарматы](#formats) · [Даданне модуляў](#adding-modules) · [Стварэнне модуляў](#building-modules) · [Бясплатныя модулі, якія варта мець](#free-modules-worth-having) · [Падзяка e-Sword](#thanks-to-e-sword)
<!-- /github -->

## Экран «Бібліятэка»

- Ён пералічвае ўсе модулі з іх памерам і магчымасцямі. ⓘ побач з модулем паказвае яго апісанне, умовы (грамадскі набытак, адкрытая ліцэнзія, некамерцыйнае або асабістае выкарыстанне) і папку, з якой ён узяты. Модулі, якія стварае праграма, маюць таксама кароткую гісторыю працы над імі.
- **У выбары** вызначае, якія Бібліі з'яўляюцца ў меню Бібліі. Меню групуе іх па мовах: спачатку англійская, потым іншыя мовы, потым мовы арыгінала.
- Задайце асноўную Біблію і парадак [каментароў](app:library#commentaries) і [слоўнікаў](app:library#dictionaries).
- **Перасканаваць** знаходзіць модулі, дададзеныя пасля запуску праграмы.
- **Паказаць у <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) або <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** адкрывае вашу папку модуляў.
<!-- mac -->
- **Чытаць у e-Sword X** уключае або выключае бібліятэку e-Sword X.
- [Таксама ў e-Sword X](app:library#copies) пералічвае модулі, якія ёсць і ў праграме, і ў e-Sword X, і якая копія чытаецца для кожнага. Прадвызначана — уласная копія праграмы. ⓘ побач з кожным выбарам тлумачыць яго.
<!-- /mac -->

## Убудаваныя модулі

Праграма пастаўляецца з гэтымі модулямі, таму працуе без дадатковых усталяванняў. Усе яны — грамадскі набытак, калі ў табліцы не сказана іншае. ⓘ кожнага модуля паказвае яго аўтараў і крыніцы.

| Модуль | Крыніца |
|---|---|
| King James Version (KJV), са словамі Хрыста чырвоным | eBible.org і CrossWire |
| King James Version з нумарамі Strong's (KJV+) | eBible.org і CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | Падлічана па KJV+ |
| Treasury of Scripture Knowledge (TSK), паралельныя спасылкі | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, з Christian Classics Ethereal Library |
| Easton's Bible Dictionary | CrossWire, з Christian Classics Ethereal Library |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), са словамі Хрыста чырвоным | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Англійская Септуагінта Брэнтана (1844), з апокрыфамі | eBible.org |
| Грэчаская Септуагінта Брэнтана (1844), з апокрыфамі | eBible.org |
| Біблія Тындэйла (1526–1534) | CrossWire, з Wikisource |
| Женеўская Біблія (1599) | CrossWire |
| Douay-Rheims Bible (рэдакцыя Чалонера) | CrossWire |
| Лацінская Вульгата (Клементына, 1592) | Clementine Vulgate Project |
| Сірыйскі Новы Запавет Пешыта (1905) | CrossWire |
| Англійскія пераклады Новага Запавету Пешыта, зробленыя Мэрдакам і Этэрыджам | CrossWire |
| Габрэйская Біблія Гінзбурга (1894) і паслоўная Ginsburg+ | Праект Ginsburg Hebrew Bible (Apache-2.0 і GPL-3.0); англійскі тэкст Ginsburg+ з WLC+ |
| Miqra according to the Masorah (MAM): габрэйскі Стары Запавет паводле Алепскага кодэкса і паслоўная MAM+ | Габрэйская Вікікрыніца (CC BY-SA); англійскі тэкст MAM+ з WLC+ |
| Таргум (арамейскі): Онкелас на Тору, Ёнатан на Прарокаў, таргумы Пісанняў | Sefaria: Онкелас з Torat Emet, Mikraot Gedolot, Летапісы з Вікікрыніцы |
| Таргум Псеўда-Ёнатана (арамейскі) | Sefaria, з Torat Emet |
| Таргум Псеўда-Ёнатана (англійскі): пераклад Этэрыджа (1862) | Sefaria; адзін верш з яе Community Translation (CC0) |
| Targum+ і Ps-Jon+: арамейскі Таргум і Таргум Псеўда-Ёнатана паслоўна, з нумарамі Strong's і англійскім перакладам. **Толькі для некамерцыйнага выкарыстання** (CC BY-NC) | Англійскі тэкст і нумары з WLC+ (STEPBible, CC BY), калі слова супадае з габрэйскім, інакш са слоўніка Ястрава (алічбоўка Sefaria, CC BY-NC) |
| LXX-Brenton+: грэчаская Септуагінта паслоўна, з апокрыфамі, нумарамі Strong's і англійскім перакладам | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: Клементынская Вульгата паслоўна, з нумарамі Strong's і англійскім перакладам. **Толькі для некамерцыйнага выкарыстання** (CC BY-NC-SA) | Разметчык Stanza, навучаны на трыбанку PROIEL (CC BY-NC-SA); Whitaker's WORDS; нумары з WLC+, Byz+ і LXX-Brenton+ |
| Peshitta+: сірыйская Пешыта паслоўна, англійскі пераклад і нумары Strong's з грэчаскага | Byz+ і STEPBible (CC BY), пераклады Мэрдака і Этэрыджа |
| Greek NT: Візантыйскі тэкст большасці (Byz, 2018) | Robinson і Pierpont |
| Byz+: візантыйскі грэчаскі Новы Запавет паслоўна | Robinson і Pierpont; англійскі тэкст з STEPBible (CC BY) |
| Westminster Leningrad Codex (WLC), габрэйскі Стары Запавет, і паслоўная WLC+ | Open Scriptures; англійскі тэкст WLC+ з STEPBible (CC BY) |
| Webster's Bible з нумарамі Strong's (Webster+) | eBible.org; нумары перанесены з KJV+ |
| Berean Standard Bible (BSB), са словамі Хрыста чырвоным | berean.bible |
| Berean Standard Bible з нумарамі Strong's (BSB+) | berean.bible, з яе табліц перакладу |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, з Christian Classics Ethereal Library |
| Adam Clarke's Commentary on the Bible | CrossWire, з Wikisource |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, з Wikisource |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, з Wikisource |
| Spurgeon's Treasury of David (Псалмы) | CrossWire, з Spurgeon Archive |
| OpenBible.info Cross-References, спасылкі, якія чытачы прызналі карыснымі | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, з Christian Classics Ethereal Library |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, з Christian Classics Ethereal Library |
| Bible Places: дзе знаходзіцца кожнае месца і вершы, якія яго згадваюць | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, выданне Akai Tsurugi (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), поўны | Выданне Eliran Wong |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, з Christian Classics Ethereal Library |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: пятнаццаць карт — ад патрыярхаў, Выхаду і калёнаў праз царства Давіда, падзеленыя царствы і Асірыйскую, Вавілонскую і Персідскую імперыі да зямлі і служэння Ісуса, падарожжаў Паўла, сямі цэркваў і Рымскай імперыі, з планамі Ерусаліма ў часы Старога Запавету і ў дні Ісуса | Намалявана для праграмы паводле OpenBible.info (CC BY), рэльефу NASA і USGS і Natural Earth |
| The Works of Flavius Josephus (пераклад Уістана): яго Жыццё, Старажытнасці, Іудзейская вайна, Супраць Апіёна | Christian Classics Ethereal Library |
| Edersheim's The Life and Times of Jesus the Messiah | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (выданне Forbush, 1926) | Project Gutenberg |
| Bunyan's The Pilgrim's Progress, абедзве часткі | Christian Classics Ethereal Library |
| Brother Lawrence's The Practice of the Presence of God | Christian Classics Ethereal Library |
| Clarence Larkin's Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) і Rightly Dividing the Word (1921), са схемамі ў выглядзе малюнкаў | Сканы друкаваных кніг з Internet Archive |
| E. M. Bounds on Prayer: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity і The Weapon of Prayer | Christian Classics Ethereal Library |
| Sheldon's In His Steps (1896) | Christian Classics Ethereal Library |
| Strong's Systematic Theology (1907), усе тры тамы | Project Gutenberg |

<!-- mac -->
Калі ў e-Sword X таксама ёсць адзін з гэтых модуляў, можна чытаць яго копію: выберыце **e-Sword X** побач з ім у раздзеле [Таксама ў e-Sword X](app:library#copies) на экране «Бібліятэка». Гэты спіс паказваецца, толькі калі ўключана **Чытаць у e-Sword X**.
<!-- /mac -->

## Фарматы

Праграма чытае фарматы e-Sword X для Mac:

| Пашырэнне | Што |
|---|---|
| `.bbli` | Бібліі |
| `.cmti` | Каментары |
| `.dcti` | Слоўнікі |
| `.lexi` | Лексіконы |
| `.refi` | Даведнікі, а таксама карты і храналогіі |
| `.devi` | Кнігі разважанняў |

Экран «Бібліятэка» дае картам і храналогіям асобную картку, як і трактатам Талмуда.

Праграма не чытае фарматы e-Sword для Windows (`.bblx`, `.cmtx` і г. д.), EPUB або модулі SWORD. Калі модуль ёсць у абодвух фарматах, бярыце версію для Mac, нават у Windows: e-Sword для Windows шыфруе тэкст сваіх модуляў, таму праграма не можа яго прачытаць.

## Даданне модуляў

<!-- mac -->
- **З e-Sword**: спампуйце іх у акне Download у e-Sword X. Яны трапляюць у яго бібліятэку, якую чытае праграма.
<!-- /mac -->
- **З іншых месцаў**: скапіруйце файл у вашу папку модуляў (не ў падпапку). **Паказаць у <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) або <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** на экране «Бібліятэка» адкрывае яе.

Потым націсніце **Перасканаваць**.

На тэлефоне або планшэце адкрыйце ☰ › Бібліятэка:

- **Для спампоўкі** пералічвае іншыя модулі: націсніце кнопку спампоўкі побач з патрэбным.
- **Дадаць з Files** дадае файл модуля, які ёсць на прыладзе.
- Кошык побач са спампаваным або дададзеным модулем выдаляе яго.

## Стварэнне модуляў

Некаторых тэкстаў няма сярод спамповак e-Sword. Скрыпты ў зыходным кодзе праграмы (не ў самой праграме) ствараюць іх з бясплатных крыніц. Ім патрэбны Python 3 на Mac або ў Windows. Пакладзіце створаны модуль у вашу папку модуляў, і ён з'явіцца пасля **Перасканаваць**. Іх вершы пранумараваны як у KJV, таму ў Параўнанні яны стаяць побач з ёй.

| Тэкст | Крыніца |
|---|---|
| Таргум (англійскі), Вавілонскі Талмуд. Арамейскі Таргум і Псеўда-Ёнатан убудаваны; стварайце іх, толькі калі хочаце замест іх аб'яднаны тэкст Sefaria | Sefaria |
| Грэчаскі Новы Запавет Бэзы (1598) і паслоўны Beza 1598+ | textus-receptus.com, STEPBible |
| Latin+, Вульгата Іераніма паслоўна, з нумарамі Strong's (патрабуе Latin Vulgate з e-Sword) | Stanza, Whitaker's WORDS, STEPBible |
| Targum+ і Ps-Jon+, паслоўна. Абодва ўбудаваны; стварайце іх, толькі калі хочаце атрымаць іх з аб'яднанага тэксту Sefaria | Sefaria, Ястраў |
| Peshitta SEDRA: Пешыта паслоўна, з сірыйскімі глосамі і граматыкай SEDRA | ETCBC, SEDRA |
| Рэймскі Новы Запавет (1582), прачытаны са сканаванай кнігі | Internet Archive |
| Textus Receptus Стэфануса (1550), паслоўны TR 1550+ і Modern King James Version Грына ў тэксце 1993 года як MKJV 1993 (MKJV у e-Sword — яго рэдакцыя 1998 года); кожны мае свае адрозненні ад KJV | CrossWire, STEPBible |

Усе яны — грамадскі набытак або пад адкрытымі ліцэнзіямі, акрамя некаторых перакладаў Sefaria, глосаў SEDRA, слоўніка Ястрава і Textus Receptus, якія толькі для некамерцыйнага выкарыстання, і Modern King James Version, якая ахоўваецца аўтарскім правам. Для асабістага вывучэння ўсё гэта можна выкарыстоўваць.

## Бясплатныя модулі, якія варта мець

Гэтыя модулі — грамадскі набытак. Пазначаныя e-Sword бяруцца з акна Download у e-Sword X; астатнія ёсць на [Bible Support](https://www.biblesupport.com) (бясплатная рэгістрацыя).

**Бібліі**

- Greek NT INT+ (e-Sword): найлепшы асобны інструмент для грэчаскага тэксту за KJV і сучаснымі перакладамі.
- Greek NT TR+ і WH+ (e-Sword): яшчэ два грэчаскія тэксты з нумарамі Strong's і граматыкай.
- Greek OT+ і Hebrew OT+ (e-Sword): Стары Запавет па-грэчаску і па-габрэйску, з нумарамі Strong's.

**Каментары**

- Vincent's Word Studies (e-Sword): заўвагі да грэчаскіх слоў, верш за вершам. Robertson's Word Pictures (e-Sword) падобны, але не ўвесь з'яўляецца грамадскім набыткам: два апошнія тамы ахоўваюцца аўтарскім правам у ЗША да 2028 і 2029 гадоў.
- The Cambridge Bible, Companion Bible Булінджэра і Expositions Макларэна (e-Sword); Lange і Meyer (Bible Support).

**Кнігі і разважанні**

- The Ante-Nicene Fathers, Institutes Кальвіна і History of the Christian Church Шафа (e-Sword).
- Faith's Checkbook Сперджэна і яго пропаведзі (Bible Support).

- Спампоўвайце кожны модуль самі: модулі e-Sword нельга перадаваць іншым, таму не капіруйце чужыя.
- Для твораў, абароненых аўтарскім правам, такіх як сучасныя пераклады і каментары, [eStudySource](https://estudysource.com/) прадае ліцэнзійныя якасныя модулі.
- Кнігу, якая існуе толькі ў EPUB або як просты тэкст, трэба спачатку пераўтварыць у `.refi`.

## Падзяка e-Sword

Рык Маерс бясплатна раздае e-Sword з 2000 года, і e-Sword аддаў у рукі мільёнаў людзей Божае Слова разам з каментарамі, слоўнікамі і лексіконамі, назапашанымі за цэлае жыццё. Гэтая праграма чытае фарматы e-Sword X і, калі ў вас ёсць e-Sword X, яго бібліятэку. Гэтым яна абавязана яго працы. Дзякуй, Рык.

- e-Sword бясплатны, але дзяліцца ім — не наша права. Яго ліцэнзія не дазваляе перадаваць яго модулі іншым, таму праграма ніколі іх не капіруе і нічога з e-Sword у яе не ўбудавана.
- Каб падтрымаць яго працу, наведайце [e-sword.net](https://www.e-sword.net/support.html).
