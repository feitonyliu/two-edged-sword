<!-- source: library.md 2644b0a6e226 -->

# Könyvtár

<!-- mac -->
Macen az alkalmazás három helyről olvassa a Bibliákat és a könyveket, és soha nem módosítja őket:

| Mappa | Mi |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | Az Ön modulmappája: amit bemásol, és az Ön által készített modulok |
| Az alkalmazáson belül | A beépített modulok (lásd lent) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | Az e-Sword X könyvtára, ha megvan Önnek az e-Sword X |

- Ha egy modul több helyen is megvan, a lista első helyén lévő kerül használatba, kivéve, ha **Az e-Sword X-ben is** alatt az e-Sword X példányát választja.
- Az e-Sword X nem szükséges. Nélküle ezt a mappát kihagyja.
- Ha ki szeretné hagyni az e-Sword X könyvtárát, kapcsolja ki **Az e-Sword X olvasása** lehetőséget a Könyvtár képernyőn.
<!-- /mac -->

<!-- windows -->
Windowson az alkalmazás két helyről olvassa a Bibliákat és a könyveket, és soha nem módosítja őket:

| Mappa | Mi |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | Az Ön modulmappája: amit bemásol, és az Ön által készített modulok |
| Az alkalmazáson belül | A beépített modulok (lásd lent) |

Ha egy modul mindkét helyen megvan, a modulmappájában lévő példány kerül használatba.
<!-- /windows -->

<!-- github -->
**Tartalom:** [A Könyvtár képernyő](#the-library-screen) · [Beépített modulok](#built-in-modules) · [Formátumok](#formats) · [Modulok hozzáadása](#adding-modules) · [Modulok készítése](#building-modules) · [Beszerzésre érdemes ingyenes modulok](#free-modules-worth-having) · [Köszönet az e-Swordnek](#thanks-to-e-sword)
<!-- /github -->

## A Könyvtár képernyő

- Minden modult felsorol, a méretével és a funkcióival. A mellette lévő ⓘ megmutatja a leírását, a felhasználási feltételeit (közkincs, nyílt licenc, nem kereskedelmi vagy személyes használat), és hogy melyik mappából származik. Az alkalmazás által készített moduloknál a munka rövid története is olvasható.
- **A választóban** határozza meg, mely Bibliák jelenjenek meg a Biblia menüben. A menü nyelv szerint csoportosítja őket: elöl az angol, utána a többi nyelv, végül az eredeti nyelvek.
- Itt állíthatja be az alapértelmezett Bibliát, valamint a [kommentárok](app:library#commentaries) és a [szótárak](app:library#dictionaries) sorrendjét.
- Az **Újraszkennelés** észleli az alkalmazás indítása óta hozzáadott modulokat.
- A **Megjelenítés itt: <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac), illetve <!-- /github --><!-- windows -->Fájlkezelő<!-- /windows --><!-- github --> (Windows)<!-- /github -->** megnyitja a modulmappáját.
<!-- mac -->
- **Az e-Sword X olvasása** be- vagy kikapcsolja az e-Sword X könyvtárát.
- [Az e-Sword X-ben is](app:library#copies) felsorolja azokat a modulokat, amelyek az alkalmazásban és az e-Sword X-ben is megvannak, és hogy melyik példány olvasódik be. Alapértelmezés szerint az alkalmazás saját példánya. Az egyes választások melletti ⓘ elmagyarázza őket.
<!-- /mac -->

## Beépített modulok

Az alkalmazás ezeket tartalmazza, így semmi más telepítése nélkül is működik. Mindegyik közkincs, hacsak a táblázat mást nem mond. Minden modul ⓘ gombja megmutatja a közreműködőket.

| Modul | Forrás |
|---|---|
| King James Version (KJV), Krisztus szavaival pirosan | eBible.org és CrossWire |
| King James Version Strong's-számokkal (KJV+) | eBible.org és CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | A KJV+ alapján összeszámolva |
| Treasury of Scripture Knowledge (TSK), a párhuzamos igehelyek | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, a Christian Classics Ethereal Library anyagából |
| Easton's Bible Dictionary | CrossWire, a Christian Classics Ethereal Library anyagából |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), Krisztus szavaival pirosan | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Brenton angol Septuagintája (1844), az apokrif könyvekkel | eBible.org |
| Brenton görög Septuagintája (1844), az apokrif könyvekkel | eBible.org |
| Tyndale Bibliája (1526–1534) | CrossWire, a Wikiforrásból |
| Genfi Biblia (1599) | CrossWire |
| Douay-Rheims Biblia (Challoner átdolgozása) | CrossWire |
| Latin Vulgata (Kelemen-féle, 1592) | Clementine Vulgate Project |
| Szír Pesitta Újszövetség (1905) | CrossWire |
| Murdock és Etheridge angol fordításai a Pesitta Újszövetségből | CrossWire |
| Ginsburg héber Bibliája (1894), és a szóról szóra Ginsburg+ | Ginsburg Hebrew Bible project (Apache-2.0 és GPL-3.0); a Ginsburg+ angol szövege a WLC+-ból |
| Miqra according to the Masorah (MAM): az Aleppói kódex héber Ószövetsége, és a szóról szóra MAM+ | Héber Wikiforrás (CC BY-SA); a MAM+ angol szövege a WLC+-ból |
| Targum (arámi): Onkelosz a Tórához, Jonatán a Prófétákhoz, az Iratok targumai | Sefaria: a Torat Emet Onkelosza, a Mikraot Gedolot, a Wikiforrás Krónikái |
| Targum Pszeudo-Jonatán (arámi) | Sefaria, a Torat Emetből |
| Targum Pszeudo-Jonatán (angol): Etheridge fordítása (1862) | Sefaria; egy ige a Community Translationből (CC0) |
| Targum+ és Ps-Jon+: az arámi Targum és a Targum Pszeudo-Jonatán szóról szóra, Strong's-számokkal és angol szöveggel. **Csak nem kereskedelmi használatra** (CC BY-NC) | Angol szöveg és számok a WLC+-ból (STEPBible, CC BY), ahol egy szó párosítható a héberrel, különben Jastrow szótárából (a Sefaria digitalizálása, CC BY-NC) |
| LXX-Brenton+: a görög Septuaginta szóról szóra, az apokrif könyvekkel, Strong's-számokkal és angol szöveggel | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: a Kelemen-féle Vulgata szóról szóra, Strong's-számokkal és angol szöveggel. **Csak nem kereskedelmi használatra** (CC BY-NC-SA) | A Stanza címkézője, a PROIEL treebanken tanítva (CC BY-NC-SA); Whitaker's WORDS; számok a WLC+, a Byz+ és az LXX-Brenton+ alapján |
| Peshitta+: a szír Pesitta szóról szóra, angol szövege és Strong's-számai a görögből | Byz+ és STEPBible (CC BY), Murdock és Etheridge fordításai |
| Görög Újszövetség: bizánci többségi szöveg (Byz, 2018) | Robinson és Pierpont |
| Byz+: a bizánci görög Újszövetség szóról szóra | Robinson és Pierpont; angol szöveg a STEPBible-ből (CC BY) |
| A Westminster Leningrad Codex (WLC), a héber Ószövetség, és a szóról szóra WLC+ | Open Scriptures; a WLC+ angol szövege a STEPBible-ből (CC BY) |
| Webster's Bible Strong's-számokkal (Webster+) | eBible.org; a számok a KJV+-ból átvéve |
| Berean Standard Bible (BSB), Krisztus szavaival pirosan | berean.bible |
| Berean Standard Bible Strong's-számokkal (BSB+) | berean.bible, a fordítási táblázataiból |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, a Christian Classics Ethereal Library anyagából |
| Adam Clarke's Commentary on the Bible | CrossWire, a Wikiforrásból |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, a Wikiforrásból |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, a Wikiforrásból |
| Spurgeon's Treasury of David (a Zsoltárok) | CrossWire, a Spurgeon Archive anyagából |
| OpenBible.info Cross-References, az olvasók által hasznosnak szavazott hivatkozások | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, a Christian Classics Ethereal Library anyagából |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, a Christian Classics Ethereal Library anyagából |
| Bible Places: hol található az egyes hely, és mely igék említik | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, Akai Tsurugi kiadása (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), rövidítetlen | Eliran Wong kiadása |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, a Christian Classics Ethereal Library anyagából |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: tizenöt térkép, a pátriárkáktól, a kivonulástól és a törzsektől Dávid királyságán, a kettészakadt királyságokon és az asszír, babiloni és perzsa birodalmon át Jézus földjéig és szolgálatáig, Pál útjaiig, a hét gyülekezetig és a Római Birodalomig, Jeruzsálem alaprajzával az ószövetségi időkből és Jézus korából | Az alkalmazáshoz rajzolva, az OpenBible.info (CC BY), a NASA és az USGS domborzati adatai és a Natural Earth alapján |
| Flavius Josephus művei (Whiston fordítása): Önéletrajz, A zsidók története, A zsidó háború, Apión ellen | Christian Classics Ethereal Library |
| Edersheim: The Life and Times of Jesus the Messiah | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (Forbush kiadása, 1926) | Project Gutenberg |
| Bunyan: The Pilgrim's Progress, mindkét rész | Christian Classics Ethereal Library |
| Lőrinc testvér: The Practice of the Presence of God | Christian Classics Ethereal Library |
| Clarence Larkin: Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) és Rightly Dividing the Word (1921), az ábráikkal képként | Az Internet Archive szkennelései a nyomtatott könyvekről |
| E. M. Bounds az imádságról: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity és The Weapon of Prayer | Christian Classics Ethereal Library |
| Sheldon: In His Steps (1896) | Christian Classics Ethereal Library |
| Strong's Systematic Theology (1907), mindhárom kötet | Project Gutenberg |

<!-- mac -->
Ha ezek valamelyike az e-Sword X-ben is megvan, annak a példányát is olvashatja: válassza mellette az **e-Sword X** lehetőséget [Az e-Sword X-ben is](app:library#copies) alatt a Könyvtár képernyőn. Ez a lista csak akkor látható, ha **Az e-Sword X olvasása** be van kapcsolva.
<!-- /mac -->

## Formátumok

Az alkalmazás az e-Sword X Macen használt formátumait olvassa:

| Kiterjesztés | Mi |
|---|---|
| `.bbli` | Bibliák |
| `.cmti` | Kommentárok |
| `.dcti` | Szótárak |
| `.lexi` | Lexikonok |
| `.refi` | Kézikönyvek, valamint térképek és idővonalak |
| `.devi` | Elmélkedések |

A Könyvtár képernyő a térképeknek és idővonalaknak saját kártyát ad, és a Talmud traktátusainak is.

Nem olvassa a Windowsos e-Sword formátumait (`.bblx`, `.cmtx` stb.), sem az EPUB- vagy SWORD-modulokat. Ha egy modul mindkét formátumban elérhető, a Maces változatot szerezze be, Windowson is: a Windowsos e-Sword titkosítja a moduljai szövegét, így az alkalmazás nem tudja olvasni.

## Modulok hozzáadása

<!-- mac -->
- **Az e-Swordből**: töltse le őket az e-Sword X Letöltés ablakában. Az e-Sword X könyvtárába kerülnek, amelyet az alkalmazás olvas.
<!-- /mac -->
- **Máshonnan**: másolja a fájlt a modulmappájába (nem egy almappába). A Könyvtár képernyőn a **Megjelenítés itt: <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac), illetve <!-- /github --><!-- windows -->Fájlkezelő<!-- /windows --><!-- github --> (Windows)<!-- /github -->** megnyitja a mappát.

Ezután nyomja meg az **Újraszkennelés** gombot.

Telefonon vagy táblagépen nyissa meg a ☰ › Könyvtár menüpontot:

- A **Letölthető** további modulokat sorol fel: koppintson a mellettük lévő letöltés gombra.
- A **Hozzáadás a Fájlokból** egy, az eszközén lévő modulfájlt ad hozzá.
- A letöltött vagy hozzáadott modul melletti kuka eltávolítja a modult.

## Modulok készítése

Egyes szövegek nem tölthetők le az e-Swordből. Az alkalmazás forráskódjában (nem magában az alkalmazásban) lévő szkriptek szabad forrásokból készítik el őket. Python 3 kell hozzájuk, Macen vagy Windowson. Tegye az elkészült modult a modulmappájába, és az **Újraszkennelés** után megjelenik. Az igéik a KJV-éhez hasonlóan vannak számozva, így az Összehasonlításban egy vonalban állnak vele.

| Szöveg | Forrás |
|---|---|
| Targum (angol), a babiloni Talmud. Az arámi Targum és a Pszeudo-Jonatán beépített; csak akkor készítse el őket, ha inkább a Sefaria egyesített szövegét szeretné | Sefaria |
| Béza görög Újszövetsége (1598), és a szóról szóra Beza 1598+ | textus-receptus.com, STEPBible |
| Latin+, Jeromos Vulgatája szóról szóra, Strong's-számokkal (az e-Sword Latin Vulgate modulja kell hozzá) | Stanza, Whitaker's WORDS, STEPBible |
| Targum+ és Ps-Jon+, szóról szóra. Mindkettő beépített; csak akkor készítse el őket, ha inkább a Sefaria egyesített szövegéből szeretné | Sefaria, Jastrow |
| Peshitta SEDRA: a Pesitta szóról szóra, a SEDRA szír glosszáival és nyelvtani adataival | ETCBC, SEDRA |
| A Rheimsi Újszövetség (1582), a szkennelt könyvből kiolvasva | Internet Archive |
| Stephanus Textus Receptusa (1550), a szóról szóra TR 1550+, valamint Green Modern King James Versionje az 1993-as szöveggel, MKJV 1993 néven (az e-Sword MKJV-je az 1998-as átdolgozása); mindegyiknek megvannak a saját eltérései a KJV-től | CrossWire, STEPBible |

Mindegyik közkincs vagy nyílt licencű, kivéve néhány Sefaria-fordítást, a SEDRA glosszáit, Jastrow szótárát és a Textus Receptust, amelyek csak nem kereskedelmi használatra szólnak, valamint a Modern King James Versiont, amely szerzői jogvédelem alatt áll. Személyes tanulmányozásra mind használható.

## Beszerzésre érdemes ingyenes modulok

Ezek közkincsek. Az e-Sword jelölésűek az e-Sword X Letöltés ablakából származnak; a többi a [Bible Support](https://www.biblesupport.com) oldalon található (ingyenes regisztrációval).

**Bibliák**

- Greek NT INT+ (e-Sword): a legjobb egyedi eszköz a KJV és a modern fordítások mögött álló görög szöveghez.
- Greek NT TR+ és WH+ (e-Sword): két további görög szöveg Strong's-számokkal és nyelvtani adatokkal.
- Greek OT+ és Hebrew OT+ (e-Sword): az Ószövetség görögül és héberül, Strong's-számokkal.

**Kommentárok**

- Vincent's Word Studies (e-Sword): jegyzetek a görög szavakhoz, igéről igére. A Robertson's Word Pictures (e-Sword) hasonló, de nem teljesen közkincs: az utolsó két kötete az Egyesült Államokban 2028-ig, illetve 2029-ig szerzői jogvédelem alatt áll.
- A Cambridge Bible, Bullinger Companion Bible-je és MacLaren Expositions című műve (e-Sword); Lange és Meyer (Bible Support).

**Könyvek és elmélkedések**

- Az Ante-Nicene Fathers, Kálvin Institutiója és Schaff History of the Christian Church című műve (e-Sword).
- Spurgeon Faith's Checkbook című műve és prédikációi (Bible Support).

- Minden modult saját maga töltsön le: az e-Sword moduljai nem adhatók tovább, ezért ne másolja le másét.
- A szerzői jogvédett művekhez, például a modern fordításokhoz és kommentárokhoz, az [eStudySource](https://estudysource.com/) licencelt, kiváló minőségű modulokat árul.
- Az olyan könyvet, amely csak EPUB- vagy egyszerű szöveges formában létezik, előbb `.refi` formátumra kell alakítani.

## Köszönet az e-Swordnek

Rick Meyers 2000 óta ingyen adja az e-Swordöt, amely milliók kezébe adta Isten Igéjét, egy élet munkájának megfelelő kommentárral, szótárral és lexikonnal együtt. Ez az alkalmazás az e-Sword X formátumait és, ha megvan Önnek az e-Sword X, annak könyvtárát olvassa. Ezt az ő munkájának köszönheti. Köszönjük, Rick.

- Az e-Sword ingyenes, de nem a mienk, hogy továbbadjuk. A licence nem engedi a moduljai továbbadását, ezért az alkalmazás soha nem másolja le őket, és semmi sincs beépítve belé az e-Swordből.
- Ha támogatni szeretné a munkáját, látogasson el az [e-sword.net](https://www.e-sword.net/support.html) oldalra.
