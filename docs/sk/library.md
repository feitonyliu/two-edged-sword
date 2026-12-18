<!-- source: library.md 2644b0a6e226 -->

# Knižnica

<!-- mac -->
Na Macu aplikácia číta Biblie a knihy z troch miest a nikdy ich nemení:

| Priečinok | Čo |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | Tvoj priečinok modulov: čo doň skopíruješ a moduly, ktoré si vytvoríš |
| V aplikácii | Vstavané moduly (nižšie) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | Knižnica e-Sword X, ak máš e-Sword X |

- Ak má modul viac miest, použije sa prvé v tomto zozname, pokiaľ v časti **Aj v e-Sword X** nevyberieš kópiu z e-Sword X.
- e-Sword X nie je potrebný. Bez neho sa ten priečinok preskočí.
- Ak chceš knižnicu e-Sword X vynechať, vypni **Čítať z e-Sword X** na obrazovke Knižnica.
<!-- /mac -->

<!-- windows -->
Vo Windows aplikácia číta Biblie a knihy z dvoch miest a nikdy ich nemení:

| Priečinok | Čo |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | Tvoj priečinok modulov: čo doň skopíruješ a moduly, ktoré si vytvoríš |
| V aplikácii | Vstavané moduly (nižšie) |

Ak majú modul obe miesta, použije sa kópia z tvojho priečinka modulov.
<!-- /windows -->

<!-- github -->
**Obsah:** [Obrazovka Knižnica](#the-library-screen) · [Vstavané moduly](#built-in-modules) · [Formáty](#formats) · [Pridávanie modulov](#adding-modules) · [Vytváranie modulov](#building-modules) · [Bezplatné moduly, ktoré sa oplatí mať](#free-modules-worth-having) · [Vďaka e-Swordu](#thanks-to-e-sword)
<!-- /github -->

## Obrazovka Knižnica

- Uvádza každý modul s jeho veľkosťou a funkciami. Ikona ⓘ vedľa neho ukazuje jeho popis, podmienky (voľné dielo, otvorená licencia, nekomerčné alebo osobné použitie) a z ktorého priečinka pochádza. Moduly, ktoré vytvára aplikácia, majú aj krátku históriu práce.
- **Vo výbere** určuje, ktoré Biblie sa zobrazia v menu Biblie. Menu ich zoskupuje podľa jazyka: najprv angličtina, potom iné jazyky, potom pôvodné jazyky.
- Nastav predvolenú Bibliu a poradie [komentárov](app:library#commentaries) a [slovníkov](app:library#dictionaries).
- **Znova naskenovať** načíta moduly pridané od spustenia aplikácie.
- **Zobraziť v <!-- mac -->Finderi<!-- /mac --><!-- github --> (Mac) alebo <!-- /github --><!-- windows -->Prieskumníkovi<!-- /windows --><!-- github --> (Windows)<!-- /github -->** otvorí tvoj priečinok modulov.
<!-- mac -->
- **Čítať z e-Sword X** zapína alebo vypína knižnicu e-Sword X.
- [Aj v e-Sword X](app:library#copies) uvádza moduly, ktoré má aplikácia aj e-Sword X, a ktorá kópia sa pri každom číta. Predvolená je vlastná kópia aplikácie. Ikona ⓘ vedľa každej voľby ju vysvetľuje.
<!-- /mac -->

## Vstavané moduly

Aplikácia ich obsahuje, takže funguje bez inštalácie čohokoľvek ďalšieho. Všetky sú voľné dielo, pokiaľ tabuľka neuvádza inak. Ikona ⓘ každého modulu ukazuje jeho autorov a zdroje.

| Modul | Zdroj |
|---|---|
| King James Version (KJV), so slovami Krista červeným písmom | eBible.org a CrossWire |
| King James Version so Strongovými číslami (KJV+) | eBible.org a CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | Spočítaná z KJV+ |
| Treasury of Scripture Knowledge (TSK), krížové odkazy | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, z Christian Classics Ethereal Library |
| Easton's Bible Dictionary | CrossWire, z Christian Classics Ethereal Library |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), so slovami Krista červeným písmom | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Brentonova anglická Septuaginta (1844), s apokryfmi | eBible.org |
| Brentonova grécka Septuaginta (1844), s apokryfmi | eBible.org |
| Tyndalova Biblia (1526 – 1534) | CrossWire, z Wikizdroja |
| Ženevská Biblia (1599) | CrossWire |
| Douay-Rheims Bible (Challonerova revízia) | CrossWire |
| Latinská Vulgáta (klementínska, 1592) | Clementine Vulgate Project |
| Sýrska Pešitta, Nová zmluva (1905) | CrossWire |
| Murdockov a Etheridgeov anglický preklad Nového zákona Pešitty | CrossWire |
| Ginsburgova hebrejská Biblia (1894) a Ginsburg+ slovo po slove | Ginsburg Hebrew Bible project (Apache-2.0 a GPL-3.0); angličtina Ginsburg+ z WLC+ |
| Miqra podľa masory (MAM): hebrejský Starý zákon Aleppského kódexu a MAM+ slovo po slove | Hebrejský Wikizdroj (CC BY-SA); angličtina MAM+ z WLC+ |
| Targum (aramejčina): Onkelos k Tóre, Jonatan k Prorokom, targumy Spisov | Sefaria: Onkelos z Torat Emet, Mikraot Gedolot, Kroniky z Wikizdroja |
| Targum Pseudo-Jonatan (aramejčina) | Sefaria, z Torat Emet |
| Targum Pseudo-Jonatan (angličtina): Etheridgeov preklad (1862) | Sefaria; jeden verš z jej Community Translation (CC0) |
| Targum+ a Ps-Jon+: aramejský Targum a Targum Pseudo-Jonatan slovo po slove, so Strongovými číslami a angličtinou. **Len na nekomerčné použitie** (CC BY-NC) | Angličtina a čísla z WLC+ (STEPBible, CC BY), kde slovo zodpovedá hebrejčine, inak z Jastrowovho slovníka (digitalizácia Sefarie, CC BY-NC) |
| LXX-Brenton+: grécka Septuaginta slovo po slove, s apokryfmi, Strongovými číslami a angličtinou | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: klementínska Vulgáta slovo po slove, so Strongovými číslami a angličtinou. **Len na nekomerčné použitie** (CC BY-NC-SA) | Značkovač Stanza, natrénovaný na treebanku PROIEL (CC BY-NC-SA); Whitaker's WORDS; čísla z WLC+, Byz+ a LXX-Brenton+ |
| Peshitta+: sýrska Pešitta slovo po slove, jej angličtina a Strongove čísla z gréčtiny | Byz+ a STEPBible (CC BY), Murdockov a Etheridgeov preklad |
| Greek NT: byzantský väčšinový text (Byz, 2018) | Robinson a Pierpont |
| Byz+: byzantská grécka Nová zmluva slovo po slove | Robinson a Pierpont; angličtina zo STEPBible (CC BY) |
| Leningradský kódex vo vydaní Westminster (WLC), hebrejský Starý zákon, a WLC+ slovo po slove | Open Scriptures; angličtina WLC+ zo STEPBible (CC BY) |
| Webster's Bible so Strongovými číslami (Webster+) | eBible.org; čísla prenesené z KJV+ |
| Berean Standard Bible (BSB), so slovami Krista červeným písmom | berean.bible |
| Berean Standard Bible so Strongovými číslami (BSB+) | berean.bible, z jej prekladových tabuliek |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, z Christian Classics Ethereal Library |
| Adam Clarke's Commentary on the Bible | CrossWire, z Wikizdroja |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, z Wikizdroja |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, z Wikizdroja |
| Spurgeon's Treasury of David (Žalmy) | CrossWire, zo Spurgeon Archive |
| OpenBible.info Cross-References, odkazy, ktoré čitatelia označili ako užitočné | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, z Christian Classics Ethereal Library |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, z Christian Classics Ethereal Library |
| Bible Places: kde je každé miesto a verše, ktoré ho spomínajú | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, vydanie Akai Tsurugi (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), neskrátený | Vydanie Elirana Wonga |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, z Christian Classics Ethereal Library |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: pätnásť máp, od patriarchov, exodu a kmeňov cez Dávidovo kráľovstvo, rozdelené kráľovstvá a asýrsku, babylonskú a perzskú ríšu až po krajinu a službu Ježiša, Pavlove cesty, sedem cirkví a Rímsku ríšu, s plánmi Jeruzalema v Starom zákone a v Ježišovej dobe | Nakreslené pre aplikáciu, z OpenBible.info (CC BY), terénu NASA a USGS a Natural Earth |
| Diela Flavia Josepha (Whistonov preklad): jeho Život, Starožitnosti, Židovská vojna, Proti Apiónovi | Christian Classics Ethereal Library |
| Edersheim: The Life and Times of Jesus the Messiah | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (Forbushovo vydanie, 1926) | Project Gutenberg |
| Bunyan: The Pilgrim's Progress, obe časti | Christian Classics Ethereal Library |
| Brat Vavrinec: The Practice of the Presence of God | Christian Classics Ethereal Library |
| Clarence Larkin: Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) a Rightly Dividing the Word (1921), s ich grafmi ako obrázkami | Skeny tlačených kníh z Internet Archive |
| E. M. Bounds o modlitbe: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity a The Weapon of Prayer | Christian Classics Ethereal Library |
| Sheldon: In His Steps (1896) | Christian Classics Ethereal Library |
| Strong's Systematic Theology (1907), všetky tri zväzky | Project Gutenberg |

<!-- mac -->
Ak má niektorý z nich aj e-Sword X, môžeš namiesto toho čítať jeho kópiu: vyber **e-Sword X** vedľa neho v časti [Aj v e-Sword X](app:library#copies) na obrazovke Knižnica. Ten zoznam sa zobrazuje, len keď je **Čítať z e-Sword X** zapnuté.
<!-- /mac -->

## Formáty

Aplikácia číta formáty e-Sword X pre Mac:

| Prípona | Čo |
|---|---|
| `.bbli` | Biblie |
| `.cmti` | Komentáre |
| `.dcti` | Slovníky |
| `.lexi` | Lexikóny |
| `.refi` | Príručky, mapy a časové osi |
| `.devi` | Pobožnosti |

Obrazovka Knižnica dáva mapám a časovým osiam vlastnú kartu, a rovnako traktátom Talmudu.

Nečíta formáty e-Sword pre Windows (`.bblx`, `.cmtx` a podobne), EPUB ani moduly SWORD. Ak je modul v oboch formátoch, stiahni si verziu pre Mac, aj vo Windows: e-Sword pre Windows šifruje text svojich modulov, takže ho aplikácia nedokáže prečítať.

## Pridávanie modulov

<!-- mac -->
- **Z e-Sword**: stiahni ich v okne Download v e-Sword X. Uložia sa do jeho knižnice, ktorú aplikácia číta.
<!-- /mac -->
- **Odinakiaľ**: skopíruj súbor do svojho priečinka modulov (nie do podpriečinka). **Zobraziť v <!-- mac -->Finderi<!-- /mac --><!-- github --> (Mac) alebo <!-- /github --><!-- windows -->Prieskumníkovi<!-- /windows --><!-- github --> (Windows)<!-- /github -->** na obrazovke Knižnica ho otvorí.

Potom stlač **Znova naskenovať**.

V telefóne alebo tablete otvor ☰ › Knižnica:

- **Na stiahnutie** uvádza ďalšie moduly: ťukni na tlačidlo stiahnutia vedľa niektorého.
- **Pridať zo Súborov** pridá súbor modulu, ktorý máš v zariadení.
- Kôš vedľa modulu, ktorý si stiahol alebo pridal, ho odstráni.

## Vytváranie modulov

Niektoré texty nie sú na stiahnutie v e-Sword. Skripty v zdrojovom kóde aplikácie (nie v samotnej aplikácii) ich vytvoria z bezplatných zdrojov. Potrebujú Python 3, na Macu alebo vo Windows. Vytvorený modul vlož do svojho priečinka modulov a po **Znova naskenovať** sa zobrazí. Ich verše sú číslované ako v KJV, takže v Porovnať sú zarovnané vedľa nej.

| Text | Zdroj |
|---|---|
| Targum (angličtina), Babylonský Talmud. Aramejský Targum a Pseudo-Jonatan sú vstavané; vytvor ich, len ak chceš namiesto toho zlúčený text Sefarie | Sefaria |
| Bézova grécka Nová zmluva (1598) a Beza 1598+ slovo po slove | textus-receptus.com, STEPBible |
| Latin+, Hieronymova Vulgáta slovo po slove, so Strongovými číslami (potrebuje Latin Vulgate z e-Sword) | Stanza, Whitaker's WORDS, STEPBible |
| Targum+ a Ps-Jon+, slovo po slove. Obe sú vstavané; vytvor ich, len ak ich chceš namiesto toho zo zlúčeného textu Sefarie | Sefaria, Jastrow |
| Peshitta SEDRA: Pešitta slovo po slove, so sýrskymi glosami a gramatikou zo SEDRA | ETCBC, SEDRA |
| Rheimská Nová zmluva (1582), prečítaná z naskenovanej knihy | Internet Archive |
| Textus Receptus od Stephana (1550), TR 1550+ slovo po slove a Greenova Modern King James Version v texte z roku 1993 ako MKJV 1993 (MKJV v e-Sword je jeho revízia z roku 1998); každý má vlastné rozdiely oproti KJV | CrossWire, STEPBible |

Všetky sú voľné dielo alebo s otvorenou licenciou, okrem niektorých prekladov Sefarie, glos SEDRA, Jastrowovho slovníka a Textus Receptus, ktoré sú len na nekomerčné použitie, a Modern King James Version, ktorá je chránená autorským právom. Na osobné štúdium je to v poriadku.

## Bezplatné moduly, ktoré sa oplatí mať

Tieto sú voľné dielo. Tie označené e-Sword pochádzajú z okna Download v e-Sword X; ostatné sú na [Bible Support](https://www.biblesupport.com) (bezplatné prihlásenie).

**Biblie**

- Greek NT INT+ (e-Sword): najlepší samostatný nástroj na gréčtinu za KJV a modernými prekladmi.
- Greek NT TR+ a WH+ (e-Sword): ďalšie dva grécke texty so Strongovými číslami a gramatikou.
- Greek OT+ a Hebrew OT+ (e-Sword): Starý zákon v gréčtine a hebrejčine, so Strongovými číslami.

**Komentáre**

- Vincent's Word Studies (e-Sword): poznámky ku gréckym slovám, verš po verši. Robertson's Word Pictures (e-Sword) je podobný, ale nie celý je voľné dielo: jeho posledné dva zväzky sú v USA chránené autorským právom do rokov 2028 a 2029.
- The Cambridge Bible, Bullingerova Companion Bible a MacLarenove Expositions (e-Sword); Lange a Meyer (Bible Support).

**Knihy a pobožnosti**

- The Ante-Nicene Fathers, Kalvínove Inštitúcie a Schaffova History of the Christian Church (e-Sword).
- Spurgeonova Faith's Checkbook a jeho kázne (Bible Support).

- Každý modul si stiahni sám: moduly e-Sword sa nesmú ďalej odovzdávať, preto nekopíruj cudzie.
- Pri dielach chránených autorským právom, ako sú moderné preklady a komentáre, predáva [eStudySource](https://estudysource.com/) licencované, kvalitné moduly.
- Knihu, ktorá existuje len ako EPUB alebo čistý text, treba najprv previesť na `.refi`.

## Vďaka e-Swordu

Rick Meyers dáva e-Sword zadarmo od roku 2000 a ten vložil Božie slovo spolu s celoživotným dielom komentárov, slovníkov a lexikónov do rúk miliónov ľudí. Táto aplikácia číta formáty e-Sword X a, ak máš e-Sword X, jeho knižnicu. Vďačí za to jeho práci. Ďakujeme, Rick.

- e-Sword je bezplatný, ale nie je náš, aby sme ho šírili. Jeho licencia nedovoľuje ďalej odovzdávať jeho moduly, preto ich aplikácia nikdy nekopíruje a nič z e-Sword v nej nie je zabudované.
- Ak chceš podporiť jeho prácu, pozri [e-sword.net](https://www.e-sword.net/support.html).
