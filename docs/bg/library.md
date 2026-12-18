<!-- source: library.md 2644b0a6e226 -->

# Библиотека

<!-- mac -->
На Mac приложението чете Библии и книги от три места и никога не ги променя:

| Папка | Какво |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | Вашата папка с модули: това, което копирате в нея, и модулите, които създавате |
| В самото приложение | Вградените модули (по-долу) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | Библиотеката на e-Sword X, ако имате e-Sword X |

- Когато модул го има на повече от едно място, се използва първото в този списък, освен ако не изберете копието на e-Sword X под **И в e-Sword X**.
- e-Sword X не е необходим. Без него тази папка се пропуска.
- За да изключите библиотеката на e-Sword X, изключете **Чети през e-Sword X** на екрана Библиотека.
<!-- /mac -->

<!-- windows -->
В Windows приложението чете Библии и книги от две места и никога не ги променя:

| Папка | Какво |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | Вашата папка с модули: това, което копирате в нея, и модулите, които създавате |
| В самото приложение | Вградените модули (по-долу) |

Когато модул го има и на двете места, се използва копието от папката ви с модули.
<!-- /windows -->

<!-- github -->
**Съдържание:** [Екранът Библиотека](#the-library-screen) · [Вградени модули](#built-in-modules) · [Формати](#formats) · [Добавяне на модули](#adding-modules) · [Създаване на модули](#building-modules) · [Безплатни модули, които си заслужават](#free-modules-worth-having) · [Благодарности към e-Sword](#thanks-to-e-sword)
<!-- /github -->

## Екранът Библиотека

- Той изброява всеки модул, с размера и възможностите му. ⓘ до модул показва описанието му, условията му (обществено достояние, отворен лиценз, нетърговска или лична употреба) и от коя папка идва. Модулите, които приложението създава, имат и кратка история на работата.
- **В избора** избира кои Библии се появяват в менюто на Библията. Менюто ги групира по език: първо английски, после други езици, после оригиналните езици.
- Задайте Библията по подразбиране и реда на [коментарите](app:library#commentaries) и [речниците](app:library#dictionaries).
- **Сканирай отново** открива модулите, добавени след стартирането на приложението.
- **Покажи в <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) или <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** отваря папката ви с модули.
<!-- mac -->
- **Чети през e-Sword X** включва или изключва библиотеката на e-Sword X.
- [И в e-Sword X](app:library#copies) изброява модулите, които имат и приложението, и e-Sword X, и кое копие се чете за всеки. Собственото копие на приложението е по подразбиране. ⓘ до всеки избор го обяснява.
<!-- /mac -->

## Вградени модули

Приложението идва с тези модули, така че работи, без да инсталирате нищо друго. Всички са обществено достояние, освен ако таблицата не казва друго. ⓘ на всеки модул показва източниците му.

| Модул | Източник |
|---|---|
| King James Version (KJV), с думите на Христос в червено | eBible.org и CrossWire |
| King James Version с номерата на Strong (KJV+) | eBible.org и CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | Преброено от KJV+ |
| Treasury of Scripture Knowledge (TSK), препратките | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, от Christian Classics Ethereal Library |
| Easton's Bible Dictionary | CrossWire, от Christian Classics Ethereal Library |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), с думите на Христос в червено | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Английската Септуагинта на Брентън (1844), с Апокрифите | eBible.org |
| Гръцката Септуагинта на Брентън (1844), с Апокрифите | eBible.org |
| Библията на Тиндейл (1526–1534) | CrossWire, от Уикиизточник |
| Женевската Библия (1599) | CrossWire |
| Douay-Rheims Bible (редакцията на Чалонър) | CrossWire |
| Латинската Вулгата (Климентинска, 1592) | Clementine Vulgate Project |
| Сирийската Пешита, Нов Завет (1905) | CrossWire |
| Английските преводи на Пешита, Нов Завет, от Murdock и Etheridge | CrossWire |
| Еврейската Библия на Гинсбург (1894) и Ginsburg+ дума по дума | Ginsburg Hebrew Bible project (Apache-2.0 и GPL-3.0); английският на Ginsburg+ от WLC+ |
| Miqra according to the Masorah (MAM): еврейският Стар Завет на Алепския кодекс, и MAM+ дума по дума | Еврейският Уикиизточник (CC BY-SA); английският на MAM+ от WLC+ |
| Таргум (арамейски): Онкелос върху Тората, Йонатан върху Пророците, Таргумите на Писанията | Sefaria: Онкелос от Torat Emet, Mikraot Gedolot, Летописи от Уикиизточник |
| Таргум Псевдо-Йонатан (арамейски) | Sefaria, от Torat Emet |
| Таргум Псевдо-Йонатан (английски): преводът на Etheridge (1862) | Sefaria; един стих от неговия Community Translation (CC0) |
| Targum+ и Ps-Jon+: арамейският Таргум и Таргум Псевдо-Йонатан дума по дума, с номерата на Strong и английски. **Само за нетърговска употреба** (CC BY-NC) | Английският и номерата от WLC+ (STEPBible, CC BY), където думата съответства на еврейската, иначе от речника на Ястров (дигитализацията на Sefaria, CC BY-NC) |
| LXX-Brenton+: гръцката Септуагинта дума по дума, с Апокрифите, номерата на Strong и английски | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: Климентинската Вулгата дума по дума, с номерата на Strong и английски. **Само за нетърговска употреба** (CC BY-NC-SA) | Маркиращият инструмент на Stanza, обучен върху дървовидния корпус PROIEL (CC BY-NC-SA); Whitaker's WORDS; номерата от WLC+, Byz+ и LXX-Brenton+ |
| Peshitta+: сирийската Пешита дума по дума, английският ѝ и номерата на Strong от гръцкия текст | Byz+ и STEPBible (CC BY), преводите на Murdock и Etheridge |
| Гръцки Нов Завет: византийски текст на мнозинството (Byz, 2018) | Robinson и Pierpont |
| Byz+: византийският гръцки Нов Завет дума по дума | Robinson и Pierpont; английският от STEPBible (CC BY) |
| Ленинградският кодекс в изданието Westminster (WLC), еврейският Стар Завет, и WLC+ дума по дума | Open Scriptures; английският на WLC+ от STEPBible (CC BY) |
| Webster's Bible с номерата на Strong (Webster+) | eBible.org; номерата са пренесени от KJV+ |
| Berean Standard Bible (BSB), с думите на Христос в червено | berean.bible |
| Berean Standard Bible с номерата на Strong (BSB+) | berean.bible, от неговите таблици на превода |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, от Christian Classics Ethereal Library |
| Adam Clarke's Commentary on the Bible | CrossWire, от Уикиизточник |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, от Уикиизточник |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, от Уикиизточник |
| Spurgeon's Treasury of David (Псалмите) | CrossWire, от Spurgeon Archive |
| OpenBible.info Cross-References, връзките, които читателите са гласували за полезни | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, от Christian Classics Ethereal Library |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, от Christian Classics Ethereal Library |
| Bible Places: къде е всяко място и стиховете, които го назовават | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, изданието на Akai Tsurugi (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), пълен | Изданието на Eliran Wong |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, от Christian Classics Ethereal Library |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: петнайсет карти, от патриарсите, Изхода и племената през царството на Давид, разделените царства и Асирийската, Вавилонската и Персийската империя до земята и служението на Исус, пътуванията на Павел, седемте църкви и Римската империя, с планове на Йерусалим в Стария Завет и по времето на Исус | Нарисувани за приложението, от OpenBible.info (CC BY), релефни данни на NASA и USGS и Natural Earth |
| Съчиненията на Йосиф Флавий (преводът на Whiston): Животоописание, Юдейски древности, Юдейската война, Против Апион | Christian Classics Ethereal Library |
| The Life and Times of Jesus the Messiah на Edersheim | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (изданието на Forbush, 1926) | Project Gutenberg |
| „Пътешественикът“ (The Pilgrim's Progress) на Бънян, двете части | Christian Classics Ethereal Library |
| The Practice of the Presence of God на брат Лорънс | Christian Classics Ethereal Library |
| Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) и Rightly Dividing the Word (1921) на Clarence Larkin, с диаграмите им като картини | Сканираните печатни книги от Internet Archive |
| E. M. Bounds за молитвата: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity и The Weapon of Prayer | Christian Classics Ethereal Library |
| In His Steps (1896) на Sheldon | Christian Classics Ethereal Library |
| Systematic Theology (1907) на Strong, и трите тома | Project Gutenberg |

<!-- mac -->
Ако e-Sword X също има някой от тях, можете да четете неговото копие: изберете **e-Sword X** до него под [И в e-Sword X](app:library#copies) на екрана Библиотека. Този списък се показва само докато **Чети през e-Sword X** е включено.
<!-- /mac -->

## Формати

Приложението чете форматите на e-Sword X за Mac:

| Разширение | Какво |
|---|---|
| `.bbli` | Библии |
| `.cmti` | Коментари |
| `.dcti` | Речници |
| `.lexi` | Лексикони |
| `.refi` | Справочници, както и карти и хронологии |
| `.devi` | Духовни четения |

Екранът Библиотека дава на картите и хронологиите собствена карта, както и на трактатите на Талмуда.

То не чете форматите на e-Sword за Windows (`.bblx`, `.cmtx` и т.н.), EPUB или модули на SWORD. Когато модул се предлага и в двата формата, вземете този за Mac, и в Windows: e-Sword за Windows шифрова текста на модулите си, така че приложението не може да го прочете.

## Добавяне на модули

<!-- mac -->
- **От e-Sword**: изтеглете ги в прозореца Download на e-Sword X. Те отиват в неговата библиотека, която приложението чете.
<!-- /mac -->
- **От другаде**: копирайте файла в папката си с модули (не в подпапка). **Покажи в <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) или <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** на екрана Библиотека я отваря.

После натиснете **Сканирай отново**.

На телефон или таблет отворете ☰ › Библиотека:

- **За изтегляне** изброява още модули: докоснете бутона за изтегляне до някой.
- **Добави от Files** добавя файл на модул, който имате на устройството.
- Кошчето до изтеглен или добавен от вас модул го премахва.

## Създаване на модули

Някои текстове не се изтеглят от e-Sword. Скриптове в изходния код на приложението (не в самото приложение) ги създават от безплатни източници. Те изискват Python 3, на Mac или на Windows. Поставете създаден модул в папката си с модули и той се появява след **Сканирай отново**. Стиховете им са номерирани като тези на KJV, така че се подреждат до нея в Сравни.

| Текст | Източник |
|---|---|
| Таргум (английски), Вавилонският Талмуд. Арамейският Таргум и Псевдо-Йонатан са вградени; създавайте ги само ако вместо това искате обединения текст на Sefaria | Sefaria |
| Гръцкият Нов Завет на Беза (1598) и Beza 1598+ дума по дума | textus-receptus.com, STEPBible |
| Latin+, Вулгатата на Йероним дума по дума, с номерата на Strong (изисква Latin Vulgate на e-Sword) | Stanza, Whitaker's WORDS, STEPBible |
| Targum+ и Ps-Jon+, дума по дума. И двата са вградени; създавайте ги само ако искате да са от обединения текст на Sefaria | Sefaria, Ястров |
| Peshitta SEDRA: Пешита дума по дума, със сирийските глоси и граматика на SEDRA | ETCBC, SEDRA |
| Реймсският Нов Завет (1582), прочетен от сканираната книга | Internet Archive |
| Textus Receptus на Стефан (1550), TR 1550+ дума по дума и Modern King James Version на Green в текста от 1993 г., като MKJV 1993 (MKJV на e-Sword е неговата редакция от 1998 г.); всеки има собствени разлики от KJV | CrossWire, STEPBible |

Всички са обществено достояние или с отворен лиценз, с изключение на някои преводи на Sefaria, глосите на SEDRA, речника на Ястров и Textus Receptus, които са само за нетърговска употреба, и Modern King James Version, която е защитена с авторско право. За лично изучаване няма проблем.

## Безплатни модули, които си заслужават

Тези са обществено достояние. Отбелязаните с e-Sword идват от прозореца Download на e-Sword X; останалите са в [Bible Support](https://www.biblesupport.com) (безплатна регистрация).

**Библии**

- Greek NT INT+ (e-Sword): най-добрият отделен инструмент за гръцкия текст зад KJV и съвременните преводи.
- Greek NT TR+ and WH+ (e-Sword): още два гръцки текста с номерата на Strong и граматика.
- Greek OT+ и Hebrew OT+ (e-Sword): Старият Завет на гръцки и еврейски, с номерата на Strong.

**Коментари**

- Vincent's Word Studies (e-Sword): бележки върху гръцките думи, стих по стих. Robertson's Word Pictures (e-Sword) е подобен, но не изцяло обществено достояние: последните му два тома са защитени с авторско право в САЩ до 2028 и 2029 г.
- The Cambridge Bible, Companion Bible на Bullinger и Expositions на MacLaren (e-Sword); Lange и Meyer (Bible Support).

**Книги и духовни четения**

- The Ante-Nicene Fathers, Institutes на Калвин и History of the Christian Church на Schaff (e-Sword).
- Faith's Checkbook на Спърджън и неговите проповеди (Bible Support).

- Изтегляйте всеки модул сами: модулите на e-Sword не бива да се предават нататък, затова не копирайте чужди.
- За произведения с авторски права, като съвременни преводи и коментари, [eStudySource](https://estudysource.com/) продава лицензирани висококачествени модули.
- Книга, която съществува само като EPUB или обикновен текст, трябва първо да се преобразува в `.refi`.

## Благодарности към e-Sword

Rick Meyers раздава e-Sword безплатно от 2000 г. и така е поставил Божието Слово, заедно с цял живот коментари, речници и лексикони, в ръцете на милиони. Това приложение чете форматите на e-Sword X и, ако имате e-Sword X, неговата библиотека. Дължи това на неговия труд. Благодарим ви, Rick.

- e-Sword е безплатен, но не е наш, за да го споделяме. Лицензът му не позволява модулите му да се предават нататък, затова приложението никога не ги копира и нищо от e-Sword не е вградено в него.
- За да подкрепите работата му, вижте [e-sword.net](https://www.e-sword.net/support.html).
