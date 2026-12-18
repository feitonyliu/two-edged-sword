<!-- source: library.md 2644b0a6e226 -->

# Библиотека

<!-- mac -->
На Mac приложение читает Библии и книги из трёх мест и никогда их не изменяет:

| Папка | Что в ней |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | Твоя папка модулей: то, что ты в неё копируешь, и модули, которые ты собираешь |
| Внутри приложения | Встроенные модули (см. ниже) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | Библиотека e-Sword X, если у тебя есть e-Sword X |

- Если модуль есть в нескольких местах, используется первое по этому списку, если только ты не выберешь копию e-Sword X в разделе **Есть и в e-Sword X**.
- e-Sword X не обязателен. Без него эта папка пропускается.
- Чтобы не использовать библиотеку e-Sword X, выключи **Читать из e-Sword X** на экране «Библиотека».
<!-- /mac -->

<!-- windows -->
В Windows приложение читает Библии и книги из двух мест и никогда их не изменяет:

| Папка | Что в ней |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | Твоя папка модулей: то, что ты в неё копируешь, и модули, которые ты собираешь |
| Внутри приложения | Встроенные модули (см. ниже) |

Если модуль есть в обоих местах, используется копия из твоей папки модулей.
<!-- /windows -->

<!-- github -->
**Содержание:** [Экран «Библиотека»](#the-library-screen) · [Встроенные модули](#built-in-modules) · [Форматы](#formats) · [Добавление модулей](#adding-modules) · [Создание модулей](#building-modules) · [Бесплатные модули, которые стоит иметь](#free-modules-worth-having) · [Благодарность e-Sword](#thanks-to-e-sword)
<!-- /github -->

## Экран «Библиотека»

- Здесь перечислены все модули с их размером и возможностями. Значок ⓘ рядом с модулем показывает его описание, условия (общественное достояние, открытая лицензия, некоммерческое или личное использование) и папку, из которой он взят. У модулей, которые собирает само приложение, есть ещё краткая история работы над ними.
- **В списке выбора** определяет, какие Библии появляются в меню Библий. Меню группирует их по языкам: сначала английский, затем другие языки, затем языки оригинала.
- Здесь задаются Библия по умолчанию и порядок [комментариев](app:library#commentaries) и [словарей](app:library#dictionaries).
- **Сканировать заново** находит модули, добавленные после запуска приложения.
- **Показать в <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) или <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** открывает твою папку модулей.
<!-- mac -->
- **Читать из e-Sword X** включает или выключает библиотеку e-Sword X.
- [Есть и в e-Sword X](app:library#copies) перечисляет модули, которые есть и в приложении, и в e-Sword X, и какая копия читается для каждого. По умолчанию — собственная копия приложения. Значок ⓘ рядом с каждым вариантом объясняет его.
<!-- /mac -->

## Встроенные модули

Эти модули входят в комплект приложения, поэтому ничего больше устанавливать не нужно. Все они — общественное достояние, если в таблице не сказано иное. Значок ⓘ у каждого модуля показывает, кого за него благодарить.

| Модуль | Источник |
|---|---|
| King James Version (KJV), слова Христа выделены красным | eBible.org и CrossWire |
| King James Version с номерами Стронга (KJV+) | eBible.org и CrossWire |
| Еврейский и греческий словари Стронга (Strong's Hebrew and Greek Dictionaries) | Open Scriptures |
| King James Concordance (KJC) | Подсчитано по KJV+ |
| Treasury of Scripture Knowledge (TSK), параллельные места | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, из Christian Classics Ethereal Library |
| Easton's Bible Dictionary | CrossWire, из Christian Classics Ethereal Library |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), слова Христа выделены красным | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Английская Септуагинта Брентона (1844), с апокрифами | eBible.org |
| Греческая Септуагинта Брентона (1844), с апокрифами | eBible.org |
| Библия Тиндейла (1526–1534) | CrossWire, из Викитеки |
| Женевская Библия (1599) | CrossWire |
| Дуэ-Реймсская Библия (редакция Чаллонера) | CrossWire |
| Латинская Вульгата (Климентина, 1592) | Clementine Vulgate Project |
| Сирийская Пешитта, Новый Завет (1905) | CrossWire |
| Английские переводы Нового Завета Пешитты, выполненные Мердоком и Этериджем | CrossWire |
| Еврейская Библия Гинзбурга (1894) и пословная Ginsburg+ | Проект Ginsburg Hebrew Bible (Apache-2.0 и GPL-3.0); английский текст Ginsburg+ из WLC+ |
| Микра по Масоре (MAM): еврейский Ветхий Завет Алеппского кодекса и пословная MAM+ | Еврейская Викитека (CC BY-SA); английский текст MAM+ из WLC+ |
| Таргум (арамейский): Онкелос на Тору, Ионафан на Пророков, таргумы Писаний | Sefaria: Онкелос из Torat Emet, Mikraot Gedolot, Паралипоменон из Викитеки |
| Таргум Псевдо-Ионафана (арамейский) | Sefaria, из Torat Emet |
| Таргум Псевдо-Ионафана (английский): перевод Этериджа (1862) | Sefaria; один стих из её Community Translation (CC0) |
| Targum+ и Ps-Jon+: арамейский Таргум и Таргум Псевдо-Ионафана пословно, с номерами Стронга и английским текстом. **Только для некоммерческого использования** (CC BY-NC) | Английский текст и номера из WLC+ (STEPBible, CC BY), где слово соответствует еврейскому, иначе из словаря Ястрова (оцифровка Sefaria, CC BY-NC) |
| LXX-Brenton+: греческая Септуагинта пословно, с апокрифами, номерами Стронга и английским текстом | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: Климентинская Вульгата пословно, с номерами Стронга и английским текстом. **Только для некоммерческого использования** (CC BY-NC-SA) | Разметчик Stanza, обученный на трибанке PROIEL (CC BY-NC-SA); Whitaker's WORDS; номера из WLC+, Byz+ и LXX-Brenton+ |
| Peshitta+: сирийская Пешитта пословно, английский текст и номера Стронга из греческого | Byz+ и STEPBible (CC BY), переводы Мердока и Этериджа |
| Греческий НЗ: византийский текст большинства (Byz, 2018) | Робинсон и Пирпонт |
| Byz+: византийский греческий НЗ пословно | Робинсон и Пирпонт; английский текст из STEPBible (CC BY) |
| Ленинградский кодекс в Вестминстерской редакции (WLC), еврейский Ветхий Завет, и пословная WLC+ | Open Scriptures; английский текст WLC+ из STEPBible (CC BY) |
| Webster's Bible с номерами Стронга (Webster+) | eBible.org; номера перенесены из KJV+ |
| Berean Standard Bible (BSB), слова Христа выделены красным | berean.bible |
| Berean Standard Bible с номерами Стронга (BSB+) | berean.bible, по его таблицам перевода |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, из Christian Classics Ethereal Library |
| Adam Clarke's Commentary on the Bible | CrossWire, из Викитеки |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, из Викитеки |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, из Викитеки |
| Spurgeon's Treasury of David (Псалмы) | CrossWire, из Spurgeon Archive |
| OpenBible.info Cross-References, ссылки, которые читатели признали полезными | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, из Christian Classics Ethereal Library |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, из Christian Classics Ethereal Library |
| Bible Places: где находится каждое место и стихи, в которых оно названо | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, издание Akai Tsurugi (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), полный | Издание Элирана Вонга |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, из Christian Classics Ethereal Library |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: пятнадцать карт — от патриархов, Исхода и колен через царство Давида, разделённые царства и Ассирийскую, Вавилонскую и Персидскую империи до земли и служения Иисуса, путешествий Павла, семи церквей и Римской империи, а также планы Иерусалима ветхозаветного времени и времени Иисуса | Нарисованы для приложения по данным OpenBible.info (CC BY), рельефу NASA и USGS и Natural Earth |
| The Works of Flavius Josephus (перевод Уистона): «Жизнь», «Иудейские древности», «Иудейская война», «Против Апиона» | Christian Classics Ethereal Library |
| Edersheim's The Life and Times of Jesus the Messiah | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (издание Форбуша, 1926) | Project Gutenberg |
| Bunyan's The Pilgrim's Progress, обе части | Christian Classics Ethereal Library |
| Brother Lawrence's The Practice of the Presence of God | Christian Classics Ethereal Library |
| Clarence Larkin's Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) и Rightly Dividing the Word (1921), со схемами в виде изображений | Сканы печатных книг из Internet Archive |
| E. M. Bounds on Prayer: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity и The Weapon of Prayer | Christian Classics Ethereal Library |
| Sheldon's In His Steps (1896) | Christian Classics Ethereal Library |
| Strong's Systematic Theology (1907), все три тома | Project Gutenberg |

<!-- mac -->
Если один из этих модулей есть и в e-Sword X, можно читать его копию: выбери **e-Sword X** рядом с ним в разделе [Есть и в e-Sword X](app:library#copies) на экране «Библиотека». Этот список виден, только пока включено **Читать из e-Sword X**.
<!-- /mac -->

## Форматы

Приложение читает форматы e-Sword X для Mac:

| Расширение | Что это |
|---|---|
| `.bbli` | Библии |
| `.cmti` | Комментарии |
| `.dcti` | Словари |
| `.lexi` | Лексиконы |
| `.refi` | Справочники, а также карты и хронологии |
| `.devi` | Духовные чтения |

Экран «Библиотека» выделяет картам и хронологиям отдельную карточку, как и трактатам Талмуда.

Приложение не читает форматы e-Sword для Windows (`.bblx`, `.cmtx` и так далее), EPUB и модули SWORD. Если модуль есть в обоих форматах, бери версию для Mac, даже в Windows: e-Sword для Windows шифрует текст своих модулей, поэтому приложение не может его прочитать.

## Добавление модулей

<!-- mac -->
- **Из e-Sword**: загрузи их в окне загрузки e-Sword X. Они попадут в его библиотеку, которую читает приложение.
<!-- /mac -->
- **Из других источников**: скопируй файл в свою папку модулей (не во вложенную папку). Её открывает кнопка **Показать в <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) или <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** на экране «Библиотека».

Затем нажми **Сканировать заново**.

На телефоне или планшете открой ☰ › Библиотека:

- **Для загрузки** показывает список других модулей: нажми кнопку загрузки рядом с нужным.
- **Добавить из «Файлов»** добавляет файл модуля, который есть на устройстве.
- Корзина рядом с загруженным или добавленным модулем удаляет его.

## Создание модулей

Некоторых текстов нет среди загрузок e-Sword. Скрипты в исходном коде приложения (не в самом приложении) собирают их из бесплатных источников. Им нужен Python 3, на Mac или в Windows. Положи собранный модуль в свою папку модулей, и он появится после нажатия **Сканировать заново**. Стихи в них пронумерованы как в KJV, поэтому на экране «Сравнить» они выстраиваются рядом с ним.

| Текст | Источник |
|---|---|
| Таргум (английский), Вавилонский Талмуд. Арамейский Таргум и Псевдо-Ионафан встроены; собирай их, только если хочешь вместо этого объединённый текст Sefaria | Sefaria |
| Греческий Новый Завет Безы (1598) и пословная Beza 1598+ | textus-receptus.com, STEPBible |
| Latin+, Вульгата Иеронима пословно, с номерами Стронга (нужна Latin Vulgate из e-Sword) | Stanza, Whitaker's WORDS, STEPBible |
| Targum+ и Ps-Jon+, пословно. Оба встроены; собирай их, только если хочешь получить их из объединённого текста Sefaria | Sefaria, Ястров |
| Peshitta SEDRA: Пешитта пословно, с сирийскими глоссами и грамматикой SEDRA | ETCBC, SEDRA |
| Реймсский Новый Завет (1582), распознанный по скану книги | Internet Archive |
| Textus Receptus Стефана (1550), пословный TR 1550+ и Modern King James Version Грина в тексте 1993 года как MKJV 1993 (MKJV в e-Sword — его редакция 1998 года); у каждого свои отличия от KJV | CrossWire, STEPBible |

Все они — общественное достояние или под открытой лицензией, кроме некоторых переводов Sefaria, глосс SEDRA, словаря Ястрова и Textus Receptus, которые только для некоммерческого использования, и Modern King James Version, защищённой авторским правом. Для личного изучения это не помеха.

## Бесплатные модули, которые стоит иметь

Они являются общественным достоянием. Отмеченные «e-Sword» берутся из окна загрузки e-Sword X; остальные есть на [Bible Support](https://www.biblesupport.com) (бесплатная регистрация).

**Библии**

- Greek NT INT+ (e-Sword): лучший отдельный инструмент для изучения греческого текста, стоящего за KJV и современными переводами.
- Greek NT TR+ и WH+ (e-Sword): ещё два греческих текста с номерами Стронга и грамматикой.
- Greek OT+ и Hebrew OT+ (e-Sword): Ветхий Завет на греческом и еврейском, с номерами Стронга.

**Комментарии**

- Vincent's Word Studies (e-Sword): заметки о греческих словах, стих за стихом. Robertson's Word Pictures (e-Sword) похож, но не весь является общественным достоянием: два последних тома защищены авторским правом в США до 2028 и 2029 годов.
- The Cambridge Bible, Companion Bible Буллингера и Expositions Макларена (e-Sword); Ланге и Мейер (Bible Support).

**Книги и духовные чтения**

- Доникейские отцы (Ante-Nicene Fathers), «Наставление» Кальвина и «История христианской церкви» Шаффа (e-Sword).
- Faith's Checkbook Сперджена и его проповеди (Bible Support).

- Загружай каждый модуль сам: модули e-Sword нельзя передавать другим, поэтому не копируй чужие.
- Для произведений, защищённых авторским правом, например современных переводов и комментариев, [eStudySource](https://estudysource.com/) продаёт лицензионные качественные модули.
- Книгу, которая существует только в EPUB или простым текстом, нужно сначала преобразовать в `.refi`.

## Благодарность e-Sword

Рик Мейерс с 2000 года бесплатно раздаёт e-Sword, и благодаря ему Слово Божье вместе с комментариями, словарями и лексиконами, собранными за целую жизнь, оказалось в руках миллионов людей. Это приложение читает форматы e-Sword X и, если у тебя есть e-Sword X, его библиотеку. Этим оно обязано его труду. Спасибо, Рик.

- e-Sword бесплатен, но делиться им не нам. Его лицензия не позволяет передавать его модули, поэтому приложение никогда их не копирует и ничего из e-Sword в него не встроено.
- Чтобы поддержать его труд, посети [e-sword.net](https://www.e-sword.net/support.html).
