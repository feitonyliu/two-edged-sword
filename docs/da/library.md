<!-- source: library.md 2644b0a6e226 -->

# Bibliotek

<!-- mac -->
På en Mac læser appen bibler og bøger fra tre steder og ændrer dem aldrig:

| Mappe | Hvad |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | Din modulmappe: det, du kopierer ind, og moduler, du bygger |
| Inde i appen | De indbyggede moduler (nedenfor) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | e-Sword X's bibliotek, hvis du har e-Sword X |

- Hvor mere end ét sted har et modul, bruges det første i denne liste, medmindre du vælger e-Sword X's kopi under **Også i e-Sword X**.
- e-Sword X er ikke nødvendig. Uden den springes den mappe over.
- Vil du udelade e-Sword X's bibliotek, så slå **Læs e-Sword X** fra på skærmen Bibliotek.
<!-- /mac -->

<!-- windows -->
På Windows læser appen bibler og bøger fra to steder og ændrer dem aldrig:

| Mappe | Hvad |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | Din modulmappe: det, du kopierer ind, og moduler, du bygger |
| Inde i appen | De indbyggede moduler (nedenfor) |

Hvor begge har et modul, bruges kopien i din modulmappe.
<!-- /windows -->

<!-- github -->
**Indhold:** [Skærmen Bibliotek](#the-library-screen) · [Indbyggede moduler](#built-in-modules) · [Formater](#formats) · [Tilføj moduler](#adding-modules) · [Byg moduler](#building-modules) · [Gratis moduler, der er værd at have](#free-modules-worth-having) · [Tak til e-Sword](#thanks-to-e-sword)
<!-- /github -->

## Skærmen Bibliotek

- Den viser hvert modul med dets størrelse og funktioner. ⓘ ved et modul viser dets beskrivelse, dets vilkår (offentligt domæne, åben licens, ikke-kommerciel eller personlig brug), og hvilken mappe det kom fra. De moduler, appen bygger, har også en kort historik over arbejdet.
- **I vælgeren** vælger, hvilke bibler der vises i bibelmenuen. Menuen grupperer dem efter sprog: engelsk først, så andre sprog og så grundsprogene.
- Angiv standardbiblen og rækkefølgen af [kommentarer](app:library#commentaries) og [ordbøger](app:library#dictionaries).
- **Skan igen** finder moduler, der er tilføjet, siden appen startede.
- **Vis i <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) eller <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** åbner din modulmappe.
<!-- mac -->
- **Læs e-Sword X** slår e-Sword X's bibliotek til eller fra.
- [Også i e-Sword X](app:library#copies) viser de moduler, både appen og e-Sword X har, og hvilken kopi der læses for hvert. Appens egen kopi er standard. ⓘ ved hvert valg forklarer det.
<!-- /mac -->

## Indbyggede moduler

Appen leveres med disse, så den virker uden at du skal installere andet. Alle er offentligt domæne, medmindre tabellen siger andet. Hvert moduls ⓘ viser dets kreditering.

| Modul | Fra |
|---|---|
| King James Version (KJV), med Kristi ord i rødt | eBible.org og CrossWire |
| King James Version med Strong's-numre (KJV+) | eBible.org og CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | Optalt fra KJV+ |
| Treasury of Scripture Knowledge (TSK), krydshenvisningerne | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, fra Christian Classics Ethereal Library |
| Easton's Bible Dictionary | CrossWire, fra Christian Classics Ethereal Library |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), med Kristi ord i rødt | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Brentons engelske Septuaginta (1844), med De apokryfe skrifter | eBible.org |
| Brentons græske Septuaginta (1844), med De apokryfe skrifter | eBible.org |
| Tyndales bibel (1526–1534) | CrossWire, fra Wikisource |
| Geneva Bible (1599) | CrossWire |
| Douay-Rheims Bible (Challoners revision) | CrossWire |
| Den latinske Vulgata (Clementina, 1592) | Clementine Vulgate Project |
| Den syriske Peshitta, Det Nye Testamente (1905) | CrossWire |
| Murdocks og Etheridges engelske oversættelser af Peshittas Nye Testamente | CrossWire |
| Ginsburgs hebraiske bibel (1894) og Ginsburg+ ord for ord | Ginsburg Hebrew Bible project (Apache-2.0 og GPL-3.0); Ginsburg+'s engelsk fra WLC+ |
| Miqra ifølge Masoraen (MAM): Det Gamle Testamente på hebraisk efter Aleppo-kodeksen, og MAM+ ord for ord | Hebraisk Wikisource (CC BY-SA); MAM+'s engelsk fra WLC+ |
| Targum (aramæisk): Onkelos til Toraen, Jonatan til Profeterne, Skrifternes targummer | Sefaria: Torat Emets Onkelos, Mikraot Gedolot, Wikisources Krønikebøger |
| Targum Pseudo-Jonatan (aramæisk) | Sefaria, fra Torat Emet |
| Targum Pseudo-Jonatan (engelsk): Etheridges oversættelse (1862) | Sefaria; et vers fra dens Community Translation (CC0) |
| Targum+ og Ps-Jon+: den aramæiske Targum og Targum Pseudo-Jonatan ord for ord, med Strong's-numre og engelsk. **Kun til ikke-kommerciel brug** (CC BY-NC) | Engelsk og numre fra WLC+ (STEPBible, CC BY), hvor et ord svarer til det hebraiske, ellers fra Jastrows ordbog (Sefarias digitalisering, CC BY-NC) |
| LXX-Brenton+: den græske Septuaginta ord for ord, med De apokryfe skrifter, Strong's-numre og engelsk | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: Vulgata Clementina ord for ord, med Strong's-numre og engelsk. **Kun til ikke-kommerciel brug** (CC BY-NC-SA) | Stanzas opmærkningsværktøj, trænet på PROIEL-trædatabasen (CC BY-NC-SA); Whitaker's WORDS; numre fra WLC+, Byz+ og LXX-Brenton+ |
| Peshitta+: den syriske Peshitta ord for ord, dens engelsk og Strong's-numre fra det græske | Byz+ og STEPBible (CC BY), Murdocks og Etheridges oversættelser |
| Greek NT: Byzantine Majority Text (Byz, 2018) | Robinson og Pierpont |
| Byz+: det byzantinske græske NT ord for ord | Robinson og Pierpont; engelsk fra STEPBible (CC BY) |
| Westminster Leningrad Codex (WLC), Det Gamle Testamente på hebraisk, og WLC+ ord for ord | Open Scriptures; WLC+'s engelsk fra STEPBible (CC BY) |
| Webster's Bible med Strong's-numre (Webster+) | eBible.org; numrene overført fra KJV+ |
| Berean Standard Bible (BSB), med Kristi ord i rødt | berean.bible |
| Berean Standard Bible med Strong's-numre (BSB+) | berean.bible, fra dens oversættelsestabeller |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, fra Christian Classics Ethereal Library |
| Adam Clarke's Commentary on the Bible | CrossWire, fra Wikisource |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, fra Wikisource |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, fra Wikisource |
| Spurgeon's Treasury of David (Salmerne) | CrossWire, fra Spurgeon Archive |
| OpenBible.info Cross-References, de henvisninger, læserne har stemt for som nyttige | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, fra Christian Classics Ethereal Library |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, fra Christian Classics Ethereal Library |
| Bible Places: hvor hvert sted ligger, og de vers, der nævner det | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, Akai Tsurugis udgave (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), uforkortet | Eliran Wongs udgave |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, fra Christian Classics Ethereal Library |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: femten kort, fra patriarkerne, udvandringen og stammerne over Davids rige, de delte riger og det assyriske, babyloniske og persiske rige til Jesu land og virke, Paulus' rejser, de syv menigheder og Romerriget, med planer over Jerusalem i Det Gamle Testamente og på Jesu tid | Tegnet til appen, ud fra OpenBible.info (CC BY), terræn fra NASA og USGS og Natural Earth |
| The Works of Flavius Josephus (Whistons oversættelse): hans Liv, Antiquities, Wars of the Jews, Against Apion | Christian Classics Ethereal Library |
| Edersheims The Life and Times of Jesus the Messiah | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (Forbushs udgave, 1926) | Project Gutenberg |
| Bunyans The Pilgrim's Progress, begge dele | Christian Classics Ethereal Library |
| Broder Lawrences The Practice of the Presence of God | Christian Classics Ethereal Library |
| Clarence Larkins Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) og Rightly Dividing the Word (1921), med deres diagrammer som billeder | Internet Archives scanninger af de trykte bøger |
| E. M. Bounds om bøn: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity og The Weapon of Prayer | Christian Classics Ethereal Library |
| Sheldons In His Steps (1896) | Christian Classics Ethereal Library |
| Strongs Systematic Theology (1907), alle tre bind | Project Gutenberg |

<!-- mac -->
Hvis e-Sword X også har et af disse, kan du læse dens kopi i stedet: vælg **e-Sword X** ud for det under [Også i e-Sword X](app:library#copies) på skærmen Bibliotek. Den liste vises kun, mens **Læs e-Sword X** er slået til.
<!-- /mac -->

## Formater

Appen læser e-Sword X's Mac-formater:

| Filtype | Hvad |
|---|---|
| `.bbli` | Bibler |
| `.cmti` | Kommentarer |
| `.dcti` | Ordbøger |
| `.lexi` | Leksika |
| `.refi` | Opslagsværker samt kort og tidslinjer |
| `.devi` | Andagter |

Skærmen Bibliotek giver kort og tidslinjer deres eget kort, og Talmuds traktater ligeså.

Den læser ikke e-Sword til Windows' formater (`.bblx`, `.cmtx` osv.), EPUB eller SWORD-moduler. Hvor et modul findes i begge formater, så hent Mac-udgaven, også på Windows: e-Sword til Windows krypterer sine modulers tekst, så appen ikke kan læse den.

## Tilføj moduler

<!-- mac -->
- **Fra e-Sword**: download dem i e-Sword X's vindue Download. De havner i dens bibliotek, som appen læser.
<!-- /mac -->
- **Fra andre steder**: kopiér filen ind i din modulmappe (ikke en undermappe). **Vis i <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) eller <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** på skærmen Bibliotek åbner den.

Tryk derefter på **Skan igen**.

På en telefon eller tablet åbner du ☰ › Library (telefonappen er på engelsk):

- **To download** viser flere moduler: tryk på downloadknappen ved et af dem.
- **Add from Files** tilføjer en modulfil, du har på enheden.
- Skraldespanden ved et modul, du har downloadet eller tilføjet, fjerner det.

## Byg moduler

Nogle tekster kan ikke downloades fra e-Sword. Scripts i appens kildekode (ikke i selve appen) bygger dem fra gratis kilder. De kræver Python 3, på en Mac eller på Windows. Læg et bygget modul i din modulmappe, så vises det efter **Skan igen**. Deres vers er nummereret som KJV's, så de står på linje ved siden af den i Sammenlign.

| Tekst | Fra |
|---|---|
| Targum (engelsk), den babyloniske Talmud. Den aramæiske Targum og Pseudo-Jonatan er indbygget; byg dem kun, hvis du i stedet vil have Sefarias sammenflettede tekst | Sefaria |
| Bezas græske Nye Testamente (1598) og Beza 1598+ ord for ord | textus-receptus.com, STEPBible |
| Latin+, Hieronymus' Vulgata ord for ord, med Strong's-numre (kræver e-Swords Latin Vulgate) | Stanza, Whitaker's WORDS, STEPBible |
| Targum+ og Ps-Jon+, ord for ord. Begge er indbygget; byg dem kun, hvis du i stedet vil have dem fra Sefarias sammenflettede tekst | Sefaria, Jastrow |
| Peshitta SEDRA: Peshitta ord for ord, med SEDRA's syriske glosser og grammatik | ETCBC, SEDRA |
| Rheims New Testament (1582), læst fra den scannede bog | Internet Archive |
| Stephanus' Textus Receptus (1550), TR 1550+ ord for ord, og Greens Modern King James Version i teksten fra 1993, som MKJV 1993 (e-Swords MKJV er hans revision fra 1998); hver har sine egne forskelle fra KJV | CrossWire, STEPBible |

Alle er offentligt domæne eller åbent licenseret, undtagen nogle af Sefarias oversættelser, SEDRA's glosser, Jastrows ordbog og Textus Receptus, som kun er til ikke-kommerciel brug, og Modern King James Version, som er ophavsretligt beskyttet. Personligt studium er fint.

## Gratis moduler, der er værd at have

Disse er offentligt domæne. Dem, der er mærket e-Sword, kommer fra e-Sword X's vindue Download; resten findes på [Bible Support](https://www.biblesupport.com) (gratis login).

**Bibler**

- Greek NT INT+ (e-Sword): det bedste enkeltværktøj til det græske bag KJV og moderne oversættelser.
- Greek NT TR+ og WH+ (e-Sword): to græske tekster mere med Strong's-numre og grammatik.
- Greek OT+ og Hebrew OT+ (e-Sword): Det Gamle Testamente på græsk og hebraisk, med Strong's-numre.

**Kommentarer**

- Vincent's Word Studies (e-Sword): noter om de græske ord, vers for vers. Robertson's Word Pictures (e-Sword) ligner, men er ikke helt offentligt domæne: de sidste to bind er ophavsretligt beskyttet i USA indtil 2028 og 2029.
- The Cambridge Bible, Bullingers Companion Bible og MacLarens Expositions (e-Sword); Lange og Meyer (Bible Support).

**Bøger og andagter**

- The Ante-Nicene Fathers, Calvins Institutes og Schaffs History of the Christian Church (e-Sword).
- Spurgeons Faith's Checkbook og hans prædikener (Bible Support).

- Download hvert modul selv: e-Swords moduler må ikke gives videre, så kopiér ikke en andens.
- Til ophavsretligt beskyttede værker, som moderne oversættelser og kommentarer, sælger [eStudySource](https://estudysource.com/) licenserede moduler i høj kvalitet.
- En bog, der kun findes som EPUB eller ren tekst, skal først konverteres til `.refi`.

## Tak til e-Sword

Rick Meyers har givet e-Sword væk gratis siden 2000, og det har lagt Guds ord, med et helt livs kommentarer, ordbøger og leksika, i hænderne på millioner. Denne app læser e-Sword X's formater og, hvis du har e-Sword X, dens bibliotek. Det skylder den hans arbejde. Tak, Rick.

- e-Sword er gratis, men det er ikke vores at dele. Licensen tillader ikke, at dens moduler gives videre, så appen kopierer dem aldrig, og intet fra e-Sword er bygget ind i den.
- Vil du støtte hans arbejde, så se [e-sword.net](https://www.e-sword.net/support.html).
