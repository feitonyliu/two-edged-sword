<!-- source: library.md 2644b0a6e226 -->

# Knihovna

<!-- mac -->
Na Macu aplikace čte Bible a knihy ze tří míst a nikdy je nemění:

| Složka | Co obsahuje |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | Vaše složka modulů: co do ní zkopírujete a moduly, které vytvoříte |
| Uvnitř aplikace | Vestavěné moduly (níže) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | Knihovna e-Sword X, pokud máte e-Sword X |

- Když má modul víc míst, použije se první z tohoto seznamu, pokud v části **I v e-Sword X** nezvolíte kopii z e-Sword X.
- e-Sword X není potřeba. Bez něj se tato složka přeskočí.
- Chcete-li knihovnu e-Sword X vynechat, vypněte na obrazovce Knihovna **Číst e-Sword X**.
<!-- /mac -->

<!-- windows -->
Ve Windows aplikace čte Bible a knihy ze dvou míst a nikdy je nemění:

| Složka | Co obsahuje |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | Vaše složka modulů: co do ní zkopírujete a moduly, které vytvoříte |
| Uvnitř aplikace | Vestavěné moduly (níže) |

Když modul mají obě místa, použije se kopie z vaší složky modulů.
<!-- /windows -->

<!-- github -->
**Obsah:** [Obrazovka Knihovna](#the-library-screen) · [Vestavěné moduly](#built-in-modules) · [Formáty](#formats) · [Přidávání modulů](#adding-modules) · [Vytváření modulů](#building-modules) · [Bezplatné moduly, které stojí za to mít](#free-modules-worth-having) · [Poděkování e-Swordu](#thanks-to-e-sword)
<!-- /github -->

## Obrazovka Knihovna

- Uvádí každý modul s jeho velikostí a funkcemi. ⓘ vedle modulu ukáže jeho popis, podmínky (volné dílo, otevřená licence, nekomerční nebo osobní užití) a ze které složky pochází. Moduly, které aplikace vytváří, mají navíc krátkou historii práce na nich.
- **Ve výběru** určuje, které Bible se objeví v nabídce Bible. Nabídka je seskupuje podle jazyka: nejdřív angličtina, pak další jazyky, pak původní jazyky.
- Nastavte výchozí Bibli a pořadí [komentářů](app:library#commentaries) a [slovníků](app:library#dictionaries).
- **Znovu prohledat** načte moduly přidané od spuštění aplikace.
- **Zobrazit v <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) nebo <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** otevře vaši složku modulů.
<!-- mac -->
- **Číst e-Sword X** zapíná a vypíná knihovnu e-Sword X.
- [I v e-Sword X](app:library#copies) uvádí moduly, které má aplikace i e-Sword X, a u každého, která kopie se čte. Výchozí je vlastní kopie aplikace. ⓘ vedle každé volby ji vysvětlí.
<!-- /mac -->

## Vestavěné moduly

Aplikace obsahuje tyto moduly, takže funguje i bez instalace čehokoli dalšího. Všechny jsou volné dílo, pokud tabulka neuvádí jinak. ⓘ u každého modulu ukáže jeho autory a zdroje.

| Modul | Zdroj |
|---|---|
| King James Version (KJV), se slovy Kristovými červeně | eBible.org a CrossWire |
| King James Version s čísly Strong's (KJV+) | eBible.org a CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | Spočítáno z KJV+ |
| Treasury of Scripture Knowledge (TSK), křížové odkazy | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, z Christian Classics Ethereal Library |
| Easton's Bible Dictionary | CrossWire, z Christian Classics Ethereal Library |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), se slovy Kristovými červeně | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Brentonova anglická Septuaginta (1844), s apokryfy | eBible.org |
| Brentonova řecká Septuaginta (1844), s apokryfy | eBible.org |
| Tyndalova Bible (1526–1534) | CrossWire, z Wikizdrojů |
| Ženevská Bible (1599) | CrossWire |
| Douay-Rheims Bible (Challonerova revize) | CrossWire |
| Latinská Vulgáta (Klementinská, 1592) | Clementine Vulgate Project |
| Syrský Nový zákon Pešita (1905) | CrossWire |
| Murdockův a Etheridgeův anglický překlad Nového zákona Pešity | CrossWire |
| Ginsburgova hebrejská Bible (1894) a Ginsburg+ slovo po slově | Projekt Ginsburg Hebrew Bible (Apache-2.0 a GPL-3.0); angličtina v Ginsburg+ z WLC+ |
| Miqra podle masory (MAM): hebrejský Starý zákon Aleppského kodexu a MAM+ slovo po slově | Hebrejské Wikizdroje (CC BY-SA); angličtina v MAM+ z WLC+ |
| Targum (aramejsky): Onkelos k Tóře, Jonatan k Prorokům, Targumy Spisů | Sefaria: Onkelos z Torat Emet, Mikraot Gedolot, Kroniky z Wikizdrojů |
| Targum Pseudo-Jonatan (aramejsky) | Sefaria, z Torat Emet |
| Targum Pseudo-Jonatan (anglicky): Etheridgeův překlad (1862) | Sefaria; jeden verš z jejího Community Translation (CC0) |
| Targum+ a Ps-Jon+: aramejský Targum a Targum Pseudo-Jonatan slovo po slově, s čísly Strong's a angličtinou. **Pouze pro nekomerční užití** (CC BY-NC) | Angličtina a čísla z WLC+ (STEPBible, CC BY), kde slovo odpovídá hebrejštině, jinak z Jastrowova slovníku (digitalizace Sefarie, CC BY-NC) |
| LXX-Brenton+: řecká Septuaginta slovo po slově, s apokryfy, čísly Strong's a angličtinou | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: Klementinská Vulgáta slovo po slově, s čísly Strong's a angličtinou. **Pouze pro nekomerční užití** (CC BY-NC-SA) | Značkovač Stanza, natrénovaný na treebanku PROIEL (CC BY-NC-SA); Whitaker's WORDS; čísla z WLC+, Byz+ a LXX-Brenton+ |
| Peshitta+: syrská Pešita slovo po slově, angličtina a čísla Strong's z řečtiny | Byz+ a STEPBible (CC BY), Murdockův a Etheridgeův překlad |
| Řecký NZ: byzantský majoritní text (Byz, 2018) | Robinson a Pierpont |
| Byz+: byzantský řecký NZ slovo po slově | Robinson a Pierpont; angličtina ze STEPBible (CC BY) |
| Leningradský kodex ve vydání Westminster (WLC), hebrejský Starý zákon, a WLC+ slovo po slově | Open Scriptures; angličtina v WLC+ ze STEPBible (CC BY) |
| Webster's Bible s čísly Strong's (Webster+) | eBible.org; čísla převzatá z KJV+ |
| Berean Standard Bible (BSB), se slovy Kristovými červeně | berean.bible |
| Berean Standard Bible s čísly Strong's (BSB+) | berean.bible, z jejích překladových tabulek |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, z Christian Classics Ethereal Library |
| Adam Clarke's Commentary on the Bible | CrossWire, z Wikizdrojů |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, z Wikizdrojů |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, z Wikizdrojů |
| Spurgeon's Treasury of David (Žalmy) | CrossWire, ze Spurgeon Archive |
| OpenBible.info Cross-References, odkazy, které čtenáři označili jako užitečné | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, z Christian Classics Ethereal Library |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, z Christian Classics Ethereal Library |
| Bible Places: kde které místo leží a verše, které ho zmiňují | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, vydání Akai Tsurugi (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), nezkrácený | Vydání Elirana Wonga |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, z Christian Classics Ethereal Library |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: patnáct map, od patriarchů, exodu a kmenů přes Davidovo království, rozdělená království a asyrskou, babylonskou a perskou říši až po Ježíšovu zemi a službu, Pavlovy cesty, sedm církví a Římskou říši, s plány Jeruzaléma ve Starém zákoně a v Ježíšově době | Nakresleno pro aplikaci, z OpenBible.info (CC BY), terénu NASA a USGS a Natural Earth |
| Dílo Josepha Flavia (Whistonův překlad): jeho Život, Starožitnosti, Válka židovská, Proti Apiónovi | Christian Classics Ethereal Library |
| Edersheim: The Life and Times of Jesus the Messiah | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (Forbushovo vydání, 1926) | Project Gutenberg |
| Bunyan: The Pilgrim's Progress, obě části | Christian Classics Ethereal Library |
| Bratr Vavřinec: The Practice of the Presence of God | Christian Classics Ethereal Library |
| Clarence Larkin: Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) a Rightly Dividing the Word (1921), s grafy jako obrázky | Skeny tištěných knih z Internet Archive |
| E. M. Bounds o modlitbě: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity a The Weapon of Prayer | Christian Classics Ethereal Library |
| Sheldon: In His Steps (1896) | Christian Classics Ethereal Library |
| Strong's Systematic Theology (1907), všechny tři svazky | Project Gutenberg |

<!-- mac -->
Pokud některý z nich má i e-Sword X, můžete místo toho číst jeho kopii: na obrazovce Knihovna zvolte vedle něj v části [I v e-Sword X](app:library#copies) **e-Sword X**. Tento seznam se zobrazuje, jen když je zapnuté **Číst e-Sword X**.
<!-- /mac -->

## Formáty

Aplikace čte formáty e-Sword X pro Mac:

| Přípona | Co obsahuje |
|---|---|
| `.bbli` | Bible |
| `.cmti` | Komentáře |
| `.dcti` | Slovníky |
| `.lexi` | Lexikony |
| `.refi` | Příručky a také mapy a časové osy |
| `.devi` | Pobožnosti |

Obrazovka Knihovna dává mapám a časovým osám vlastní kartu, stejně jako traktátům Talmudu.

Nečte formáty e-Sword pro Windows (`.bblx`, `.cmtx` atd.), EPUB ani moduly SWORD. Když modul existuje v obou formátech, stáhněte si ten pro Mac, i ve Windows: e-Sword pro Windows text svých modulů šifruje, takže ho aplikace nemůže číst.

## Přidávání modulů

<!-- mac -->
- **Z e-Swordu**: stáhněte je v okně Download v e-Sword X. Uloží se do jeho knihovny, kterou aplikace čte.
<!-- /mac -->
- **Odjinud**: zkopírujte soubor do své složky modulů (ne do podsložky). **Zobrazit v <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) nebo <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** na obrazovce Knihovna ji otevře.

Pak stiskněte **Znovu prohledat**.

Na telefonu nebo tabletu otevřete ☰ › Knihovna:

- **Ke stažení** nabízí další moduly: klepněte na tlačítko stažení vedle jednoho z nich.
- **Přidat ze Souborů** přidá soubor modulu, který máte v zařízení.
- Koš vedle modulu, který jste stáhli nebo přidali, ho odebere.

## Vytváření modulů

Některé texty nejsou ke stažení pro e-Sword. Skripty ve zdrojovém kódu aplikace (ne v aplikaci samotné) je vytvoří z bezplatných zdrojů. Potřebují Python 3, na Macu nebo ve Windows. Vytvořený modul vložte do své složky modulů a po **Znovu prohledat** se objeví. Jejich verše jsou číslované jako v KJV, takže ve Srovnání lícují vedle ní.

| Text | Zdroj |
|---|---|
| Targum (anglicky), Babylonský Talmud. Aramejský Targum a Pseudo-Jonatan jsou vestavěné; vytvořte je, jen pokud chcete místo nich sloučený text Sefarie | Sefaria |
| Bezův řecký Nový zákon (1598) a Beza 1598+ slovo po slově | textus-receptus.com, STEPBible |
| Latin+, Jeronýmova Vulgáta slovo po slově, s čísly Strong's (potřebuje Latin Vulgate z e-Swordu) | Stanza, Whitaker's WORDS, STEPBible |
| Targum+ a Ps-Jon+, slovo po slově. Oba jsou vestavěné; vytvořte je, jen pokud je chcete místo toho ze sloučeného textu Sefarie | Sefaria, Jastrow |
| Peshitta SEDRA: Pešita slovo po slově, se syrskými glosami a gramatikou ze SEDRA | ETCBC, SEDRA |
| Remešský Nový zákon (1582), přečtený z naskenované knihy | Internet Archive |
| Stephanův Textus Receptus (1550), TR 1550+ slovo po slově, a Greenova Modern King James Version v textu z roku 1993, jako MKJV 1993 (MKJV v e-Swordu je jeho revize z roku 1998); každý má své vlastní rozdíly oproti KJV | CrossWire, STEPBible |

Všechny jsou volné dílo nebo mají otevřenou licenci, kromě některých překladů ze Sefarie, glos SEDRA, Jastrowova slovníku a Textus Receptus, které jsou pouze pro nekomerční užití, a Modern King James Version, která je chráněna autorským právem. Pro osobní studium je to v pořádku.

## Bezplatné moduly, které stojí za to mít

Tyto moduly jsou volné dílo. Ty označené e-Sword pocházejí z okna Download v e-Sword X; ostatní jsou na [Bible Support](https://www.biblesupport.com) (bezplatné přihlášení).

**Bible**

- Greek NT INT+ (e-Sword): nejlepší samostatný nástroj pro řecký text za KJV a moderními překlady.
- Greek NT TR+ a WH+ (e-Sword): dva další řecké texty s čísly Strong's a gramatikou.
- Greek OT+ a Hebrew OT+ (e-Sword): Starý zákon v řečtině a hebrejštině, s čísly Strong's.

**Komentáře**

- Vincent's Word Studies (e-Sword): poznámky k řeckým slovům, verš po verši. Robertson's Word Pictures (e-Sword) je podobný, ale ne celý je volným dílem: jeho poslední dva svazky jsou v USA chráněny autorským právem až do let 2028 a 2029.
- The Cambridge Bible, Bullingerova Companion Bible a MacLarenovy Expositions (e-Sword); Lange a Meyer (Bible Support).

**Knihy a pobožnosti**

- Ante-Nicene Fathers, Kalvínova Instituce a Schaffova History of the Christian Church (e-Sword).
- Spurgeonova Faith's Checkbook a jeho kázání (Bible Support).

- Každý modul si stáhněte sami: moduly e-Swordu se nesmějí předávat dál, proto nekopírujte cizí.
- U děl chráněných autorským právem, jako jsou moderní překlady a komentáře, prodává licencované a kvalitní moduly [eStudySource](https://estudysource.com/).
- Knihu, která existuje jen jako EPUB nebo prostý text, je třeba nejdřív převést do `.refi`.

## Poděkování e-Swordu

Rick Meyers dává e-Sword zdarma od roku 2000 a ten vložil Boží slovo spolu s celoživotní zásobou komentářů, slovníků a lexikonů do rukou milionů lidí. Tato aplikace čte formáty e-Sword X a, pokud máte e-Sword X, i jeho knihovnu. Vděčí za to jeho práci. Děkujeme, Ricku.

- e-Sword je zdarma, ale není náš, abychom ho sdíleli. Jeho licence nedovoluje předávat jeho moduly dál, takže je aplikace nikdy nekopíruje a nic z e-Swordu do ní není zabudováno.
- Chcete-li jeho práci podpořit, navštivte [e-sword.net](https://www.e-sword.net/support.html).
