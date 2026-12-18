<!-- source: library.md 2644b0a6e226 -->

# Bibliotheek

<!-- mac -->
Op een Mac leest de app bijbels en boeken uit drie plaatsen, en verandert ze nooit:

| Map | Wat |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | Uw modulemap: wat u erin kopieert, en modules die u bouwt |
| In de app | De ingebouwde modules (hieronder) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | De bibliotheek van e-Sword X, als u e-Sword X hebt |

- Als meer dan één plaats een module heeft, wordt de eerste in deze lijst gebruikt, tenzij u het exemplaar van e-Sword X kiest onder **Ook in e-Sword X**.
- e-Sword X is niet nodig. Zonder e-Sword X wordt die map overgeslagen.
- Om de bibliotheek van e-Sword X buiten beschouwing te laten, zet u **Lees e-Sword X** uit op het scherm Bibliotheek.
<!-- /mac -->

<!-- windows -->
Op Windows leest de app bijbels en boeken uit twee plaatsen, en verandert ze nooit:

| Map | Wat |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | Uw modulemap: wat u erin kopieert, en modules die u bouwt |
| In de app | De ingebouwde modules (hieronder) |

Als beide een module hebben, wordt het exemplaar in uw modulemap gebruikt.
<!-- /windows -->

<!-- github -->
**Inhoud:** [Het scherm Bibliotheek](#the-library-screen) · [Ingebouwde modules](#built-in-modules) · [Formaten](#formats) · [Modules toevoegen](#adding-modules) · [Modules bouwen](#building-modules) · [Gratis modules die de moeite waard zijn](#free-modules-worth-having) · [Met dank aan e-Sword](#thanks-to-e-sword)
<!-- /github -->

## Het scherm Bibliotheek

- Het toont elke module, met de grootte en de functies. De ⓘ ernaast toont de beschrijving, de voorwaarden (publiek domein, open licentie, niet-commercieel of persoonlijk gebruik) en uit welke map de module komt. De modules die de app bouwt, hebben ook een korte geschiedenis van het werk.
- **In kiezer** bepaalt welke bijbels in het bijbelmenu verschijnen. Het menu groepeert ze per taal: eerst Engels, dan andere talen, dan de grondtalen.
- Stel de standaardbijbel in, en de volgorde van [commentaren](app:library#commentaries) en [woordenboeken](app:library#dictionaries).
- **Opnieuw scannen** pikt modules op die zijn toegevoegd sinds de app is gestart.
- **Toon in <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) of <!-- /github --><!-- windows -->Verkenner<!-- /windows --><!-- github --> (Windows)<!-- /github -->** opent uw modulemap.
<!-- mac -->
- **Lees e-Sword X** zet de bibliotheek van e-Sword X aan of uit.
- [Ook in e-Sword X](app:library#copies) toont de modules die zowel de app als e-Sword X heeft, en welk exemplaar voor elk wordt gelezen. Het eigen exemplaar van de app is de standaard. De ⓘ naast elke keuze legt die uit.
<!-- /mac -->

## Ingebouwde modules

De app komt met deze modules, dus hij werkt zonder dat u iets anders installeert. Alle zijn publiek domein, tenzij de tabel iets anders zegt. De ⓘ van elke module toont de bronvermelding.

| Module | Bron |
|---|---|
| King James Version (KJV), met de woorden van Christus in het rood | eBible.org en CrossWire |
| King James Version met Strong's-nummers (KJV+) | eBible.org en CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | Geteld uit de KJV+ |
| Treasury of Scripture Knowledge (TSK), de parallelle teksten | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, uit de Christian Classics Ethereal Library |
| Easton's Bible Dictionary | CrossWire, uit de Christian Classics Ethereal Library |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), met de woorden van Christus in het rood | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| De Engelse Septuagint van Brenton (1844), met de apocriefen | eBible.org |
| De Griekse Septuagint van Brenton (1844), met de apocriefen | eBible.org |
| De bijbel van Tyndale (1526–1534) | CrossWire, uit Wikisource |
| Geneva Bible (1599) | CrossWire |
| Douay-Rheims Bible (herziening van Challoner) | CrossWire |
| Latijnse Vulgaat (Clementina, 1592) | Clementine Vulgate Project |
| Syrisch Peshitta Nieuwe Testament (1905) | CrossWire |
| De Engelse vertalingen van Murdock en Etheridge van het Peshitta Nieuwe Testament | CrossWire |
| De Hebreeuwse Bijbel van Ginsburg (1894), en Ginsburg+ woord voor woord | Ginsburg Hebrew Bible project (Apache-2.0 en GPL-3.0); het Engels van Ginsburg+ uit WLC+ |
| Miqra volgens de Masora (MAM): het Hebreeuwse Oude Testament van de Codex van Aleppo, en MAM+ woord voor woord | Hebreeuwse Wikisource (CC BY-SA); het Engels van MAM+ uit WLC+ |
| Targum (Aramees): Onkelos over de Thora, Jonathan over de Profeten, de Targums van de Geschriften | Sefaria: Onkelos van Torat Emet, de Mikraot Gedolot, Kronieken van Wikisource |
| Targum Pseudo-Jonathan (Aramees) | Sefaria, uit Torat Emet |
| Targum Pseudo-Jonathan (Engels): de vertaling van Etheridge (1862) | Sefaria; een vers uit de Community Translation (CC0) |
| Targum+ en Ps-Jon+: de Aramese Targum en Targum Pseudo-Jonathan woord voor woord, met Strong's-nummers en Engels. **Alleen voor niet-commercieel gebruik** (CC BY-NC) | Engels en nummers uit WLC+ (STEPBible, CC BY) waar een woord samengaat met het Hebreeuws, anders uit het woordenboek van Jastrow (digitalisering van Sefaria, CC BY-NC) |
| LXX-Brenton+: de Griekse Septuagint woord voor woord, met de apocriefen, Strong's-nummers en Engels | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: de Clementijnse Vulgaat woord voor woord, met Strong's-nummers en Engels. **Alleen voor niet-commercieel gebruik** (CC BY-NC-SA) | De tagger van Stanza, getraind op de PROIEL-treebank (CC BY-NC-SA); Whitaker's WORDS; nummers uit WLC+, Byz+ en LXX-Brenton+ |
| Peshitta+: de Syrische Peshitta woord voor woord, met Engels en Strong's-nummers uit het Grieks | Byz+ en STEPBible (CC BY), de vertalingen van Murdock en Etheridge |
| Greek NT: Byzantine Majority Text (Byz, 2018) | Robinson en Pierpont |
| Byz+: het Byzantijnse Griekse NT woord voor woord | Robinson en Pierpont; Engels uit STEPBible (CC BY) |
| De Westminster Leningrad Codex (WLC), het Hebreeuwse Oude Testament, en WLC+ woord voor woord | Open Scriptures; het Engels van WLC+ uit STEPBible (CC BY) |
| Webster's Bible met Strong's-nummers (Webster+) | eBible.org; de nummers overgenomen uit de KJV+ |
| Berean Standard Bible (BSB), met de woorden van Christus in het rood | berean.bible |
| Berean Standard Bible met Strong's-nummers (BSB+) | berean.bible, uit de vertaaltabellen |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, uit de Christian Classics Ethereal Library |
| Adam Clarke's Commentary on the Bible | CrossWire, uit Wikisource |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, uit Wikisource |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, uit Wikisource |
| Spurgeon's Treasury of David (de Psalmen) | CrossWire, uit het Spurgeon Archive |
| OpenBible.info Cross-References, de links die lezers nuttig vonden | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, uit de Christian Classics Ethereal Library |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, uit de Christian Classics Ethereal Library |
| Bible Places: waar elke plaats ligt, en de versen die haar noemen | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, de uitgave van Akai Tsurugi (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), onverkort | De uitgave van Eliran Wong |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, uit de Christian Classics Ethereal Library |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: vijftien kaarten, van de aartsvaders, de uittocht en de stammen via het koninkrijk van David, de verdeelde koninkrijken en het Assyrische, Babylonische en Perzische rijk, tot het land en de bediening van Jezus, de reizen van Paulus, de zeven gemeenten en het Romeinse Rijk, met plattegronden van Jeruzalem in het Oude Testament en in de tijd van Jezus | Voor de app getekend, op basis van OpenBible.info (CC BY), terreingegevens van NASA en USGS en Natural Earth |
| The Works of Flavius Josephus (vertaling van Whiston): zijn Leven, de Oudheden, de Joodse Oorlog, Tegen Apion | Christian Classics Ethereal Library |
| The Life and Times of Jesus the Messiah van Edersheim | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (uitgave van Forbush, 1926) | Project Gutenberg |
| The Pilgrim's Progress van Bunyan, beide delen | Christian Classics Ethereal Library |
| The Practice of the Presence of God van Broeder Laurentius | Christian Classics Ethereal Library |
| Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) en Rightly Dividing the Word (1921) van Clarence Larkin, met hun grafieken als afbeeldingen | De scans van de gedrukte boeken door het Internet Archive |
| E. M. Bounds over gebed: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity en The Weapon of Prayer | Christian Classics Ethereal Library |
| In His Steps van Sheldon (1896) | Christian Classics Ethereal Library |
| Systematic Theology van Strong (1907), alle drie de delen | Project Gutenberg |

<!-- mac -->
Als e-Sword X een van deze ook heeft, kunt u in plaats daarvan dat exemplaar lezen: kies **e-Sword X** ernaast onder [Ook in e-Sword X](app:library#copies) op het scherm Bibliotheek. Die lijst verschijnt alleen zolang **Lees e-Sword X** aanstaat.
<!-- /mac -->

## Formaten

De app leest de Mac-formaten van e-Sword X:

| Extensie | Wat |
|---|---|
| `.bbli` | Bijbels |
| `.cmti` | Commentaren |
| `.dcti` | Woordenboeken |
| `.lexi` | Lexicons |
| `.refi` | Naslagwerken, en kaarten en tijdlijnen |
| `.devi` | Overdenkingen |

Het scherm Bibliotheek geeft kaarten en tijdlijnen een eigen kaart, en de traktaten van de Talmud ook.

De app leest de formaten van e-Sword voor Windows (`.bblx`, `.cmtx` enzovoort), EPUB en SWORD-modules niet. Als een module in beide formaten bestaat, neem dan de Mac-versie, ook op Windows: e-Sword voor Windows versleutelt de tekst van zijn modules, zodat de app die niet kan lezen.

## Modules toevoegen

<!-- mac -->
- **Uit e-Sword**: download ze in het venster Download van e-Sword X. Ze komen in de bibliotheek daarvan, die de app leest.
<!-- /mac -->
- **Van elders**: kopieer het bestand naar uw modulemap (niet naar een submap). **Toon in <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) of <!-- /github --><!-- windows -->Verkenner<!-- /windows --><!-- github --> (Windows)<!-- /github -->** op het scherm Bibliotheek opent die map.

Druk daarna op **Opnieuw scannen**.

Open op een telefoon of tablet ☰ › Library (de telefoonapp is Engels):

- **To download** toont meer modules: tik op de downloadknop naast een module.
- **Add from Files** voegt een modulebestand toe dat u op het apparaat hebt.
- De prullenbak naast een module die u hebt gedownload of toegevoegd, verwijdert die.

## Modules bouwen

Sommige teksten zijn geen downloads van e-Sword. Scripts in de broncode van de app (niet in de app zelf) bouwen ze uit gratis bronnen. Ze hebben Python 3 nodig, op een Mac of op Windows. Zet een gebouwde module in uw modulemap en hij verschijnt na **Opnieuw scannen**. Hun versen zijn genummerd zoals die van de KJV, zodat ze er in Vergelijken naast passen.

| Tekst | Bron |
|---|---|
| Targum (Engels), de Babylonische Talmud. De Aramese Targum en Pseudo-Jonathan zijn ingebouwd; bouw ze alleen als u liever de samengevoegde tekst van Sefaria wilt | Sefaria |
| Het Griekse Nieuwe Testament van Beza (1598), en Beza 1598+ woord voor woord | textus-receptus.com, STEPBible |
| Latin+, de Vulgaat van Hiëronymus woord voor woord, met Strong's-nummers (vereist de Latin Vulgate van e-Sword) | Stanza, Whitaker's WORDS, STEPBible |
| Targum+ en Ps-Jon+, woord voor woord. Beide zijn ingebouwd; bouw ze alleen als u ze liever uit de samengevoegde tekst van Sefaria wilt | Sefaria, Jastrow |
| Peshitta SEDRA: de Peshitta woord voor woord, met de Syrische glossen en grammatica van SEDRA | ETCBC, SEDRA |
| Het Nieuwe Testament van Reims (1582), gelezen uit het gescande boek | Internet Archive |
| De Textus Receptus van Stephanus (1550), TR 1550+ woord voor woord, en de Modern King James Version van Green in de tekst van 1993, als MKJV 1993 (de MKJV van e-Sword is zijn herziening van 1998); elk met zijn eigen verschillen met de KJV | CrossWire, STEPBible |

Alle zijn publiek domein of hebben een open licentie, behalve sommige vertalingen van Sefaria, de glossen van SEDRA, het woordenboek van Jastrow en de Textus Receptus, die alleen voor niet-commercieel gebruik zijn, en de Modern King James Version, waar auteursrecht op rust. Persoonlijke studie is prima.

## Gratis modules die de moeite waard zijn

Deze zijn publiek domein. Die met e-Sword erbij komen uit het venster Download van e-Sword X; de rest staat op [Bible Support](https://www.biblesupport.com) (gratis aanmelden).

**Bijbels**

- Greek NT INT+ (e-Sword): het beste hulpmiddel voor het Grieks achter de KJV en moderne vertalingen.
- Greek NT TR+ en WH+ (e-Sword): nog twee Griekse teksten met Strong's-nummers en grammatica.
- Greek OT+ en Hebrew OT+ (e-Sword): het Oude Testament in het Grieks en Hebreeuws, met Strong's-nummers.

**Commentaren**

- Vincent's Word Studies (e-Sword): aantekeningen bij de Griekse woorden, vers voor vers. Robertson's Word Pictures (e-Sword) lijkt erop, maar is niet helemaal publiek domein: de laatste twee delen zijn in de VS auteursrechtelijk beschermd tot 2028 en 2029.
- De Cambridge Bible, de Companion Bible van Bullinger en de Expositions van MacLaren (e-Sword); Lange en Meyer (Bible Support).

**Boeken en overdenkingen**

- De Ante-Nicene Fathers, de Institutie van Calvijn en de History of the Christian Church van Schaff (e-Sword).
- Faith's Checkbook van Spurgeon en zijn preken (Bible Support).

- Download elke module zelf: modules van e-Sword mogen niet worden doorgegeven, dus kopieer die van een ander niet.
- Voor auteursrechtelijk beschermde werken, zoals moderne vertalingen en commentaren, verkoopt [eStudySource](https://estudysource.com/) gelicentieerde modules van hoge kwaliteit.
- Een boek dat alleen als EPUB of platte tekst bestaat, moet eerst naar `.refi` worden omgezet.

## Met dank aan e-Sword

Rick Meyers geeft e-Sword sinds 2000 gratis weg, en het heeft Gods Woord, met een leven lang aan commentaren, woordenboeken en lexicons, in de handen van miljoenen mensen gelegd. Deze app leest de formaten van e-Sword X en, als u e-Sword X hebt, de bibliotheek ervan. Dat heeft hij aan zijn werk te danken. Dank u wel, Rick.

- e-Sword is gratis, maar het is niet aan ons om het te delen. De licentie staat niet toe dat de modules worden doorgegeven, dus de app kopieert ze nooit, en er is niets van e-Sword in ingebouwd.
- Wilt u zijn werk steunen, kijk dan op [e-sword.net](https://www.e-sword.net/support.html).
