<!-- source: library.md 2644b0a6e226 -->

# Бібліотека

<!-- mac -->
На Mac додаток читає Біблії й книги з трьох місць і ніколи їх не змінює:

| Тека | Що там |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | Ваша тека модулів: те, що ви копіюєте туди, і модулі, які ви створюєте |
| Усередині додатка | Вбудовані модулі (див. нижче) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | Бібліотека e-Sword X, якщо у вас є e-Sword X |

- Якщо модуль є в кількох місцях, використовується перше за цим списком, якщо тільки ви не оберете копію e-Sword X у розділі **Є також в e-Sword X**.
- e-Sword X не потрібен. Без нього цю теку пропускають.
- Щоб не включати бібліотеку e-Sword X, вимкніть **Читати з e-Sword X** на екрані «Бібліотека».
<!-- /mac -->

<!-- windows -->
У Windows додаток читає Біблії й книги з двох місць і ніколи їх не змінює:

| Тека | Що там |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | Ваша тека модулів: те, що ви копіюєте туди, і модулі, які ви створюєте |
| Усередині додатка | Вбудовані модулі (див. нижче) |

Якщо модуль є в обох місцях, використовується копія з вашої теки модулів.
<!-- /windows -->

<!-- github -->
**Зміст:** [Екран «Бібліотека»](#the-library-screen) · [Вбудовані модулі](#built-in-modules) · [Формати](#formats) · [Додавання модулів](#adding-modules) · [Створення модулів](#building-modules) · [Безкоштовні модулі, які варто мати](#free-modules-worth-having) · [Подяка e-Sword](#thanks-to-e-sword)
<!-- /github -->

## Екран «Бібліотека»

- Тут перелічено всі модулі з їхнім розміром і можливостями. ⓘ біля модуля показує його опис, умови (суспільне надбання, відкрита ліцензія, некомерційне чи особисте використання) і теку, з якої він походить. Модулі, які створює додаток, мають також коротку історію роботи над ними.
- **У виборі** визначає, які Біблії з'являються в меню Біблії. Меню групує їх за мовою: спершу англійська, потім інші мови, потім мови оригіналу.
- Задайте типову Біблію та порядок [коментарів](app:library#commentaries) і [словників](app:library#dictionaries).
- **Сканувати заново** підхоплює модулі, додані після запуску додатка.
- **Показати в <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) або <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** відкриває вашу теку модулів.
<!-- mac -->
- **Читати з e-Sword X** вмикає чи вимикає бібліотеку e-Sword X.
- [Є також в e-Sword X](app:library#copies) перелічує модулі, які є і в додатку, і в e-Sword X, та яка копія читається для кожного. Типово — власна копія додатка. ⓘ біля кожного варіанта пояснює його.
<!-- /mac -->

## Вбудовані модулі

Додаток має їх у комплекті, тож працює без жодних додаткових встановлень. Усі вони — суспільне надбання, якщо в таблиці не зазначено інакше. ⓘ кожного модуля показує, кому завдячуємо.

| Модуль | Джерело |
|---|---|
| King James Version (KJV), слова Христа червоним | eBible.org і CrossWire |
| King James Version з номерами Strong's (KJV+) | eBible.org і CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | Обчислено з KJV+ |
| Treasury of Scripture Knowledge (TSK), перехресні посилання | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, з Christian Classics Ethereal Library |
| Easton's Bible Dictionary | CrossWire, з Christian Classics Ethereal Library |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), слова Христа червоним | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Англійська Септуагінта Брентона (1844), з апокрифами | eBible.org |
| Грецька Септуагінта Брентона (1844), з апокрифами | eBible.org |
| Біблія Тіндейла (1526–1534) | CrossWire, з Вікіджерел |
| Женевська Біблія (1599) | CrossWire |
| Douay-Rheims Bible (редакція Чаллонера) | CrossWire |
| Латинська Вульгата (Клементинська, 1592) | Clementine Vulgate Project |
| Сирійська Пешітта, Новий Заповіт (1905) | CrossWire |
| Англійські переклади Нового Заповіту Пешітти Мердока й Етеріджа | CrossWire |
| Єврейська Біблія Гінзбурга (1894) і Ginsburg+ слово за словом | Проєкт Ginsburg Hebrew Bible (Apache-2.0 і GPL-3.0); англійський текст Ginsburg+ — з WLC+ |
| Miqra according to the Masorah (MAM): єврейський Старий Заповіт за Алеппським кодексом, і MAM+ слово за словом | Єврейські Вікіджерела (CC BY-SA); англійський текст MAM+ — з WLC+ |
| Таргум (арамейською): Онкелос на Тору, Йонатан на Пророків, таргуми Писань | Sefaria: Онкелос від Torat Emet, Mikraot Gedolot, Хроніки з Вікіджерел |
| Таргум Псевдо-Йонатана (арамейською) | Sefaria, з Torat Emet |
| Таргум Псевдо-Йонатана (англійською): переклад Етеріджа (1862) | Sefaria; один вірш — з її Community Translation (CC0) |
| Targum+ і Ps-Jon+: арамейський Таргум і Таргум Псевдо-Йонатана слово за словом, з номерами Strong's та англійським перекладом. **Лише для некомерційного використання** (CC BY-NC) | Англійський текст і номери з WLC+ (STEPBible, CC BY), де слово відповідає єврейському, інакше — зі словника Ястрова (оцифрування Sefaria, CC BY-NC) |
| LXX-Brenton+: грецька Септуагінта слово за словом, з апокрифами, номерами Strong's та англійським перекладом | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: Клементинська Вульгата слово за словом, з номерами Strong's та англійським перекладом. **Лише для некомерційного використання** (CC BY-NC-SA) | Розмітник Stanza, навчений на трибанку PROIEL (CC BY-NC-SA); Whitaker's WORDS; номери з WLC+, Byz+ і LXX-Brenton+ |
| Peshitta+: сирійська Пешітта слово за словом, англійський текст і номери Strong's — з грецького | Byz+ і STEPBible (CC BY), переклади Мердока й Етеріджа |
| Грецький НЗ: візантійський текст більшості (Byz, 2018) | Робінсон і Пірпонт |
| Byz+: візантійський грецький НЗ слово за словом | Робінсон і Пірпонт; англійський текст від STEPBible (CC BY) |
| Ленінградський кодекс у Вестмінстерському виданні (WLC), єврейський Старий Заповіт, і WLC+ слово за словом | Open Scriptures; англійський текст WLC+ від STEPBible (CC BY) |
| Webster's Bible з номерами Strong's (Webster+) | eBible.org; номери перенесено з KJV+ |
| Berean Standard Bible (BSB), слова Христа червоним | berean.bible |
| Berean Standard Bible з номерами Strong's (BSB+) | berean.bible, з її таблиць перекладу |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, з Christian Classics Ethereal Library |
| Adam Clarke's Commentary on the Bible | CrossWire, з Вікіджерел |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, з Вікіджерел |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, з Вікіджерел |
| Spurgeon's Treasury of David (Псалми) | CrossWire, зі Spurgeon Archive |
| OpenBible.info Cross-References, посилання, які читачі визнали корисними | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, з Christian Classics Ethereal Library |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, з Christian Classics Ethereal Library |
| Bible Places: де розташоване кожне місце й вірші, що його згадують | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, видання Akai Tsurugi (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), повний | Видання Елірана Вонга |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, з Christian Classics Ethereal Library |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: п'ятнадцять карт — від патріархів, Виходу й колін через царство Давида, розділені царства та Ассирійську, Вавилонську й Перську імперії до землі й служіння Ісуса, подорожей Павла, семи церков і Римської імперії, з планами Єрусалима за старозавітних часів і за днів Ісуса | Намальовано для додатка за даними OpenBible.info (CC BY), рельєфу NASA і USGS та Natural Earth |
| The Works of Flavius Josephus (переклад Вістона): його «Життя», «Юдейські старожитності», «Юдейська війна», «Проти Апіона» | Christian Classics Ethereal Library |
| Edersheim's The Life and Times of Jesus the Messiah | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (видання Форбуша, 1926) | Project Gutenberg |
| Bunyan's The Pilgrim's Progress, обидві частини | Christian Classics Ethereal Library |
| Brother Lawrence's The Practice of the Presence of God | Christian Classics Ethereal Library |
| Clarence Larkin's Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) і Rightly Dividing the Word (1921), з діаграмами як зображеннями | Скани друкованих книг з Internet Archive |
| E. M. Bounds on Prayer: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity і The Weapon of Prayer | Christian Classics Ethereal Library |
| Sheldon's In His Steps (1896) | Christian Classics Ethereal Library |
| Strong's Systematic Theology (1907), усі три томи | Project Gutenberg |

<!-- mac -->
Якщо один із цих модулів є також в e-Sword X, можна читати його копію: оберіть **e-Sword X** поруч із ним у розділі [Є також в e-Sword X](app:library#copies) на екрані «Бібліотека». Цей список показується лише тоді, коли ввімкнено **Читати з e-Sword X**.
<!-- /mac -->

## Формати

Додаток читає формати e-Sword X для Mac:

| Розширення | Що це |
|---|---|
| `.bbli` | Біблії |
| `.cmti` | Коментарі |
| `.dcti` | Словники |
| `.lexi` | Лексикони |
| `.refi` | Довідкові книги, а також карти й хронології |
| `.devi` | Роздуми |

Екран «Бібліотека» дає картам і хронологіям окрему картку, а також трактатам Талмуду.

Він не читає формати e-Sword для Windows (`.bblx`, `.cmtx` тощо), EPUB чи модулі SWORD. Якщо модуль є в обох форматах, беріть версію для Mac, навіть у Windows: e-Sword для Windows шифрує текст своїх модулів, тож додаток не може його прочитати.

## Додавання модулів

<!-- mac -->
- **З e-Sword**: завантажте їх у вікні Download програми e-Sword X. Вони потрапляють до її бібліотеки, яку читає додаток.
<!-- /mac -->
- **З інших джерел**: скопіюйте файл у вашу теку модулів (не в підтеку). **Показати в <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) або <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** на екрані «Бібліотека» відкриває її.

Потім натисніть **Сканувати заново**.

На телефоні чи планшеті відкрийте ☰ › Бібліотека:

- **Для завантаження** перелічує інші модулі: торкніться кнопки завантаження поруч із потрібним.
- **Додати з «Файлів»** додає файл модуля, який є на пристрої.
- Кошик біля завантаженого чи доданого вами модуля прибирає його.

## Створення модулів

Деяких текстів немає серед завантажень e-Sword. Скрипти у вихідному коді додатка (не в самому додатку) створюють їх із безкоштовних джерел. Їм потрібен Python 3, на Mac чи у Windows. Покладіть створений модуль у вашу теку модулів, і він з'явиться після **Сканувати заново**. Їхні вірші пронумеровано як у KJV, тож у «Порівнянні» вони стають поруч із нею рівно.

| Текст | Джерело |
|---|---|
| Таргум (англійською), Вавилонський Талмуд. Арамейський Таргум і Псевдо-Йонатан уже вбудовано; створюйте їх, лише якщо натомість хочете об'єднаний текст Sefaria | Sefaria |
| Грецький Новий Заповіт Бези (1598) і Beza 1598+ слово за словом | textus-receptus.com, STEPBible |
| Latin+, Вульгата Єроніма слово за словом, з номерами Strong's (потрібна Latin Vulgate з e-Sword) | Stanza, Whitaker's WORDS, STEPBible |
| Targum+ і Ps-Jon+, слово за словом. Обидва вже вбудовано; створюйте їх, лише якщо натомість хочете їх з об'єднаного тексту Sefaria | Sefaria, Ястров |
| Peshitta SEDRA: Пешітта слово за словом, із сирійськими глосами й граматикою SEDRA | ETCBC, SEDRA |
| Реймський Новий Заповіт (1582), прочитаний зі сканованої книги | Internet Archive |
| Textus Receptus Стефана (1550), TR 1550+ слово за словом і Modern King James Version Гріна в тексті 1993 року як MKJV 1993 (MKJV в e-Sword — його редакція 1998 року); кожен має власні відмінності від KJV | CrossWire, STEPBible |

Усі вони — суспільне надбання або під відкритими ліцензіями, крім деяких перекладів Sefaria, глос SEDRA, словника Ястрова й Textus Receptus, які призначено лише для некомерційного використання, та Modern King James Version, яка захищена авторським правом. Для особистого вивчення це не перешкода.

## Безкоштовні модулі, які варто мати

Вони — суспільне надбання. Позначені e-Sword беруться з вікна Download програми e-Sword X; решта є на [Bible Support](https://www.biblesupport.com) (безкоштовна реєстрація).

**Біблії**

- Greek NT INT+ (e-Sword): найкращий окремий інструмент для грецького тексту за KJV і сучасними перекладами.
- Greek NT TR+ and WH+ (e-Sword): ще два грецькі тексти з номерами Strong's і граматикою.
- Greek OT+ і Hebrew OT+ (e-Sword): Старий Заповіт грецькою та івритом, з номерами Strong's.

**Коментарі**

- Vincent's Word Studies (e-Sword): примітки до грецьких слів, вірш за віршем. Robertson's Word Pictures (e-Sword) схожий, але не повністю є суспільним надбанням: його останні два томи захищені авторським правом у США до 2028 і 2029 років.
- The Cambridge Bible, Companion Bible Буллінгера і MacLaren's Expositions (e-Sword); Lange і Meyer (Bible Support).

**Книги й роздуми**

- The Ante-Nicene Fathers, «Настанови» Кальвіна і History of the Christian Church Шаффа (e-Sword).
- Faith's Checkbook Сперджена і його проповіді (Bible Support).

- Завантажуйте кожен модуль самостійно: модулі e-Sword не можна передавати іншим, тож не копіюйте чужі.
- Для творів, захищених авторським правом, як-от сучасних перекладів і коментарів, [eStudySource](https://estudysource.com/) продає ліцензійні якісні модулі.
- Книгу, що існує лише як EPUB чи простий текст, спершу треба перетворити на `.refi`.

## Подяка e-Sword

Рік Меєрс безкоштовно роздає e-Sword з 2000 року, і він дав Боже Слово разом із цілою скарбницею коментарів, словників і лексиконів у руки мільйонів людей. Цей додаток читає формати e-Sword X, а якщо у вас є e-Sword X, — і його бібліотеку. Цим він завдячує його праці. Дякуємо, Ріку.

- e-Sword безкоштовний, але поширювати його — не наше право. Його ліцензія не дозволяє передавати модулі іншим, тому додаток ніколи їх не копіює і в ньому немає нічого вбудованого з e-Sword.
- Щоб підтримати його працю, відвідайте [e-sword.net](https://www.e-sword.net/support.html).
