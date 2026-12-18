<!-- source: library.md 2644b0a6e226 -->

# Bibliothek

<!-- mac -->
Auf dem Mac liest die App Bibeln und Bücher von drei Orten und verändert sie nie:

| Ordner | Was |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | Ihr Module-Ordner: was Sie hineinkopieren, und Module, die Sie erstellen |
| In der App | Die integrierten Module (siehe unten) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | Die Bibliothek von e-Sword X, falls Sie e-Sword X haben |

- Hat mehr als ein Ort ein Modul, wird das erste in dieser Liste verwendet, außer Sie wählen unter **Auch in e-Sword X** die Kopie von e-Sword X.
- e-Sword X wird nicht benötigt. Ohne es wird dieser Ordner übersprungen.
- Um die Bibliothek von e-Sword X auszulassen, schalten Sie auf dem Bildschirm Bibliothek **e-Sword X lesen** aus.
<!-- /mac -->

<!-- windows -->
Unter Windows liest die App Bibeln und Bücher von zwei Orten und verändert sie nie:

| Ordner | Was |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | Ihr Module-Ordner: was Sie hineinkopieren, und Module, die Sie erstellen |
| In der App | Die integrierten Module (siehe unten) |

Haben beide ein Modul, wird die Kopie in Ihrem Module-Ordner verwendet.
<!-- /windows -->

<!-- github -->
**Inhalt:** [Der Bildschirm Bibliothek](#the-library-screen) · [Integrierte Module](#built-in-modules) · [Formate](#formats) · [Module hinzufügen](#adding-modules) · [Module erstellen](#building-modules) · [Lohnende kostenlose Module](#free-modules-worth-having) · [Dank an e-Sword](#thanks-to-e-sword)
<!-- /github -->

## Der Bildschirm Bibliothek

- Er listet jedes Modul auf, mit seiner Größe und seinen Merkmalen. Das ⓘ daneben zeigt seine Beschreibung, seine Bedingungen (gemeinfrei, offene Lizenz, nichtkommerzielle oder persönliche Nutzung) und aus welchem Ordner es stammt. Die Module, die die App erstellt, haben außerdem eine kurze Geschichte des Werks.
- **In der Auswahl** legt fest, welche Bibeln im Bibelmenü erscheinen. Das Menü gruppiert sie nach Sprache: zuerst Englisch, dann andere Sprachen, dann die Ursprachen.
- Legen Sie die Standardbibel fest und die Reihenfolge der [Kommentare](app:library#commentaries) und [Wörterbücher](app:library#dictionaries).
- **Neu einlesen** findet Module, die seit dem Start der App hinzugekommen sind.
- **In <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) bzw. <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github --> zeigen** öffnet Ihren Module-Ordner.
<!-- mac -->
- **e-Sword X lesen** schaltet die Bibliothek von e-Sword X ein oder aus.
- [Auch in e-Sword X](app:library#copies) listet die Module auf, die sowohl die App als auch e-Sword X haben, und welche Kopie jeweils gelesen wird. Die eigene Kopie der App ist die Voreinstellung. Das ⓘ neben jeder Wahl erklärt sie.
<!-- /mac -->

## Integrierte Module

Die App bringt diese mit und funktioniert daher ohne weitere Installation. Alle sind gemeinfrei, sofern die Tabelle nichts anderes sagt. Das ⓘ jedes Moduls zeigt seine Danksagungen.

| Modul | Quelle |
|---|---|
| King James Version (KJV), mit den Worten Christi in Rot | eBible.org und CrossWire |
| King James Version mit Strong's-Nummern (KJV+) | eBible.org und CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | Aus der KJV+ gezählt |
| Treasury of Scripture Knowledge (TSK), die Parallelstellen | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, aus der Christian Classics Ethereal Library |
| Easton's Bible Dictionary | CrossWire, aus der Christian Classics Ethereal Library |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), mit den Worten Christi in Rot | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Brentons englische Septuaginta (1844), mit den Apokryphen | eBible.org |
| Brentons griechische Septuaginta (1844), mit den Apokryphen | eBible.org |
| Tyndales Bibel (1526–1534) | CrossWire, aus Wikisource |
| Genfer Bibel (1599) | CrossWire |
| Douay-Rheims-Bibel (Challoners Revision) | CrossWire |
| Lateinische Vulgata (Clementina, 1592) | Clementine Vulgate Project |
| Syrisches Neues Testament der Peschitta (1905) | CrossWire |
| Murdocks und Etheridges englische Übersetzungen des Neuen Testaments der Peschitta | CrossWire |
| Ginsburgs hebräische Bibel (1894), und Ginsburg+ Wort für Wort | Ginsburg Hebrew Bible project (Apache-2.0 und GPL-3.0); das Englisch von Ginsburg+ aus WLC+ |
| Miqra nach der Masora (MAM): das hebräische Alte Testament des Codex von Aleppo, und MAM+ Wort für Wort | Hebräisches Wikisource (CC BY-SA); das Englisch von MAM+ aus WLC+ |
| Targum (Aramäisch): Onkelos zur Tora, Jonathan zu den Propheten, die Targume der Schriften | Sefaria: Onkelos von Torat Emet, die Mikraot Gedolot, die Chronik aus Wikisource |
| Targum Pseudo-Jonathan (Aramäisch) | Sefaria, von Torat Emet |
| Targum Pseudo-Jonathan (Englisch): Etheridges Übersetzung (1862) | Sefaria; ein Vers aus seiner Community Translation (CC0) |
| Targum+ und Ps-Jon+: das aramäische Targum und Targum Pseudo-Jonathan Wort für Wort, mit Strong's-Nummern und Englisch. **Nur nichtkommerzielle Nutzung** (CC BY-NC) | Englisch und Nummern aus WLC+ (STEPBible, CC BY), wo ein Wort einem hebräischen entspricht, sonst aus Jastrows Wörterbuch (Digitalisierung von Sefaria, CC BY-NC) |
| LXX-Brenton+: die griechische Septuaginta Wort für Wort, mit den Apokryphen, Strong's-Nummern und Englisch | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: die Clementinische Vulgata Wort für Wort, mit Strong's-Nummern und Englisch. **Nur nichtkommerzielle Nutzung** (CC BY-NC-SA) | Der Tagger von Stanza, trainiert auf der PROIEL-Baumbank (CC BY-NC-SA); Whitaker's WORDS; Nummern aus WLC+, Byz+ und LXX-Brenton+ |
| Peshitta+: die syrische Peschitta Wort für Wort, ihr Englisch und ihre Strong's-Nummern aus dem Griechischen | Byz+ und STEPBible (CC BY), die Übersetzungen von Murdock und Etheridge |
| Griechisches NT: Byzantinischer Mehrheitstext (Byz, 2018) | Robinson und Pierpont |
| Byz+: das byzantinische griechische NT Wort für Wort | Robinson und Pierpont; Englisch von STEPBible (CC BY) |
| Der Westminster Leningrad Codex (WLC), das hebräische Alte Testament, und WLC+ Wort für Wort | Open Scriptures; das Englisch von WLC+ von STEPBible (CC BY) |
| Webster's Bible mit Strong's-Nummern (Webster+) | eBible.org; die Nummern aus der KJV+ übernommen |
| Berean Standard Bible (BSB), mit den Worten Christi in Rot | berean.bible |
| Berean Standard Bible mit Strong's-Nummern (BSB+) | berean.bible, aus ihren Übersetzungstabellen |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, aus der Christian Classics Ethereal Library |
| Adam Clarke's Commentary on the Bible | CrossWire, aus Wikisource |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, aus Wikisource |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, aus Wikisource |
| Spurgeon's Treasury of David (die Psalmen) | CrossWire, aus dem Spurgeon Archive |
| OpenBible.info Cross-References, die Verweise, die Leser als hilfreich bewertet haben | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, aus der Christian Classics Ethereal Library |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, aus der Christian Classics Ethereal Library |
| Bible Places: wo jeder Ort liegt und die Verse, die ihn nennen | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, Ausgabe von Akai Tsurugi (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), ungekürzt | Ausgabe von Eliran Wong |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, aus der Christian Classics Ethereal Library |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: fünfzehn Karten, von den Patriarchen, dem Auszug aus Ägypten und den Stämmen über Davids Königreich, die geteilten Reiche und das assyrische, babylonische und persische Weltreich bis zum Land und Wirken Jesu, den Reisen des Paulus, den sieben Gemeinden und dem Römischen Reich, mit Plänen Jerusalems im Alten Testament und zur Zeit Jesu | Für die App gezeichnet, nach OpenBible.info (CC BY), Geländedaten von NASA und USGS und Natural Earth |
| The Works of Flavius Josephus (Übersetzung von Whiston): sein Leben, die Altertümer, der Jüdische Krieg, Gegen Apion | Christian Classics Ethereal Library |
| Edersheims The Life and Times of Jesus the Messiah | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (Ausgabe von Forbush, 1926) | Project Gutenberg |
| Bunyans The Pilgrim's Progress, beide Teile | Christian Classics Ethereal Library |
| Bruder Lorenz' The Practice of the Presence of God | Christian Classics Ethereal Library |
| Clarence Larkins Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) und Rightly Dividing the Word (1921), mit ihren Schaubildern als Bilder | Die Scans der gedruckten Bücher im Internet Archive |
| E. M. Bounds über das Gebet: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity und The Weapon of Prayer | Christian Classics Ethereal Library |
| Sheldons In His Steps (1896) | Christian Classics Ethereal Library |
| Strongs Systematic Theology (1907), alle drei Bände | Project Gutenberg |

<!-- mac -->
Hat e-Sword X eines davon ebenfalls, können Sie stattdessen dessen Kopie lesen: Wählen Sie auf dem Bildschirm Bibliothek unter [Auch in e-Sword X](app:library#copies) daneben **e-Sword X**. Diese Liste erscheint nur, solange **e-Sword X lesen** eingeschaltet ist.
<!-- /mac -->

## Formate

Die App liest die Mac-Formate von e-Sword X:

| Endung | Was |
|---|---|
| `.bbli` | Bibeln |
| `.cmti` | Kommentare |
| `.dcti` | Wörterbücher |
| `.lexi` | Lexika |
| `.refi` | Nachschlagewerke sowie Karten und Zeittafeln |
| `.devi` | Andachten |

Der Bildschirm Bibliothek gibt Karten und Zeittafeln eine eigene Karte, ebenso den Traktaten des Talmud.

Die Formate von e-Sword für Windows (`.bblx`, `.cmtx` usw.), EPUB und SWORD-Module liest sie nicht. Gibt es ein Modul in beiden Formaten, nehmen Sie das Mac-Format, auch unter Windows: e-Sword für Windows verschlüsselt den Text seiner Module, sodass die App ihn nicht lesen kann.

## Module hinzufügen

<!-- mac -->
- **Aus e-Sword**: Laden Sie sie im Download-Fenster von e-Sword X herunter. Sie landen in dessen Bibliothek, die die App liest.
<!-- /mac -->
- **Von anderswo**: Kopieren Sie die Datei in Ihren Module-Ordner (nicht in einen Unterordner). **In <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) bzw. <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github --> zeigen** auf dem Bildschirm Bibliothek öffnet ihn.

Drücken Sie dann **Neu einlesen**.

Auf einem Handy oder Tablet öffnen Sie ☰ › Library (die Handy-App ist englisch):

- **To download** listet weitere Module auf: Tippen Sie auf die Download-Schaltfläche neben einem.
- **Add from Files** fügt eine Moduldatei hinzu, die Sie auf dem Gerät haben.
- Der Papierkorb neben einem Modul, das Sie heruntergeladen oder hinzugefügt haben, entfernt es.

## Module erstellen

Manche Texte gibt es nicht als e-Sword-Download. Skripte im Quellcode der App (nicht in der App selbst) erstellen sie aus freien Quellen. Sie brauchen Python 3, auf dem Mac oder unter Windows. Legen Sie ein erstelltes Modul in Ihren Module-Ordner, und es erscheint nach **Neu einlesen**. Ihre Verse sind wie die der KJV nummeriert, sodass sie in Vergleich neben ihr in einer Linie stehen.

| Text | Quelle |
|---|---|
| Targum (Englisch), der Babylonische Talmud. Das aramäische Targum und Pseudo-Jonathan sind integriert; erstellen Sie sie nur, wenn Sie stattdessen den zusammengeführten Text von Sefaria möchten | Sefaria |
| Bezas griechisches Neues Testament (1598), und Beza 1598+ Wort für Wort | textus-receptus.com, STEPBible |
| Latin+, Hieronymus' Vulgata Wort für Wort, mit Strong's-Nummern (braucht die Latin Vulgate von e-Sword) | Stanza, Whitaker's WORDS, STEPBible |
| Targum+ und Ps-Jon+, Wort für Wort. Beide sind integriert; erstellen Sie sie nur, wenn Sie sie stattdessen aus dem zusammengeführten Text von Sefaria möchten | Sefaria, Jastrow |
| Peshitta SEDRA: die Peschitta Wort für Wort, mit den syrischen Glossen und der Grammatik von SEDRA | ETCBC, SEDRA |
| Das Rheimser Neue Testament (1582), aus dem gescannten Buch gelesen | Internet Archive |
| Der Textus Receptus des Stephanus (1550), TR 1550+ Wort für Wort, und Greens Modern King James Version in ihrem Text von 1993, als MKJV 1993 (die MKJV von e-Sword ist seine Revision von 1998); jede hat ihre eigenen Unterschiede zur KJV | CrossWire, STEPBible |

Alle sind gemeinfrei oder offen lizenziert, außer einigen Übersetzungen von Sefaria, den Glossen von SEDRA, Jastrows Wörterbuch und dem Textus Receptus, die nur für nichtkommerzielle Nutzung bestimmt sind, sowie der Modern King James Version, die urheberrechtlich geschützt ist. Das persönliche Studium ist erlaubt.

## Lohnende kostenlose Module

Diese sind gemeinfrei. Die mit e-Sword gekennzeichneten stammen aus dem Download-Fenster von e-Sword X; die übrigen gibt es bei [Bible Support](https://www.biblesupport.com) (kostenlose Anmeldung).

**Bibeln**

- Greek NT INT+ (e-Sword): das beste einzelne Werkzeug für das Griechische hinter der KJV und modernen Übersetzungen.
- Greek NT TR+ und WH+ (e-Sword): zwei weitere griechische Texte mit Strong's-Nummern und Grammatik.
- Greek OT+ und Hebrew OT+ (e-Sword): das Alte Testament auf Griechisch und Hebräisch, mit Strong's-Nummern.

**Kommentare**

- Vincent's Word Studies (e-Sword): Anmerkungen zu den griechischen Wörtern, Vers für Vers. Robertson's Word Pictures (e-Sword) ist ähnlich, aber nicht vollständig gemeinfrei: Seine letzten beiden Bände sind in den USA bis 2028 und 2029 urheberrechtlich geschützt.
- Die Cambridge Bible, Bullingers Companion Bible und MacLarens Expositions (e-Sword); Lange und Meyer (Bible Support).

**Bücher und Andachten**

- Die Ante-Nicene Fathers, Calvins Institutio und Schaffs History of the Christian Church (e-Sword).
- Spurgeons Faith's Checkbook und seine Predigten (Bible Support).

- Laden Sie jedes Modul selbst herunter: Die Module von e-Sword dürfen nicht weitergegeben werden, kopieren Sie also nicht die von jemand anderem.
- Für urheberrechtlich geschützte Werke wie moderne Übersetzungen und Kommentare verkauft [eStudySource](https://estudysource.com/) lizenzierte, hochwertige Module.
- Ein Buch, das es nur als EPUB oder reinen Text gibt, muss zuerst in eine `.refi` umgewandelt werden.

## Dank an e-Sword

Rick Meyers verschenkt e-Sword seit 2000, und es hat Gottes Wort, zusammen mit einem Lebenswerk an Kommentaren, Wörterbüchern und Lexika, in die Hände von Millionen gelegt. Diese App liest die Formate von e-Sword X und, falls Sie e-Sword X haben, dessen Bibliothek. Das verdankt sie seiner Arbeit. Danke, Rick.

- e-Sword ist kostenlos, aber es steht uns nicht zu, es weiterzugeben. Seine Lizenz erlaubt nicht, seine Module weiterzugeben; deshalb kopiert die App sie nie, und nichts von e-Sword ist in sie eingebaut.
- Um seine Arbeit zu unterstützen, siehe [e-sword.net](https://www.e-sword.net/support.html).
