<!-- source: library.md 2644b0a6e226 -->

# Bibliotek

<!-- mac -->
På en Mac läser appen biblar och böcker från tre ställen, och ändrar dem aldrig:

| Mapp | Vad |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | Din modulmapp: det du kopierar dit, och moduler du bygger |
| Inne i appen | De inbyggda modulerna (nedan) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | e-Sword X:s bibliotek, om du har e-Sword X |

- Där fler än ett ställe har en modul används det första i listan, om du inte väljer e-Sword X:s exemplar under **Även i e-Sword X**.
- e-Sword X behövs inte. Utan det hoppas den mappen över.
- Om du vill utelämna e-Sword X:s bibliotek stänger du av **Läs e-Sword X** på skärmen Bibliotek.
<!-- /mac -->

<!-- windows -->
I Windows läser appen biblar och böcker från två ställen, och ändrar dem aldrig:

| Mapp | Vad |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | Din modulmapp: det du kopierar dit, och moduler du bygger |
| Inne i appen | De inbyggda modulerna (nedan) |

Där båda har en modul används exemplaret i din modulmapp.
<!-- /windows -->

<!-- github -->
**Innehåll:** [Skärmen Bibliotek](#the-library-screen) · [Inbyggda moduler](#built-in-modules) · [Format](#formats) · [Lägga till moduler](#adding-modules) · [Bygga moduler](#building-modules) · [Gratis moduler som är värda att ha](#free-modules-worth-having) · [Tack till e-Sword](#thanks-to-e-sword)
<!-- /github -->

## Skärmen Bibliotek

- Den visar varje modul, med dess storlek och funktioner. ⓘ bredvid en modul visar dess beskrivning, dess villkor (fri från upphovsrätt, öppen licens, ej kommersiellt eller privat bruk) och vilken mapp den kom från. Modulerna som appen bygger har också en kort historik över arbetet.
- **I väljaren** väljer vilka biblar som visas i bibelmenyn. Menyn grupperar dem efter språk: engelska först, sedan andra språk, sedan grundspråken.
- Ange standardbibeln, och ordningen för [kommentarer](app:library#commentaries) och [ordböcker](app:library#dictionaries).
- **Skanna igen** hämtar in moduler som lagts till sedan appen startades.
- **Visa i <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) eller <!-- /github --><!-- windows -->Utforskaren<!-- /windows --><!-- github --> (Windows)<!-- /github -->** öppnar din modulmapp.
<!-- mac -->
- **Läs e-Sword X** slår på eller av e-Sword X:s bibliotek.
- [Även i e-Sword X](app:library#copies) visar de moduler som både appen och e-Sword X har, och vilket exemplar som läses för var och en. Appens eget exemplar är standard. ⓘ bredvid varje val förklarar det.
<!-- /mac -->

## Inbyggda moduler

Appen levereras med dessa, så den fungerar utan att något annat är installerat. Alla är fria från upphovsrätt om inte tabellen säger något annat. Varje moduls ⓘ visar vilka som ska tackas.

| Modul | Från |
|---|---|
| King James Version (KJV), med Kristi ord i rött | eBible.org och CrossWire |
| King James Version med Strong-nummer (KJV+) | eBible.org och CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | Räknad fram ur KJV+ |
| Treasury of Scripture Knowledge (TSK), korshänvisningarna | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, från Christian Classics Ethereal Library |
| Easton's Bible Dictionary | CrossWire, från Christian Classics Ethereal Library |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), med Kristi ord i rött | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Brentons engelska Septuaginta (1844), med apokryferna | eBible.org |
| Brentons grekiska Septuaginta (1844), med apokryferna | eBible.org |
| Tyndales bibel (1526–1534) | CrossWire, från Wikisource |
| Genèvebibeln (1599) | CrossWire |
| Douay-Rheims Bible (Challoners revision) | CrossWire |
| Latinska Vulgata (Clementina, 1592) | Clementine Vulgate Project |
| Syriska Peshitta, Nya testamentet (1905) | CrossWire |
| Murdocks och Etheridges engelska översättningar av Peshittas Nya testamente | CrossWire |
| Ginsburgs hebreiska bibel (1894), och Ginsburg+ ord för ord | Ginsburg Hebrew Bible-projektet (Apache-2.0 och GPL-3.0); Ginsburg+:s engelska från WLC+ |
| Miqra according to the Masorah (MAM): Aleppokodexens hebreiska Gamla testamente, och MAM+ ord för ord | Hebreiska Wikisource (CC BY-SA); MAM+:s engelska från WLC+ |
| Targum (arameiska): Onkelos om Torah, Jonathan om Profeterna, targumerna till Skrifterna | Sefaria: Torat Emets Onkelos, Mikraot Gedolot, Wikisources Krönikeböcker |
| Targum Pseudo-Jonathan (arameiska) | Sefaria, från Torat Emet |
| Targum Pseudo-Jonathan (engelska): Etheridges översättning (1862) | Sefaria; en vers från dess Community Translation (CC0) |
| Targum+ och Ps-Jon+: den arameiska targumen och Targum Pseudo-Jonathan ord för ord, med Strong-nummer och engelska. **Endast för icke-kommersiellt bruk** (CC BY-NC) | Engelska och nummer från WLC+ (STEPBible, CC BY) där ett ord motsvarar hebreiskan, annars från Jastrows ordbok (Sefarias digitalisering, CC BY-NC) |
| LXX-Brenton+: den grekiska Septuaginta ord för ord, med apokryferna, Strong-nummer och engelska | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: Vulgata Clementina ord för ord, med Strong-nummer och engelska. **Endast för icke-kommersiellt bruk** (CC BY-NC-SA) | Stanzas taggare, tränad på PROIEL-trädbanken (CC BY-NC-SA); Whitaker's WORDS; nummer från WLC+, Byz+ och LXX-Brenton+ |
| Peshitta+: den syriska Peshitta ord för ord, med engelska och Strong-nummer från grekiskan | Byz+ och STEPBible (CC BY), Murdocks och Etheridges översättningar |
| Grekiska NT: Bysantinsk majoritetstext (Byz, 2018) | Robinson och Pierpont |
| Byz+: det bysantinska grekiska NT ord för ord | Robinson och Pierpont; engelska från STEPBible (CC BY) |
| Westminster Leningrad Codex (WLC), det hebreiska Gamla testamentet, och WLC+ ord för ord | Open Scriptures; WLC+:s engelska från STEPBible (CC BY) |
| Webster's Bible med Strong-nummer (Webster+) | eBible.org; numren överförda från KJV+ |
| Berean Standard Bible (BSB), med Kristi ord i rött | berean.bible |
| Berean Standard Bible med Strong-nummer (BSB+) | berean.bible, från dess översättningstabeller |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, från Christian Classics Ethereal Library |
| Adam Clarke's Commentary on the Bible | CrossWire, från Wikisource |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, från Wikisource |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, från Wikisource |
| Spurgeon's Treasury of David (Psaltaren) | CrossWire, från Spurgeon Archive |
| OpenBible.info Cross-References, hänvisningarna som läsare har röstat fram som hjälpsamma | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, från Christian Classics Ethereal Library |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, från Christian Classics Ethereal Library |
| Bible Places: var varje plats ligger, och verserna som nämner den | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, Akai Tsurugis utgåva (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), oförkortad | Eliran Wongs utgåva |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, från Christian Classics Ethereal Library |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: femton kartor, från patriarkerna, uttåget och stammarna via Davids rike, de delade rikena och de assyriska, babyloniska och persiska rikena, till Jesu land och verksamhet, Paulus resor, de sju församlingarna och Romarriket, med planer över Jerusalem i Gamla testamentet och på Jesu tid | Ritade för appen, utifrån OpenBible.info (CC BY), terrängdata från NASA och USGS, och Natural Earth |
| The Works of Flavius Josephus (Whistons översättning): hans levnadsteckning, Antiquities, Wars of the Jews, Against Apion | Christian Classics Ethereal Library |
| Edersheims The Life and Times of Jesus the Messiah | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (Forbushs utgåva, 1926) | Project Gutenberg |
| Bunyans The Pilgrim's Progress, båda delarna | Christian Classics Ethereal Library |
| Broder Lawrences The Practice of the Presence of God | Christian Classics Ethereal Library |
| Clarence Larkins Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) och Rightly Dividing the Word (1921), med deras diagram som bilder | Internet Archives skanningar av de tryckta böckerna |
| E. M. Bounds om bön: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity och The Weapon of Prayer | Christian Classics Ethereal Library |
| Sheldons In His Steps (1896) | Christian Classics Ethereal Library |
| Strongs Systematic Theology (1907), alla tre banden | Project Gutenberg |

<!-- mac -->
Om e-Sword X också har en av dessa kan du läsa dess exemplar i stället: välj **e-Sword X** bredvid den under [Även i e-Sword X](app:library#copies) på skärmen Bibliotek. Den listan visas bara medan **Läs e-Sword X** är på.
<!-- /mac -->

## Format

Appen läser e-Sword X:s Mac-format:

| Filändelse | Vad |
|---|---|
| `.bbli` | Biblar |
| `.cmti` | Kommentarer |
| `.dcti` | Ordböcker |
| `.lexi` | Lexikon |
| `.refi` | Uppslagsböcker, samt kartor och tidslinjer |
| `.devi` | Andakter |

Skärmen Bibliotek ger kartor och tidslinjer ett eget kort, och likaså Talmuds traktater.

Den läser inte formaten från e-Sword för Windows (`.bblx`, `.cmtx` och så vidare), EPUB eller SWORD-moduler. Där en modul finns i båda formaten hämtar du Mac-versionen, även i Windows: e-Sword för Windows krypterar modulernas text, så appen kan inte läsa den.

## Lägga till moduler

<!-- mac -->
- **Från e-Sword**: ladda ner dem i e-Sword X:s nedladdningsfönster. De hamnar i dess bibliotek, som appen läser.
<!-- /mac -->
- **Från annat håll**: kopiera filen till din modulmapp (inte till en undermapp). **Visa i <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) eller <!-- /github --><!-- windows -->Utforskaren<!-- /windows --><!-- github --> (Windows)<!-- /github -->** på skärmen Bibliotek öppnar den.

Tryck sedan på **Skanna igen**.

På en telefon eller surfplatta öppnar du ☰ › Bibliotek:

- **Att ladda ner** visar fler moduler: tryck på nedladdningsknappen bredvid en.
- **Lägg till från Filer** lägger till en modulfil som du har på enheten.
- Papperskorgen bredvid en modul du har laddat ner eller lagt till tar bort den.

## Bygga moduler

Vissa texter finns inte att ladda ner från e-Sword. Skript i appens källkod (inte i själva appen) bygger dem från fria källor. De kräver Python 3, på en Mac eller i Windows. Lägg en byggd modul i din modulmapp så visas den efter **Skanna igen**. Deras verser är numrerade som i KJV, så de hamnar i linje bredvid den i Jämför.

| Text | Från |
|---|---|
| Targum (engelska), den babyloniska Talmud. Den arameiska targumen och Pseudo-Jonathan är inbyggda; bygg dem bara om du vill ha Sefarias sammanslagna text i stället | Sefaria |
| Bezas grekiska Nya testamente (1598), och Beza 1598+ ord för ord | textus-receptus.com, STEPBible |
| Latin+, Hieronymus Vulgata ord för ord, med Strong-nummer (kräver e-Swords Latin Vulgate) | Stanza, Whitaker's WORDS, STEPBible |
| Targum+ och Ps-Jon+, ord för ord. Båda är inbyggda; bygg dem bara om du vill ha dem från Sefarias sammanslagna text i stället | Sefaria, Jastrow |
| Peshitta SEDRA: Peshitta ord för ord, med SEDRA:s syriska glosor och grammatik | ETCBC, SEDRA |
| Rheims New Testament (1582), läst från den skannade boken | Internet Archive |
| Stephanus Textus Receptus (1550), TR 1550+ ord för ord, och Greens Modern King James Version i dess text från 1993, som MKJV 1993 (e-Swords MKJV är hans revision från 1998); var och en har sina egna skillnader mot KJV | CrossWire, STEPBible |

Alla är fria från upphovsrätt eller öppet licensierade, utom vissa översättningar från Sefaria, SEDRA:s glosor, Jastrows ordbok och Textus Receptus, som endast får användas icke-kommersiellt, och Modern King James Version, som är upphovsrättsskyddad. Personligt studium går bra.

## Gratis moduler som är värda att ha

De här är fria från upphovsrätt. De som är märkta e-Sword kommer från e-Sword X:s nedladdningsfönster; resten finns på [Bible Support](https://www.biblesupport.com) (gratis inloggning).

**Biblar**

- Greek NT INT+ (e-Sword): det bästa enskilda verktyget för grekiskan bakom KJV och moderna översättningar.
- Greek NT TR+ och WH+ (e-Sword): ytterligare två grekiska texter med Strong-nummer och grammatik.
- Greek OT+ och Hebrew OT+ (e-Sword): Gamla testamentet på grekiska och hebreiska, med Strong-nummer.

**Kommentarer**

- Vincent's Word Studies (e-Sword): noter om de grekiska orden, vers för vers. Robertson's Word Pictures (e-Sword) liknar den, men är inte helt fri från upphovsrätt: dess två sista band är upphovsrättsskyddade i USA till 2028 och 2029.
- The Cambridge Bible, Bullingers Companion Bible och MacLarens Expositions (e-Sword); Lange och Meyer (Bible Support).

**Böcker och andakter**

- The Ante-Nicene Fathers, Calvins Institutes och Schaffs History of the Christian Church (e-Sword).
- Spurgeons Faith's Checkbook och hans predikningar (Bible Support).

- Ladda ner varje modul själv: e-Swords moduler får inte föras vidare, så kopiera inte någon annans.
- För upphovsrättsskyddade verk, som moderna översättningar och kommentarer, säljer [eStudySource](https://estudysource.com/) licensierade moduler av hög kvalitet.
- En bok som bara finns som EPUB eller vanlig text måste först konverteras till `.refi`.

## Tack till e-Sword

Rick Meyers har gett bort e-Sword gratis sedan 2000, och det har lagt Guds ord, med ett helt livs kommentarer, ordböcker och lexikon, i händerna på miljoner. Den här appen läser e-Sword X:s format och, om du har e-Sword X, dess bibliotek. Det har den hans arbete att tacka för. Tack, Rick.

- e-Sword är gratis, men det är inte vårt att dela. Dess licens tillåter inte att modulerna förs vidare, så appen kopierar dem aldrig, och inget från e-Sword är inbyggt i den.
- Om du vill stödja hans arbete, se [e-sword.net](https://www.e-sword.net/support.html).
