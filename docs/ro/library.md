<!-- source: library.md 2644b0a6e226 -->

# Bibliotecă

<!-- mac -->
Pe Mac, aplicația citește Biblii și cărți din trei locuri și nu le modifică niciodată:

| Dosar | Ce conține |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | Dosarul de module: ce copiați în el și modulele pe care le construiți |
| În aplicație | Modulele încorporate (mai jos) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | Biblioteca e-Sword X, dacă aveți e-Sword X |

- Când un modul se află în mai multe locuri, se folosește primul din această listă, cu excepția cazului în care alegeți copia din e-Sword X la **Și în e-Sword X**.
- e-Sword X nu este necesar. Fără el, acel dosar este omis.
- Pentru a lăsa deoparte biblioteca e-Sword X, dezactivați **Citește din e-Sword X** pe ecranul Bibliotecă.
<!-- /mac -->

<!-- windows -->
Pe Windows, aplicația citește Biblii și cărți din două locuri și nu le modifică niciodată:

| Dosar | Ce conține |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | Dosarul de module: ce copiați în el și modulele pe care le construiți |
| În aplicație | Modulele încorporate (mai jos) |

Când un modul se află în ambele locuri, se folosește copia din dosarul de module.
<!-- /windows -->

<!-- github -->
**Cuprins:** [Ecranul Bibliotecă](#the-library-screen) · [Module încorporate](#built-in-modules) · [Formate](#formats) · [Adăugarea modulelor](#adding-modules) · [Construirea modulelor](#building-modules) · [Module gratuite care merită avute](#free-modules-worth-having) · [Mulțumiri pentru e-Sword](#thanks-to-e-sword)
<!-- /github -->

## Ecranul Bibliotecă

- Enumeră fiecare modul, cu mărimea și caracteristicile lui. ⓘ de lângă unul arată descrierea, condițiile lui (domeniu public, licență deschisă, uz necomercial sau personal) și din ce dosar provine. Modulele pe care le construiește aplicația au și un scurt istoric al lucrării.
- **În selector** alege ce Biblii apar în meniul Bibliei. Meniul le grupează după limbă: întâi engleza, apoi alte limbi, apoi limbile originale.
- Stabiliți Biblia implicită și ordinea [comentariilor](app:library#commentaries) și a [dicționarelor](app:library#dictionaries).
- **Rescanare** preia modulele adăugate de la pornirea aplicației.
- **Arată în <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) sau <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** deschide dosarul de module.
<!-- mac -->
- **Citește din e-Sword X** activează sau dezactivează biblioteca e-Sword X.
- [Și în e-Sword X](app:library#copies) enumeră modulele pe care le au atât aplicația, cât și e-Sword X, și ce copie este citită pentru fiecare. Copia proprie a aplicației este cea implicită. ⓘ de lângă fiecare opțiune o explică.
<!-- /mac -->

## Module încorporate

Aplicația vine cu acestea, așa că funcționează fără să instalați nimic altceva. Toate sunt în domeniul public, dacă tabelul nu spune altfel. ⓘ-ul fiecărui modul arată mulțumirile.

| Modul | Sursă |
|---|---|
| King James Version (KJV), cu cuvintele lui Hristos cu roșu | eBible.org și CrossWire |
| King James Version cu numere Strong (KJV+) | eBible.org și CrossWire |
| Dicționarele ebraic și grecesc ale lui Strong | Open Scriptures |
| King James Concordance (KJC) | Numărată din KJV+ |
| Treasury of Scripture Knowledge (TSK), trimiterile | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, din Christian Classics Ethereal Library |
| Easton's Bible Dictionary | CrossWire, din Christian Classics Ethereal Library |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), cu cuvintele lui Hristos cu roșu | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Septuaginta engleză a lui Brenton (1844), cu Apocrifele | eBible.org |
| Septuaginta greacă a lui Brenton (1844), cu Apocrifele | eBible.org |
| Biblia lui Tyndale (1526–1534) | CrossWire, din Wikisource |
| Geneva Bible (1599) | CrossWire |
| Douay-Rheims Bible (revizuirea lui Challoner) | CrossWire |
| Vulgata latină (Clementina, 1592) | Clementine Vulgate Project |
| Noul Testament Peshitta siriac (1905) | CrossWire |
| Traducerile englezești ale lui Murdock și Etheridge ale Noului Testament Peshitta | CrossWire |
| Biblia ebraică a lui Ginsburg (1894) și Ginsburg+ cuvânt cu cuvânt | Proiectul Ginsburg Hebrew Bible (Apache-2.0 și GPL-3.0); engleza din Ginsburg+ provine din WLC+ |
| Miqra după Masora (MAM): Vechiul Testament ebraic al Codexului din Alep și MAM+ cuvânt cu cuvânt | Wikisource ebraic (CC BY-SA); engleza din MAM+ provine din WLC+ |
| Targum (aramaică): Onkelos la Tora, Ionatan la Profeți, Targumurile Scrierilor | Sefaria: Onkelos din Torat Emet, Mikraot Gedolot, Cronicile din Wikisource |
| Targum Pseudo-Ionatan (aramaică) | Sefaria, din Torat Emet |
| Targum Pseudo-Ionatan (engleză): traducerea lui Etheridge (1862) | Sefaria; un verset din Community Translation (CC0) |
| Targum+ și Ps-Jon+: Targumul aramaic și Targum Pseudo-Ionatan cuvânt cu cuvânt, cu numere Strong și engleză. **Numai pentru uz necomercial** (CC BY-NC) | Engleza și numerele din WLC+ (STEPBible, CC BY) acolo unde un cuvânt corespunde textului ebraic, altfel din dicționarul lui Jastrow (digitizarea Sefaria, CC BY-NC) |
| LXX-Brenton+: Septuaginta greacă cuvânt cu cuvânt, cu Apocrifele, numere Strong și engleză | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: Vulgata Clementina cuvânt cu cuvânt, cu numere Strong și engleză. **Numai pentru uz necomercial** (CC BY-NC-SA) | Etichetatorul Stanza, antrenat pe treebank-ul PROIEL (CC BY-NC-SA); WORDS de Whitaker; numerele din WLC+, Byz+ și LXX-Brenton+ |
| Peshitta+: Peshitta siriacă cuvânt cu cuvânt, cu engleza și numerele Strong din textul grecesc | Byz+ și STEPBible (CC BY), traducerile lui Murdock și Etheridge |
| Greek NT: Textul Majoritar Bizantin (Byz, 2018) | Robinson și Pierpont |
| Byz+: Noul Testament grecesc bizantin cuvânt cu cuvânt | Robinson și Pierpont; engleza de la STEPBible (CC BY) |
| Codexul Westminster Leningrad (WLC), Vechiul Testament ebraic, și WLC+ cuvânt cu cuvânt | Open Scriptures; engleza din WLC+ de la STEPBible (CC BY) |
| Webster's Bible cu numere Strong (Webster+) | eBible.org; numerele preluate din KJV+ |
| Berean Standard Bible (BSB), cu cuvintele lui Hristos cu roșu | berean.bible |
| Berean Standard Bible cu numere Strong (BSB+) | berean.bible, din tabelele ei de traducere |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, din Christian Classics Ethereal Library |
| Adam Clarke's Commentary on the Bible | CrossWire, din Wikisource |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, din Wikisource |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, din Wikisource |
| Spurgeon's Treasury of David (Psalmii) | CrossWire, din Spurgeon Archive |
| OpenBible.info Cross-References, legăturile pe care cititorii le-au votat ca utile | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, din Christian Classics Ethereal Library |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, din Christian Classics Ethereal Library |
| Bible Places: unde se află fiecare loc și versetele care îl numesc | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, ediția lui Akai Tsurugi (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), integral | Ediția lui Eliran Wong |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, din Christian Classics Ethereal Library |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: cincisprezece hărți, de la patriarhi, Exod și seminții, prin regatul lui David, regatele divizate și imperiile asirian, babilonian și persan, până la țara și lucrarea lui Isus, călătoriile lui Pavel, cele șapte biserici și Imperiul Roman, cu planuri ale Ierusalimului în Vechiul Testament și pe vremea lui Isus | Desenate pentru aplicație, din OpenBible.info (CC BY), relieful NASA și USGS și Natural Earth |
| The Works of Flavius Josephus (traducerea lui Whiston): Viața, Antichitățile, Războaiele iudeilor, Împotriva lui Apion | Christian Classics Ethereal Library |
| The Life and Times of Jesus the Messiah de Edersheim | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (ediția lui Forbush, 1926) | Project Gutenberg |
| The Pilgrim's Progress de Bunyan, ambele părți | Christian Classics Ethereal Library |
| The Practice of the Presence of God de Fratele Lawrence | Christian Classics Ethereal Library |
| De Clarence Larkin: Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) și Rightly Dividing the Word (1921), cu diagramele lor ca imagini | Scanările cărților tipărite de la Internet Archive |
| E. M. Bounds despre rugăciune: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity și The Weapon of Prayer | Christian Classics Ethereal Library |
| In His Steps de Sheldon (1896) | Christian Classics Ethereal Library |
| Systematic Theology de Strong (1907), toate cele trei volume | Project Gutenberg |

<!-- mac -->
Dacă e-Sword X are și el unul dintre acestea, puteți citi în schimb copia lui: alegeți **e-Sword X** lângă el la [Și în e-Sword X](app:library#copies) pe ecranul Bibliotecă. Lista apare numai cât timp **Citește din e-Sword X** este activat.
<!-- /mac -->

## Formate

Aplicația citește formatele Mac ale e-Sword X:

| Extensie | Ce conține |
|---|---|
| `.bbli` | Biblii |
| `.cmti` | Comentarii |
| `.dcti` | Dicționare |
| `.lexi` | Lexicoane |
| `.refi` | Cărți de referință, hărți și cronologii |
| `.devi` | Devoționale |

Ecranul Bibliotecă dă hărților și cronologiilor o fișă proprie, la fel și tratatelor Talmudului.

Nu citește formatele e-Sword pentru Windows (`.bblx`, `.cmtx` și așa mai departe), EPUB sau module SWORD. Când un modul există în ambele formate, luați-l pe cel pentru Mac, și pe Windows: e-Sword pentru Windows criptează textul modulelor, așa că aplicația nu îl poate citi.

## Adăugarea modulelor

<!-- mac -->
- **Din e-Sword**: descărcați-le în fereastra Download a e-Sword X. Ajung în biblioteca lui, pe care aplicația o citește.
<!-- /mac -->
- **Din alte surse**: copiați fișierul în dosarul de module (nu într-un subdosar). **Arată în <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) sau <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** de pe ecranul Bibliotecă îl deschide.

Apoi apăsați **Rescanare**.

Pe telefon sau tabletă, deschideți ☰ › Bibliotecă:

- **De descărcat** enumeră alte module: atingeți butonul de descărcare de lângă unul.
- **Adaugă din Fișiere** adaugă un fișier de modul pe care îl aveți pe dispozitiv.
- Coșul de lângă un modul descărcat sau adăugat îl elimină.

## Construirea modulelor

Unele texte nu sunt descărcări e-Sword. Scripturi din codul sursă al aplicației (nu din aplicația însăși) le construiesc din surse gratuite. Au nevoie de Python 3, pe Mac sau pe Windows. Puneți un modul construit în dosarul de module și apare după **Rescanare**. Versetele lor sunt numerotate ca ale KJV, așa că se aliniază lângă ea în Comparare.

| Text | Sursă |
|---|---|
| Targum (engleză), Talmudul babilonian. Targumul aramaic și Pseudo-Ionatan sunt încorporate; construiți-le numai dacă doriți în schimb textul combinat de la Sefaria | Sefaria |
| Noul Testament grecesc al lui Beza (1598) și Beza 1598+ cuvânt cu cuvânt | textus-receptus.com, STEPBible |
| Latin+, Vulgata lui Ieronim cuvânt cu cuvânt, cu numere Strong (necesită Latin Vulgate din e-Sword) | Stanza, WORDS de Whitaker, STEPBible |
| Targum+ și Ps-Jon+, cuvânt cu cuvânt. Ambele sunt încorporate; construiți-le numai dacă le doriți în schimb din textul combinat de la Sefaria | Sefaria, Jastrow |
| Peshitta SEDRA: Peshitta cuvânt cu cuvânt, cu glosele și gramatica siriacă de la SEDRA | ETCBC, SEDRA |
| Noul Testament de la Reims (1582), citit din cartea scanată | Internet Archive |
| Textus Receptus al lui Stephanus (1550), TR 1550+ cuvânt cu cuvânt și Modern King James Version a lui Green în textul din 1993, ca MKJV 1993 (MKJV din e-Sword este revizuirea lui din 1998); fiecare are propriile diferențe față de KJV | CrossWire, STEPBible |

Toate sunt în domeniul public sau cu licență deschisă, cu excepția unor traduceri Sefaria, a gloselor SEDRA, a dicționarului lui Jastrow și a Textus Receptus, care sunt numai pentru uz necomercial, și a Modern King James Version, care este protejată de drepturi de autor. Studiul personal este permis.

## Module gratuite care merită avute

Acestea sunt în domeniul public. Cele marcate cu e-Sword provin din fereastra Download a e-Sword X; restul sunt pe [Bible Support](https://www.biblesupport.com) (autentificare gratuită).

**Biblii**

- Greek NT INT+ (e-Sword): cel mai bun instrument pentru textul grecesc din spatele KJV și al versiunilor moderne.
- Greek NT TR+ și WH+ (e-Sword): încă două texte grecești cu numere Strong și gramatică.
- Greek OT+ și Hebrew OT+ (e-Sword): Vechiul Testament în greacă și ebraică, cu numere Strong.

**Comentarii**

- Vincent's Word Studies (e-Sword): note despre cuvintele grecești, verset cu verset. Word Pictures de Robertson (e-Sword) este asemănător, dar nu în întregime în domeniul public: ultimele două volume sunt protejate de drepturi de autor în SUA până în 2028 și 2029.
- Cambridge Bible, Companion Bible de Bullinger și Expositions de MacLaren (e-Sword); Lange și Meyer (Bible Support).

**Cărți și devoționale**

- Părinții antiniceeni (Ante-Nicene Fathers), Institutele lui Calvin și History of the Christian Church de Schaff (e-Sword).
- Faith's Checkbook de Spurgeon și predicile lui (Bible Support).

- Descărcați singur fiecare modul: modulele e-Sword nu pot fi transmise mai departe, așa că nu copiați modulele altcuiva.
- Pentru lucrările protejate de drepturi de autor, cum ar fi traducerile și comentariile moderne, [eStudySource](https://estudysource.com/) vinde module licențiate, de înaltă calitate.
- O carte care există numai ca EPUB sau text simplu trebuie mai întâi convertită în `.refi`.

## Mulțumiri pentru e-Sword

Rick Meyers oferă e-Sword gratuit din 2000, iar acesta a pus Cuvântul lui Dumnezeu, împreună cu o viață întreagă de comentarii, dicționare și lexicoane, în mâinile a milioane de oameni. Această aplicație citește formatele e-Sword X și, dacă aveți e-Sword X, biblioteca lui. Aceasta îi datorează muncii lui. Vă mulțumim, Rick.

- e-Sword este gratuit, dar nu este al nostru ca să-l distribuim. Licența lui nu permite transmiterea mai departe a modulelor, așa că aplicația nu le copiază niciodată și nimic din e-Sword nu este încorporat în ea.
- Pentru a-i sprijini munca, vedeți [e-sword.net](https://www.e-sword.net/support.html).
