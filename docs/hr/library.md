<!-- source: library.md 2644b0a6e226 -->

# Knjižnica

<!-- mac -->
Na Macu aplikacija čita Biblije i knjige s tri mjesta i nikad ih ne mijenja:

| Mapa | Što |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | Tvoja mapa modula: ono što u nju kopiraš i moduli koje izradiš |
| Unutar aplikacije | Ugrađeni moduli (niže) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | Knjižnica e-Sword X, ako imaš e-Sword X |

- Kad modul postoji na više mjesta, koristi se prvo s ovog popisa, osim ako pod **I u e-Sword X** odabereš kopiju iz e-Sword X.
- e-Sword X nije potreban. Bez njega se ta mapa preskače.
- Da izostaviš knjižnicu e-Sword X, isključi **Čitaj e-Sword X** na zaslonu Knjižnica.
<!-- /mac -->

<!-- windows -->
Na Windowsima aplikacija čita Biblije i knjige s dva mjesta i nikad ih ne mijenja:

| Mapa | Što |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | Tvoja mapa modula: ono što u nju kopiraš i moduli koje izradiš |
| Unutar aplikacije | Ugrađeni moduli (niže) |

Kad modul postoji na oba mjesta, koristi se kopija iz tvoje mape modula.
<!-- /windows -->

<!-- github -->
**Sadržaj:** [Zaslon Knjižnica](#the-library-screen) · [Ugrađeni moduli](#built-in-modules) · [Formati](#formats) · [Dodavanje modula](#adding-modules) · [Izrada modula](#building-modules) · [Besplatni moduli koje vrijedi imati](#free-modules-worth-having) · [Hvala e-Swordu](#thanks-to-e-sword)
<!-- /github -->

## Zaslon Knjižnica

- Navodi svaki modul, s njegovom veličinom i značajkama. ⓘ pokraj modula prikazuje njegov opis, uvjete (javno dobro, otvorena licenca, nekomercijalna ili osobna uporaba) i iz koje je mape došao. Moduli koje aplikacija izrađuje imaju i kratku povijest djela.
- **U izboru** određuje koje se Biblije pojavljuju u izborniku Biblije. Izbornik ih grupira po jeziku: najprije engleski, zatim drugi jezici, zatim izvorni jezici.
- Postavi zadanu Bibliju i redoslijed [komentara](app:library#commentaries) i [rječnika](app:library#dictionaries).
- **Ponovno skeniraj** učitava module dodane nakon pokretanja aplikacije.
- **Prikaži u <!-- mac -->Finderu<!-- /mac --><!-- github --> (Mac) ili <!-- /github --><!-- windows -->File Exploreru<!-- /windows --><!-- github --> (Windows)<!-- /github -->** otvara tvoju mapu modula.
<!-- mac -->
- **Čitaj e-Sword X** uključuje ili isključuje knjižnicu e-Sword X.
- [I u e-Sword X](app:library#copies) navodi module koje imaju i aplikacija i e-Sword X te koja se kopija čita za svaki. Zadana je vlastita kopija aplikacije. ⓘ pokraj svakog izbora objašnjava ga.
<!-- /mac -->

## Ugrađeni moduli

Aplikacija dolazi s ovima, pa radi i kad ništa drugo nije instalirano. Svi su javno dobro, osim ako tablica ne kaže drukčije. ⓘ svakog modula prikazuje njegove zasluge.

| Modul | Izvor |
|---|---|
| King James Version (KJV), s Kristovim riječima u crvenom | eBible.org i CrossWire |
| King James Version sa Strongovim brojevima (KJV+) | eBible.org i CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | Izbrojeno iz KJV+ |
| Treasury of Scripture Knowledge (TSK), unakrsne reference | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, iz Christian Classics Ethereal Library |
| Easton's Bible Dictionary | CrossWire, iz Christian Classics Ethereal Library |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), s Kristovim riječima u crvenom | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Brentonova engleska Septuaginta (1844), s apokrifima | eBible.org |
| Brentonova grčka Septuaginta (1844), s apokrifima | eBible.org |
| Tyndaleova Biblija (1526–1534) | CrossWire, s Wikizvora |
| Ženevska Biblija (1599) | CrossWire |
| Douay-Rheims Bible (Challonerova revizija) | CrossWire |
| Latinska Vulgata (klementinska, 1592) | Clementine Vulgate Project |
| Sirski Peshitta Novi zavjet (1905) | CrossWire |
| Murdockov i Etheridgeov engleski prijevod Novog zavjeta Peshitte | CrossWire |
| Ginsburgova hebrejska Biblija (1894) i Ginsburg+ riječ po riječ | Projekt Ginsburg Hebrew Bible (Apache-2.0 i GPL-3.0); engleski u Ginsburg+ iz WLC+ |
| Miqra prema Masori (MAM): hebrejski Stari zavjet Alepskog kodeksa i MAM+ riječ po riječ | Hebrejski Wikizvor (CC BY-SA); engleski u MAM+ iz WLC+ |
| Targum (aramejski): Onkelos na Toru, Jonatan na Proroke, targumi Spisa | Sefaria: Onkelos iz Torat Emet, Mikraot Gedolot, Ljetopisi s Wikizvora |
| Targum Pseudo-Jonatan (aramejski) | Sefaria, iz Torat Emet |
| Targum Pseudo-Jonatan (engleski): Etheridgeov prijevod (1862) | Sefaria; jedan redak iz njezina Community Translation (CC0) |
| Targum+ i Ps-Jon+: aramejski Targum i Targum Pseudo-Jonatan riječ po riječ, sa Strongovim brojevima i engleskim. **Samo za nekomercijalnu uporabu** (CC BY-NC) | Engleski i brojevi iz WLC+ (STEPBible, CC BY) gdje se riječ podudara s hebrejskom, inače iz Jastrowljeva rječnika (Sefarijina digitalizacija, CC BY-NC) |
| LXX-Brenton+: grčka Septuaginta riječ po riječ, s apokrifima, Strongovim brojevima i engleskim | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: klementinska Vulgata riječ po riječ, sa Strongovim brojevima i engleskim. **Samo za nekomercijalnu uporabu** (CC BY-NC-SA) | Stanzin označivač, treniran na korpusu PROIEL (CC BY-NC-SA); Whitaker's WORDS; brojevi iz WLC+, Byz+ i LXX-Brenton+ |
| Peshitta+: sirska Peshitta riječ po riječ, njezin engleski i Strongovi brojevi iz grčkog | Byz+ i STEPBible (CC BY), Murdockov i Etheridgeov prijevod |
| Grčki NZ: bizantski većinski tekst (Byz, 2018) | Robinson i Pierpont |
| Byz+: bizantski grčki NZ riječ po riječ | Robinson i Pierpont; engleski iz STEPBiblea (CC BY) |
| Lenjingradski kodeks Westminster (WLC), hebrejski Stari zavjet, i WLC+ riječ po riječ | Open Scriptures; engleski u WLC+ iz STEPBiblea (CC BY) |
| Webster's Bible sa Strongovim brojevima (Webster+) | eBible.org; brojevi preneseni iz KJV+ |
| Berean Standard Bible (BSB), s Kristovim riječima u crvenom | berean.bible |
| Berean Standard Bible sa Strongovim brojevima (BSB+) | berean.bible, iz njegovih prijevodnih tablica |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, iz Christian Classics Ethereal Library |
| Adam Clarke's Commentary on the Bible | CrossWire, s Wikizvora |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, s Wikizvora |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, s Wikizvora |
| Spurgeon's Treasury of David (Psalmi) | CrossWire, iz Spurgeon Archive |
| OpenBible.info Cross-References, poveznice koje su čitatelji ocijenili korisnima | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, iz Christian Classics Ethereal Library |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, iz Christian Classics Ethereal Library |
| Bible Places: gdje je koje mjesto i reci koji ga spominju | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, izdanje Akaija Tsurugija (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), neskraćeni | Izdanje Elirana Wonga |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, iz Christian Classics Ethereal Library |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: petnaest karata, od patrijarha, izlaska i plemena preko Davidova kraljevstva, podijeljenih kraljevstava te asirskog, babilonskog i perzijskog carstva do Isusove zemlje i službe, Pavlovih putovanja, sedam crkava i Rimskog Carstva, s planovima Jeruzalema u Starom zavjetu i u Isusovo vrijeme | Nacrtano za aplikaciju, prema OpenBible.info (CC BY), terenu NASA-e i USGS-a i Natural Earth |
| The Works of Flavius Josephus (Whistonov prijevod): njegov Život, Starine, Židovski rat, Protiv Apiona | Christian Classics Ethereal Library |
| Edersheim, The Life and Times of Jesus the Messiah | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (Forbushovo izdanje, 1926) | Project Gutenberg |
| Bunyan, The Pilgrim's Progress, oba dijela | Christian Classics Ethereal Library |
| Brat Lovro (Brother Lawrence), The Practice of the Presence of God | Christian Classics Ethereal Library |
| Clarence Larkin: Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) i Rightly Dividing the Word (1921), s grafikonima kao slikama | Skenovi tiskanih knjiga iz Internet Archivea |
| E. M. Bounds o molitvi: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity i The Weapon of Prayer | Christian Classics Ethereal Library |
| Sheldon, In His Steps (1896) | Christian Classics Ethereal Library |
| Strong's Systematic Theology (1907), sva tri sveska | Project Gutenberg |

<!-- mac -->
Ako e-Sword X također ima neki od ovih, možeš umjesto toga čitati njegovu kopiju: odaberi **e-Sword X** pokraj njega pod [I u e-Sword X](app:library#copies) na zaslonu Knjižnica. Taj se popis prikazuje samo dok je **Čitaj e-Sword X** uključeno.
<!-- /mac -->

## Formati

Aplikacija čita formate e-Sword X za Mac:

| Nastavak | Što |
|---|---|
| `.bbli` | Biblije |
| `.cmti` | Komentari |
| `.dcti` | Rječnici |
| `.lexi` | Leksikoni |
| `.refi` | Priručnici te karte i vremenske crte |
| `.devi` | Razmišljanja |

Zaslon Knjižnica kartama i vremenskim crtama daje vlastitu karticu, a isto tako i traktatima Talmuda.

Ne čita formate e-Sworda za Windows (`.bblx`, `.cmtx` i tako dalje), EPUB ni SWORD module. Kad modul postoji u oba formata, uzmi onaj za Mac, i na Windowsima: e-Sword za Windows šifrira tekst svojih modula, pa ga aplikacija ne može čitati.

## Dodavanje modula

<!-- mac -->
- **Iz e-Sworda**: preuzmi ih u prozoru Download u e-Sword X. Odlaze u njegovu knjižnicu, koju aplikacija čita.
<!-- /mac -->
- **Odnekud drugdje**: kopiraj datoteku u svoju mapu modula (ne u podmapu). **Prikaži u <!-- mac -->Finderu<!-- /mac --><!-- github --> (Mac) ili <!-- /github --><!-- windows -->File Exploreru<!-- /windows --><!-- github --> (Windows)<!-- /github -->** na zaslonu Knjižnica otvara je.

Zatim pritisni **Ponovno skeniraj**.

Na telefonu ili tabletu otvori ☰ › Knjižnica:

- **Za preuzimanje** (Za preuzimanje) navodi još modula: dodirni gumb za preuzimanje pokraj jednog.
- **Dodaj iz Datoteka** (Dodaj iz Datoteka) dodaje datoteku modula koju imaš na uređaju.
- Kanta pokraj modula koji si preuzeo ili dodao uklanja ga.

## Izrada modula

Neki tekstovi nisu među preuzimanjima za e-Sword. Skripte u izvornom kodu aplikacije (ne u samoj aplikaciji) izrađuju ih iz besplatnih izvora. Trebaju Python 3, na Macu ili na Windowsima. Stavi izrađeni modul u svoju mapu modula i pojavit će se nakon **Ponovno skeniraj**. Njihovi su reci numerirani kao u KJV-u, pa se u Usporedbi poravnavaju uz njega.

| Tekst | Izvor |
|---|---|
| Targum (engleski), Babilonski Talmud. Aramejski Targum i Pseudo-Jonatan su ugrađeni; izradi ih samo ako umjesto toga želiš Sefarijin spojeni tekst | Sefaria |
| Bezin grčki Novi zavjet (1598) i Beza 1598+ riječ po riječ | textus-receptus.com, STEPBible |
| Latin+, Jeronimova Vulgata riječ po riječ, sa Strongovim brojevima (treba Latin Vulgate iz e-Sworda) | Stanza, Whitaker's WORDS, STEPBible |
| Targum+ i Ps-Jon+, riječ po riječ. Oba su ugrađena; izradi ih samo ako ih umjesto toga želiš iz Sefarijina spojenog teksta | Sefaria, Jastrow |
| Peshitta SEDRA: Peshitta riječ po riječ, sa SEDRA-inim sirskim glosama i gramatikom | ETCBC, SEDRA |
| Rheims New Testament (1582), pročitan iz skenirane knjige | Internet Archive |
| Stephanusov Textus Receptus (1550), TR 1550+ riječ po riječ, i Greenova Modern King James Version u tekstu iz 1993., kao MKJV 1993 (MKJV u e-Swordu njegova je revizija iz 1998.); svaki ima vlastite razlike u odnosu na KJV | CrossWire, STEPBible |

Svi su javno dobro ili pod otvorenom licencom, osim nekih Sefarijinih prijevoda, SEDRA-inih glosa, Jastrowljeva rječnika i Textus Receptusa, koji su samo za nekomercijalnu uporabu, te Modern King James Version, koja je zaštićena autorskim pravom. Osobno proučavanje je u redu.

## Besplatni moduli koje vrijedi imati

Ovi su javno dobro. Oni označeni s e-Sword dolaze iz prozora Download u e-Sword X; ostali su na [Bible Support](https://www.biblesupport.com) (besplatna prijava).

**Biblije**

- Greek NT INT+ (e-Sword): najbolji pojedinačni alat za grčki iza KJV-a i suvremenih prijevoda.
- Greek NT TR+ i WH+ (e-Sword): još dva grčka teksta sa Strongovim brojevima i gramatikom.
- Greek OT+ i Hebrew OT+ (e-Sword): Stari zavjet na grčkom i hebrejskom, sa Strongovim brojevima.

**Komentari**

- Vincent's Word Studies (e-Sword): bilješke o grčkim riječima, redak po redak. Robertson's Word Pictures (e-Sword) je sličan, ali nije u cijelosti javno dobro: njegova posljednja dva sveska zaštićena su u SAD-u do 2028. i 2029.
- The Cambridge Bible, Bullingerova Companion Bible i MacLarenove Expositions (e-Sword); Lange i Meyer (Bible Support).

**Knjige i razmišljanja**

- Ante-Nicene Fathers, Calvinove Institutes i Schaffova History of the Christian Church (e-Sword).
- Spurgeonov Faith's Checkbook i njegove propovijedi (Bible Support).

- Svaki modul preuzmi sam: moduli e-Sworda ne smiju se prosljeđivati, pa ne kopiraj tuđe.
- Za djela zaštićena autorskim pravom, kao što su suvremeni prijevodi i komentari, [eStudySource](https://estudysource.com/) prodaje licencirane, kvalitetne module.
- Knjiga koja postoji samo kao EPUB ili običan tekst mora se najprije pretvoriti u `.refi`.

## Hvala e-Swordu

Rick Meyers besplatno daje e-Sword od 2000., i on je Božju riječ, zajedno s komentarima, rječnicima i leksikonima za cijeli život, stavio u ruke milijuna ljudi. Ova aplikacija čita formate e-Sword X i, ako imaš e-Sword X, njegovu knjižnicu. To duguje njegovu radu. Hvala ti, Rick.

- e-Sword je besplatan, ali nije naš da ga dijelimo. Njegova licenca ne dopušta prosljeđivanje modula, pa ih aplikacija nikad ne kopira i ništa iz e-Sworda nije u nju ugrađeno.
- Da podržiš njegov rad, vidi [e-sword.net](https://www.e-sword.net/support.html).
