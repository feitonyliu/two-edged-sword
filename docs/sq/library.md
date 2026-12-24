<!-- source: library.md 2644b0a6e226 -->

# Biblioteka

<!-- mac -->
Në Mac, aplikacioni lexon Bibla dhe libra nga tre vende, dhe nuk i ndryshon kurrë:

| Dosja | Çfarë |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | Dosja juaj e moduleve: çfarë kopjoni në të, dhe modulet që ndërtoni |
| Brenda aplikacionit | Modulet e integruara (më poshtë) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | Biblioteka e e-Sword X, nëse keni e-Sword X |

- Kur më shumë se një vend ka të njëjtin modul, përdoret i pari në këtë listë, përveç nëse zgjidhni kopjen e e-Sword X nën **Edhe në e-Sword X**.
- e-Sword X nuk është i nevojshëm. Pa të, ajo dosje anashkalohet.
- Për ta lënë jashtë bibliotekën e e-Sword X, fikni **Lexo me e-Sword X** në ekranin Biblioteka.
<!-- /mac -->

<!-- windows -->
Në Windows, aplikacioni lexon Bibla dhe libra nga dy vende, dhe nuk i ndryshon kurrë:

| Dosja | Çfarë |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | Dosja juaj e moduleve: çfarë kopjoni në të, dhe modulet që ndërtoni |
| Brenda aplikacionit | Modulet e integruara (më poshtë) |

Kur të dyja kanë të njëjtin modul, përdoret kopja e dosjes suaj të moduleve.
<!-- /windows -->

<!-- github -->
**Përmbajtja:** [Ekrani Biblioteka](#the-library-screen) · [Modulet e integruara](#built-in-modules) · [Formatet](#formats) · [Shtimi i moduleve](#adding-modules) · [Ndërtimi i moduleve](#building-modules) · [Module falas që ia vlen t'i keni](#free-modules-worth-having) · [Falënderim për e-Sword](#thanks-to-e-sword)
<!-- /github -->

## Ekrani Biblioteka

- Rendit çdo modul, me madhësinë dhe veçoritë e tij. ⓘ pranë njërit tregon përshkrimin e tij, kushtet e tij (domen publik, licencë e hapur, përdorim jokomercial ose personal) dhe nga cila dosje erdhi. Modulet që ndërton aplikacioni kanë edhe një histori të shkurtër të punës.
- **Në përzgjedhës** zgjedh cilat Bibla shfaqen në menunë e Biblës. Menuja i grupon sipas gjuhës: së pari anglisht, pastaj gjuhët e tjera, pastaj gjuhët origjinale.
- Caktoni Biblën e parazgjedhur, dhe radhën e [komenteve](app:library#commentaries) dhe të [fjalorëve](app:library#dictionaries).
- **Riskano** merr modulet e shtuara që kur u hap aplikacioni.
- **Shfaq në <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) ose <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** hap dosjen tuaj të moduleve.
<!-- mac -->
- **Lexo me e-Sword X** e ndez ose e fik bibliotekën e e-Sword X.
- [Edhe në e-Sword X](app:library#copies) rendit modulet që i kanë si aplikacioni ashtu edhe e-Sword X, dhe cila kopje lexohet për secilin. Kopja e vetë aplikacionit është e parazgjedhura. ⓘ pranë çdo zgjedhjeje e shpjegon atë.
<!-- /mac -->

## Modulet e integruara

Aplikacioni vjen me këto, ndaj punon pa pasur gjë tjetër të instaluar. Të gjitha janë në domenin publik, përveç kur tabela thotë ndryshe. ⓘ e çdo moduli tregon autorët dhe burimet.

| Moduli | Burimi |
|---|---|
| King James Version (KJV), me fjalët e Krishtit me të kuqe | eBible.org dhe CrossWire |
| King James Version me numrat e Strong's (KJV+) | eBible.org dhe CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | E numëruar nga KJV+ |
| Treasury of Scripture Knowledge (TSK), referencat e kryqëzuara | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, nga Christian Classics Ethereal Library |
| Easton's Bible Dictionary | CrossWire, nga Christian Classics Ethereal Library |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), me fjalët e Krishtit me të kuqe | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Septuaginta angleze e Brenton (1844), me librat apokrifë | eBible.org |
| Septuaginta greke e Brenton (1844), me librat apokrifë | eBible.org |
| Bibla e Tyndale (1526–1534) | CrossWire, nga Wikisource |
| Bibla e Gjenevës (1599) | CrossWire |
| Bibla Douay-Rheims (rishikimi i Challoner) | CrossWire |
| Vulgata latine (Klementina, 1592) | Clementine Vulgate Project |
| Dhiata e Re Peshitta siriake (1905) | CrossWire |
| Përkthimet angleze të Murdock dhe Etheridge të Dhiatës së Re Peshitta | CrossWire |
| Bibla hebraike e Ginsburg (1894), dhe Ginsburg+ fjalë për fjalë | Projekti Ginsburg Hebrew Bible (Apache-2.0 dhe GPL-3.0); anglishtja e Ginsburg+ nga WLC+ |
| Miqra sipas Masorës (MAM): Dhiata e Vjetër hebraisht e Kodikut të Alepos, dhe MAM+ fjalë për fjalë | Wikisource hebraike (CC BY-SA); anglishtja e MAM+ nga WLC+ |
| Targum (aramaisht): Onkelos për Torën, Jonathan për Profetët, Targumet e Shkrimeve | Sefaria: Onkelos i Torat Emet, Mikraot Gedolot, Kronikat e Wikisource |
| Targum Pseudo-Jonathan (aramaisht) | Sefaria, nga Torat Emet |
| Targum Pseudo-Jonathan (anglisht): përkthimi i Etheridge (1862) | Sefaria; një varg nga Community Translation e saj (CC0) |
| Targum+ dhe Ps-Jon+: Targumi aramaisht dhe Targum Pseudo-Jonathan fjalë për fjalë, me numrat e Strong's dhe anglisht. **Vetëm për përdorim jokomercial** (CC BY-NC) | Anglishtja dhe numrat nga WLC+ (STEPBible, CC BY) kur një fjalë përputhet me hebraishten, përndryshe nga fjalori i Jastrow (dixhitalizimi i Sefaria, CC BY-NC) |
| LXX-Brenton+: Septuaginta greke fjalë për fjalë, me librat apokrifë, numrat e Strong's dhe anglisht | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: Vulgata Klementine fjalë për fjalë, me numrat e Strong's dhe anglisht. **Vetëm për përdorim jokomercial** (CC BY-NC-SA) | Etiketuesi i Stanza, i trajnuar mbi treebank-un PROIEL (CC BY-NC-SA); WORDS i Whitaker; numrat nga WLC+, Byz+ dhe LXX-Brenton+ |
| Peshitta+: Peshitta siriake fjalë për fjalë, anglishtja dhe numrat e Strong's nga greqishtja | Byz+ dhe STEPBible (CC BY), përkthimet e Murdock dhe Etheridge |
| Greek NT: Teksti bizantin i shumicës (Byz, 2018) | Robinson dhe Pierpont |
| Byz+: Dhiata e Re greqisht bizantine fjalë për fjalë | Robinson dhe Pierpont; anglishtja nga STEPBible (CC BY) |
| Kodiku i Leningradit i Westminster (WLC), Dhiata e Vjetër hebraisht, dhe WLC+ fjalë për fjalë | Open Scriptures; anglishtja e WLC+ nga STEPBible (CC BY) |
| Webster's Bible me numrat e Strong's (Webster+) | eBible.org; numrat të marrë nga KJV+ |
| Berean Standard Bible (BSB), me fjalët e Krishtit me të kuqe | berean.bible |
| Berean Standard Bible me numrat e Strong's (BSB+) | berean.bible, nga tabelat e saj të përkthimit |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, nga Christian Classics Ethereal Library |
| Adam Clarke's Commentary on the Bible | CrossWire, nga Wikisource |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, nga Wikisource |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, nga Wikisource |
| Spurgeon's Treasury of David (Psalmet) | CrossWire, nga Spurgeon Archive |
| OpenBible.info Cross-References, lidhjet që lexuesit i votuan si të dobishme | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, nga Christian Classics Ethereal Library |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, nga Christian Classics Ethereal Library |
| Bible Places: ku ndodhet çdo vend, dhe vargjet që e përmendin | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, botimi i Akai Tsurugi (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), i plotë | Botimi i Eliran Wong |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, nga Christian Classics Ethereal Library |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: pesëmbëdhjetë harta, nga patriarkët, Eksodi dhe fiset, përmes mbretërisë së Davidit, mbretërive të ndara dhe perandorive asiriane, babilonase dhe persiane, deri te vendi dhe shërbesa e Jezusit, udhëtimet e Palit, shtatë kishat dhe Perandoria Romake, me planimetri të Jeruzalemit në Dhiatën e Vjetër dhe në ditët e Jezusit | Vizatuar për aplikacionin, nga OpenBible.info (CC BY), relievi i NASA-s dhe USGS, dhe Natural Earth |
| Veprat e Jozef Flavit (përkthimi i Whiston): Jeta e tij, Antikitetet, Luftërat e Judenjve, Kundër Apionit | Christian Classics Ethereal Library |
| The Life and Times of Jesus the Messiah e Edersheim | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (botimi i Forbush, 1926) | Project Gutenberg |
| The Pilgrim's Progress e Bunyan, të dyja pjesët | Christian Classics Ethereal Library |
| The Practice of the Presence of God e Vëllait Lawrence | Christian Classics Ethereal Library |
| Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) dhe Rightly Dividing the Word (1921) të Clarence Larkin, me skemat e tyre si figura | Skanimet e librave të shtypur nga Internet Archive |
| E. M. Bounds për lutjen: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity dhe The Weapon of Prayer | Christian Classics Ethereal Library |
| In His Steps e Sheldon (1896) | Christian Classics Ethereal Library |
| Systematic Theology e Strong (1907), të tre vëllimet | Project Gutenberg |

<!-- mac -->
Nëse e-Sword X ka edhe ai një nga këto, mund të lexoni kopjen e tij: zgjidhni **e-Sword X** pranë tij nën [Edhe në e-Sword X](app:library#copies) në ekranin Biblioteka. Ajo listë shfaqet vetëm kur **Lexo me e-Sword X** është i ndezur.
<!-- /mac -->

## Formatet

Aplikacioni lexon formatet e e-Sword X për Mac:

| Prapashtesa | Çfarë |
|---|---|
| `.bbli` | Bibla |
| `.cmti` | Komente |
| `.dcti` | Fjalorë |
| `.lexi` | Leksikone |
| `.refi` | Libra referues, dhe harta e kronologji |
| `.devi` | Meditime |

Ekrani Biblioteka u jep hartave dhe kronologjive një kartë më vete, dhe po ashtu traktateve të Talmudit.

Nuk lexon formatet e e-Sword për Windows (`.bblx`, `.cmtx` e kështu me radhë), EPUB ose module SWORD. Kur një modul vjen në të dy formatet, merrni atë për Mac, edhe në Windows: e-Sword për Windows e enkripton tekstin e moduleve të veta, ndaj aplikacioni nuk mund ta lexojë.

## Shtimi i moduleve

<!-- mac -->
- **Nga e-Sword**: shkarkojini te dritarja Download e e-Sword X. Ato shkojnë në bibliotekën e tij, të cilën e lexon aplikacioni.
<!-- /mac -->
- **Nga vende të tjera**: kopjoni skedarin në dosjen tuaj të moduleve (jo në një nëndosje). **Shfaq në <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) ose <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** në ekranin Biblioteka e hap atë.

Pastaj shtypni **Riskano**.

Në telefon ose tablet, hapni ☰ › Biblioteka:

- **Për t'u shkarkuar** rendit më shumë module: prekni butonin e shkarkimit pranë njërit.
- **Shto nga Files** shton një skedar moduli që keni në pajisje.
- Koshi pranë një moduli që keni shkarkuar ose shtuar e heq atë.

## Ndërtimi i moduleve

Disa tekste nuk janë shkarkime të e-Sword. Skriptet në kodin burimor të aplikacionit (jo në vetë aplikacionin) i ndërtojnë nga burime falas. Ato kërkojnë Python 3, në Mac ose në Windows. Vendosni një modul të ndërtuar në dosjen tuaj të moduleve dhe ai shfaqet pas **Riskano**. Vargjet e tyre numërohen si ato të KJV, ndaj rreshtohen pranë saj te Krahaso.

| Teksti | Burimi |
|---|---|
| Targum (anglisht), Talmudi babilonas. Targumi aramaisht dhe Pseudo-Jonathan janë të integruar; ndërtojini vetëm nëse doni në vend të tyre tekstin e bashkuar të Sefaria | Sefaria |
| Dhiata e Re greqisht e Bezës (1598), dhe Beza 1598+ fjalë për fjalë | textus-receptus.com, STEPBible |
| Latin+, Vulgata e Jeronimit fjalë për fjalë, me numrat e Strong's (kërkon Latin Vulgate të e-Sword) | Stanza, WORDS i Whitaker, STEPBible |
| Targum+ dhe Ps-Jon+, fjalë për fjalë. Të dy janë të integruar; ndërtojini vetëm nëse i doni nga teksti i bashkuar i Sefaria | Sefaria, Jastrow |
| Peshitta SEDRA: Peshitta fjalë për fjalë, me shpjegimet siriake dhe gramatikën e SEDRA | ETCBC, SEDRA |
| Dhiata e Re e Rheims (1582), e lexuar nga libri i skanuar | Internet Archive |
| Textus Receptus i Stephanus (1550), TR 1550+ fjalë për fjalë, dhe Modern King James Version e Green në tekstin e vitit 1993, si MKJV 1993 (MKJV e e-Sword është rishikimi i tij i vitit 1998); secili ka ndryshimet e veta nga KJV | CrossWire, STEPBible |

Të gjitha janë në domenin publik ose me licencë të hapur, përveç disa përkthimeve të Sefaria, shpjegimeve të SEDRA, fjalorit të Jastrow dhe Textus Receptus, që janë vetëm për përdorim jokomercial, dhe Modern King James Version, që ka të drejta autori. Për studim personal nuk ka problem.

## Module falas që ia vlen t'i keni

Këto janë në domenin publik. Ato të shënuara e-Sword vijnë nga dritarja Download e e-Sword X; të tjerat janë te [Bible Support](https://www.biblesupport.com) (identifikim falas).

**Biblat**

- Greek NT INT+ (e-Sword): mjeti më i mirë më vete për greqishten pas KJV dhe versioneve moderne.
- Greek NT TR+ dhe WH+ (e-Sword): dy tekste të tjera greke me numrat e Strong's dhe gramatikë.
- Greek OT+ dhe Hebrew OT+ (e-Sword): Dhiata e Vjetër greqisht dhe hebraisht, me numrat e Strong's.

**Komentet**

- Vincent's Word Studies (e-Sword): shënime për fjalët greke, varg pas vargu. Robertson's Word Pictures (e-Sword) është i ngjashëm, por jo i gjithi në domenin publik: dy vëllimet e fundit kanë të drejta autori në SHBA deri në 2028 dhe 2029.
- The Cambridge Bible, Companion Bible e Bullinger dhe Expositions e MacLaren (e-Sword); Lange dhe Meyer (Bible Support).

**Librat dhe meditimet**

- The Ante-Nicene Fathers, Institutes e Kalvinit dhe History of the Christian Church e Schaff (e-Sword).
- Faith's Checkbook e Spurgeon dhe predikimet e tij (Bible Support).

- Shkarkojeni vetë çdo modul: modulet e e-Sword nuk lejohet t'u jepen të tjerëve, ndaj mos kopjoni ato të dikujt tjetër.
- Për vepra me të drejta autori, si përkthimet dhe komentet moderne, [eStudySource](https://estudysource.com/) shet module me licencë dhe me cilësi të lartë.
- Një libër që ekziston vetëm si EPUB ose tekst i thjeshtë duhet konvertuar së pari në `.refi`.

## Falënderim për e-Sword

Rick Meyers e ka dhënë e-Sword falas që nga viti 2000, dhe ai ua ka vënë në duar miliona njerëzve fjalën e Perëndisë, bashkë me komente, fjalorë dhe leksikone të një jete të tërë. Ky aplikacion lexon formatet e e-Sword X dhe, nëse keni e-Sword X, bibliotekën e tij. Këtë ia detyron punës së tij. Faleminderit, Rick.

- e-Sword është falas, por nuk na takon ne ta ndajmë. Licenca e tij nuk lejon që modulet e tij t'u jepen të tjerëve, ndaj aplikacioni nuk i kopjon kurrë, dhe asgjë nga e-Sword nuk është e integruar në të.
- Për ta mbështetur punën e tij, shihni [e-sword.net](https://www.e-sword.net/support.html).
