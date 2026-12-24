<!-- source: library.md 2644b0a6e226 -->

# Knjižnica

<!-- mac -->
Na Macu aplikacija bere Biblije in knjige s treh mest in jih nikoli ne spreminja:

| Mapa | Kaj |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | Vaša mapa z moduli: kar kopirate vanjo, in moduli, ki jih izdelate |
| V aplikaciji | Vgrajeni moduli (spodaj) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | Knjižnica e-Sword X, če imate e-Sword X |

- Kjer ima modul več kot eno mesto, se uporabi prvo na tem seznamu, razen če pod **Tudi v e-Sword X** izberete kopijo e-Sword X.
- e-Sword X ni potreben. Brez njega se ta mapa preskoči.
- Če želite knjižnico e-Sword X izpustiti, na zaslonu Knjižnica izklopite **Beri e-Sword X**.
<!-- /mac -->

<!-- windows -->
V sistemu Windows aplikacija bere Biblije in knjige z dveh mest in jih nikoli ne spreminja:

| Mapa | Kaj |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | Vaša mapa z moduli: kar kopirate vanjo, in moduli, ki jih izdelate |
| V aplikaciji | Vgrajeni moduli (spodaj) |

Kjer imata modul obe mesti, se uporabi kopija iz vaše mape z moduli.
<!-- /windows -->

<!-- github -->
**Vsebina:** [Zaslon Knjižnica](#the-library-screen) · [Vgrajeni moduli](#built-in-modules) · [Formati](#formats) · [Dodajanje modulov](#adding-modules) · [Izdelava modulov](#building-modules) · [Brezplačni moduli, ki jih je vredno imeti](#free-modules-worth-having) · [Hvala e-Swordu](#thanks-to-e-sword)
<!-- /github -->

## Zaslon Knjižnica

- Našteje vse module, z njihovo velikostjo in lastnostmi. ⓘ ob modulu pokaže njegov opis, pogoje (javna domena, odprta licenca, nekomercialna ali osebna raba) in iz katere mape je. Moduli, ki jih izdela aplikacija, imajo tudi kratko zgodovino dela.
- **V izbiralniku** izbere, katere Biblije se pojavijo v meniju Biblije. Meni jih združi po jeziku: najprej angleške, nato drugi jeziki, nato izvirni jeziki.
- Nastavite privzeto Biblijo ter vrstni red [komentarjev](app:library#commentaries) in [slovarjev](app:library#dictionaries).
- **Ponovno preglej** zazna module, dodane po zagonu aplikacije.
- **Prikaži v <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) ali <!-- /github --><!-- windows -->Raziskovalcu<!-- /windows --><!-- github --> (Windows)<!-- /github -->** odpre vašo mapo z moduli.
<!-- mac -->
- **Beri e-Sword X** vklopi ali izklopi knjižnico e-Sword X.
- [Tudi v e-Sword X](app:library#copies) našteje module, ki jih imata tako aplikacija kot e-Sword X, in katera kopija se bere za vsakega. Privzeta je kopija aplikacije. ⓘ ob vsaki izbiri jo pojasni.
<!-- /mac -->

## Vgrajeni moduli

Aplikaciji so priloženi ti moduli, zato deluje brez česar koli drugega. Vsi so v javni domeni, razen če tabela pove drugače. ⓘ ob vsakem modulu pokaže njegove zasluge.

| Modul | Vir |
|---|---|
| King James Version (KJV), s Kristusovimi besedami v rdeči | eBible.org in CrossWire |
| King James Version s številkami Strong's (KJV+) | eBible.org in CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | Prešteto iz KJV+ |
| Treasury of Scripture Knowledge (TSK), navzkrižni sklici | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, iz Christian Classics Ethereal Library |
| Easton's Bible Dictionary | CrossWire, iz Christian Classics Ethereal Library |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), s Kristusovimi besedami v rdeči | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Brentonova angleška Septuaginta (1844), z apokrifi | eBible.org |
| Brentonova grška Septuaginta (1844), z apokrifi | eBible.org |
| Tyndalova Biblija (1526–1534) | CrossWire, iz Wikivira |
| Ženevska Biblija (1599) | CrossWire |
| Douay-Rheims Bible (Challonerjeva revizija) | CrossWire |
| Latinska Vulgata (klementinska, 1592) | Clementine Vulgate Project |
| Sirska Pešita, Nova zaveza (1905) | CrossWire |
| Murdockov in Etheridgeov angleški prevod Nove zaveze Pešite | CrossWire |
| Ginsburgova hebrejska Biblija (1894) in Ginsburg+ beseda za besedo | Projekt Ginsburg Hebrew Bible (Apache-2.0 in GPL-3.0); angleščina v Ginsburg+ iz WLC+ |
| Miqra according to the Masorah (MAM): hebrejska Stara zaveza po Alepskem kodeksu in MAM+ beseda za besedo | Hebrejski Wikivir (CC BY-SA); angleščina v MAM+ iz WLC+ |
| Targum (aramejsko): Onkelos k Tori, Jonatan k Prerokom, targumi Spisov | Sefaria: Onkelos iz Torat Emet, Mikraot Gedolot, Kroniki iz Wikivira |
| Targum Pseudo-Jonatan (aramejsko) | Sefaria, iz Torat Emet |
| Targum Pseudo-Jonatan (angleško): Etheridgeov prevod (1862) | Sefaria; ena vrstica iz njenega Community Translation (CC0) |
| Targum+ in Ps-Jon+: aramejski Targum in Targum Pseudo-Jonatan beseda za besedo, s številkami Strong's in angleščino. **Samo za nekomercialno rabo** (CC BY-NC) | Angleščina in številke iz WLC+ (STEPBible, CC BY), kjer se beseda ujema s hebrejščino, sicer iz Jastrowovega slovarja (digitalizacija Sefarie, CC BY-NC) |
| LXX-Brenton+: grška Septuaginta beseda za besedo, z apokrifi, številkami Strong's in angleščino | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: klementinska Vulgata beseda za besedo, s številkami Strong's in angleščino. **Samo za nekomercialno rabo** (CC BY-NC-SA) | Označevalnik Stanza, naučen na drevesnici PROIEL (CC BY-NC-SA); Whitaker's WORDS; številke iz WLC+, Byz+ in LXX-Brenton+ |
| Peshitta+: sirska Pešita beseda za besedo, njena angleščina in številke Strong's iz grščine | Byz+ in STEPBible (CC BY), Murdockov in Etheridgeov prevod |
| Grška NZ: bizantinsko večinsko besedilo (Byz, 2018) | Robinson in Pierpont |
| Byz+: bizantinska grška NZ beseda za besedo | Robinson in Pierpont; angleščina iz STEPBible (CC BY) |
| Westminster Leningrad Codex (WLC), hebrejska Stara zaveza, in WLC+ beseda za besedo | Open Scriptures; angleščina v WLC+ iz STEPBible (CC BY) |
| Webster's Bible s številkami Strong's (Webster+) | eBible.org; številke prenesene iz KJV+ |
| Berean Standard Bible (BSB), s Kristusovimi besedami v rdeči | berean.bible |
| Berean Standard Bible s številkami Strong's (BSB+) | berean.bible, iz njenih prevodnih tabel |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, iz Christian Classics Ethereal Library |
| Adam Clarke's Commentary on the Bible | CrossWire, iz Wikivira |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, iz Wikivira |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, iz Wikivira |
| Spurgeon's Treasury of David (Psalmi) | CrossWire, iz Spurgeon Archive |
| OpenBible.info Cross-References, povezave, ki so jih bralci izglasovali kot koristne | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, iz Christian Classics Ethereal Library |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, iz Christian Classics Ethereal Library |
| Bible Places: kje je vsak kraj in vrstice, ki ga omenjajo | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, izdaja Akai Tsurugi (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), neskrajšan | Izdaja Elirana Wonga |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, iz Christian Classics Ethereal Library |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: petnajst zemljevidov, od očakov, izhoda in rodov prek Davidovega kraljestva, razdeljenih kraljestev ter asirskega, babilonskega in perzijskega cesarstva do Jezusove dežele in službe, Pavlovih potovanj, sedmih cerkva in Rimskega cesarstva, z načrti Jeruzalema v Stari zavezi in v Jezusovem času | Narisano za aplikacijo, iz OpenBible.info (CC BY), reliefa NASA in USGS ter Natural Earth |
| The Works of Flavius Josephus (Whistonov prevod): njegovo Življenje, Judovske starožitnosti, Judovska vojna, Proti Apionu | Christian Classics Ethereal Library |
| Edersheim, The Life and Times of Jesus the Messiah | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (Forbusheva izdaja, 1926) | Project Gutenberg |
| Bunyan, The Pilgrim's Progress, oba dela | Christian Classics Ethereal Library |
| Brat Lovrenc, The Practice of the Presence of God | Christian Classics Ethereal Library |
| Clarence Larkin, Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) in Rightly Dividing the Word (1921), z diagrami kot slikami | Skeni tiskanih knjig iz Internet Archive |
| E. M. Bounds o molitvi: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity in The Weapon of Prayer | Christian Classics Ethereal Library |
| Sheldon, In His Steps (1896) | Christian Classics Ethereal Library |
| Strong's Systematic Theology (1907), vsi trije zvezki | Project Gutenberg |

<!-- mac -->
Če ima e-Sword X katerega od teh tudi, lahko namesto tega berete njegovo kopijo: na zaslonu Knjižnica pod [Tudi v e-Sword X](app:library#copies) ob njem izberite **e-Sword X**. Ta seznam je prikazan samo, dokler je **Beri e-Sword X** vklopljeno.
<!-- /mac -->

## Formati

Aplikacija bere formate e-Sword X za Mac:

| Končnica | Kaj |
|---|---|
| `.bbli` | Biblije |
| `.cmti` | Komentarji |
| `.dcti` | Slovarji |
| `.lexi` | Leksikoni |
| `.refi` | Priročniki ter zemljevidi in časovnice |
| `.devi` | Premišljevanja |

Zaslon Knjižnica da zemljevidom in časovnicam lastno kartico, prav tako traktatom Talmuda.

Ne bere formatov e-Sword za Windows (`.bblx`, `.cmtx` in podobno), EPUB ali modulov SWORD. Kjer je modul na voljo v obeh formatih, vzemite tistega za Mac, tudi v sistemu Windows: e-Sword za Windows šifrira besedilo svojih modulov, zato ga aplikacija ne more brati.

## Dodajanje modulov

<!-- mac -->
- **Iz e-Sworda**: prenesite jih v oknu Download v e-Sword X. Shranijo se v njegovo knjižnico, ki jo aplikacija bere.
<!-- /mac -->
- **Od drugod**: kopirajte datoteko v svojo mapo z moduli (ne v podmapo). **Prikaži v <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) ali <!-- /github --><!-- windows -->Raziskovalcu<!-- /windows --><!-- github --> (Windows)<!-- /github -->** na zaslonu Knjižnica jo odpre.

Nato pritisnite **Ponovno preglej**.

Na telefonu ali tablici odprite ☰ › Knjižnica:

- **Za prenos** našteje več modulov: tapnite gumb za prenos ob enem.
- **Dodaj iz Datotek** doda datoteko modula, ki jo imate na napravi.
- Koš ob modulu, ki ste ga prenesli ali dodali, ga odstrani.

## Izdelava modulov

Nekatera besedila niso na voljo za prenos v e-Swordu. Skripte v izvorni kodi aplikacije (ne v sami aplikaciji) jih izdelajo iz prostih virov. Potrebujejo Python 3, na Macu ali v sistemu Windows. Izdelan modul postavite v svojo mapo z moduli in prikaže se po **Ponovno preglej**. Njihove vrstice so oštevilčene kot v KJV, zato se v Primerjaj poravnajo ob njej.

| Besedilo | Vir |
|---|---|
| Targum (angleško), babilonski Talmud. Aramejski Targum in Pseudo-Jonatan sta vgrajena; izdelajte ju le, če želite namesto tega Sefarijino združeno besedilo | Sefaria |
| Bezova grška Nova zaveza (1598) in Beza 1598+ beseda za besedo | textus-receptus.com, STEPBible |
| Latin+, Hieronimova Vulgata beseda za besedo, s številkami Strong's (potrebuje Latin Vulgate iz e-Sworda) | Stanza, Whitaker's WORDS, STEPBible |
| Targum+ in Ps-Jon+, beseda za besedo. Oba sta vgrajena; izdelajte ju le, če ju želite namesto tega iz Sefarijinega združenega besedila | Sefaria, Jastrow |
| Peshitta SEDRA: Pešita beseda za besedo, s sirskimi glosami in slovnico iz SEDRA | ETCBC, SEDRA |
| Rheimska Nova zaveza (1582), prebrana iz skenirane knjige | Internet Archive |
| Stephanusov Textus Receptus (1550), TR 1550+ beseda za besedo, in Greenova Modern King James Version v besedilu iz leta 1993, kot MKJV 1993 (MKJV v e-Swordu je njegova revizija iz leta 1998); vsaka ima svoje razlike od KJV | CrossWire, STEPBible |

Vsi so v javni domeni ali pod odprto licenco, razen nekaterih prevodov Sefarie, glos SEDRA, Jastrowovega slovarja in Textus Receptus, ki so samo za nekomercialno rabo, ter Modern King James Version, ki je avtorsko zaščitena. Osebni študij je dovoljen.

## Brezplačni moduli, ki jih je vredno imeti

Ti so v javni domeni. Tisti z oznako e-Sword so iz okna Download v e-Sword X; ostali so na [Bible Support](https://www.biblesupport.com) (brezplačna prijava).

**Biblije**

- Greek NT INT+ (e-Sword): najboljše posamezno orodje za grščino, ki stoji za KJV in sodobnimi prevodi.
- Greek NT TR+ in WH+ (e-Sword): še dve grški besedili s številkami Strong's in slovnico.
- Greek OT+ in Hebrew OT+ (e-Sword): Stara zaveza v grščini in hebrejščini, s številkami Strong's.

**Komentarji**

- Vincent's Word Studies (e-Sword): opombe h grškim besedam, vrstico za vrstico. Robertson's Word Pictures (e-Sword) je podoben, a ni ves v javni domeni: njegova zadnja dva zvezka sta v ZDA avtorsko zaščitena do let 2028 in 2029.
- The Cambridge Bible, Bullingerjeva Companion Bible in MacLarenove Expositions (e-Sword); Lange in Meyer (Bible Support).

**Knjige in premišljevanja**

- The Ante-Nicene Fathers, Calvinova Institutes in Schaffova History of the Christian Church (e-Sword).
- Spurgeonova Faith's Checkbook in njegove pridige (Bible Support).

- Vsak modul prenesite sami: modulov e-Sworda ni dovoljeno posredovati naprej, zato ne kopirajte tujih.
- Za avtorsko zaščitena dela, kot so sodobni prevodi in komentarji, [eStudySource](https://estudysource.com/) prodaja licenčne, kakovostne module.
- Knjigo, ki obstaja samo kot EPUB ali navadno besedilo, je treba najprej pretvoriti v `.refi`.

## Hvala e-Swordu

Rick Meyers od leta 2000 brezplačno daje e-Sword, ki je Božjo besedo, skupaj z bogastvom komentarjev, slovarjev in leksikonov, ki bi jih človek zbiral vse življenje, položil v roke milijonom. Ta aplikacija bere formate e-Sword X in, če imate e-Sword X, njegovo knjižnico. To dolguje njegovemu delu. Hvala, Rick.

- e-Sword je brezplačen, vendar ga ne smemo deliti mi. Njegova licenca ne dovoljuje posredovanja njegovih modulov, zato jih aplikacija nikoli ne kopira in nič iz e-Sworda ni vgrajeno vanjo.
- Če želite podpreti njegovo delo, glejte [e-sword.net](https://www.e-sword.net/support.html).
