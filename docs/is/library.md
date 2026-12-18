<!-- source: library.md 2644b0a6e226 -->

# Safn

<!-- mac -->
Á Mac les forritið Biblíur og bækur frá þremur stöðum, og breytir þeim aldrei:

| Mappa | Hvað |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | Einingamappan þín: það sem þú afritar í hana, og einingar sem þú smíðar |
| Inni í forritinu | Innbyggðu einingarnar (hér að neðan) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | Safn e-Sword X, ef þú átt e-Sword X |

- Þar sem fleiri en einn staður hefur einingu er sá fyrsti í þessum lista notaður, nema þú veljir afrit e-Sword X undir **Einnig í e-Sword X**.
- e-Sword X er ekki nauðsynlegt. Án þess er þeirri möppu sleppt.
- Til að sleppa safni e-Sword X skaltu slökkva á **Lesa e-Sword X** á safnskjánum.
<!-- /mac -->

<!-- windows -->
Í Windows les forritið Biblíur og bækur frá tveimur stöðum, og breytir þeim aldrei:

| Mappa | Hvað |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | Einingamappan þín: það sem þú afritar í hana, og einingar sem þú smíðar |
| Inni í forritinu | Innbyggðu einingarnar (hér að neðan) |

Þar sem báðir staðir hafa einingu er afritið í einingamöppunni þinni notað.
<!-- /windows -->

<!-- github -->
**Efni:** [Safnskjárinn](#the-library-screen) · [Innbyggðar einingar](#built-in-modules) · [Snið](#formats) · [Að bæta við einingum](#adding-modules) · [Að smíða einingar](#building-modules) · [Ókeypis einingar sem vert er að eiga](#free-modules-worth-having) · [Þakkir til e-Sword](#thanks-to-e-sword)
<!-- /github -->

## Safnskjárinn

- Hann sýnir hverja einingu, með stærð hennar og eiginleikum. ⓘ við hlið einingar sýnir lýsingu hennar, skilmála (almenningseign, opið leyfi, ekki í hagnaðarskyni eða til einkanota) og úr hvaða möppu hún kom. Einingarnar sem forritið smíðar hafa líka stutta sögu verksins.
- **Í valmynd** velur hvaða Biblíur birtast í Biblíuvalmyndinni. Valmyndin flokkar þær eftir tungumáli: enska fyrst, síðan önnur tungumál, síðan frummálin.
- Veldu sjálfgefnu Biblíuna, og röð [skýringarrita](app:library#commentaries) og [orðabóka](app:library#dictionaries).
- **Skanna aftur** finnur einingar sem bætt hefur verið við síðan forritið ræstist.
- **Sýna í <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) eða <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** opnar einingamöppuna þína.
<!-- mac -->
- **Lesa e-Sword X** kveikir eða slekkur á safni e-Sword X.
- [Einnig í e-Sword X](app:library#copies) sýnir einingarnar sem bæði forritið og e-Sword X hafa, og hvaða afrit er lesið fyrir hverja. Eigið afrit forritsins er sjálfgefið. ⓘ við hlið hvers vals útskýrir það.
<!-- /mac -->

## Innbyggðar einingar

Þessar fylgja forritinu, svo það virkar án þess að nokkuð annað sé sett upp. Allar eru í almenningseign nema taflan segi annað. ⓘ hverrar einingar sýnir þakkir hennar.

| Eining | Frá |
|---|---|
| King James Version (KJV), með orð Krists í rauðu | eBible.org og CrossWire |
| King James Version með Strong-tölum (KJV+) | eBible.org og CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | Talið úr KJV+ |
| Treasury of Scripture Knowledge (TSK), millivísanirnar | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, úr Christian Classics Ethereal Library |
| Easton's Bible Dictionary | CrossWire, úr Christian Classics Ethereal Library |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), með orð Krists í rauðu | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Ensk Sjötíumannaþýðing Brentons (1844), með apókrýfu bókunum | eBible.org |
| Grísk Sjötíumannaþýðing Brentons (1844), með apókrýfu bókunum | eBible.org |
| Biblía Tyndales (1526–1534) | CrossWire, úr Wikiheimild |
| Genfarbiblían (1599) | CrossWire |
| Douay-Rheims Bible (endurskoðun Challoners) | CrossWire |
| Latneska Vulgata (Clementina, 1592) | Clementine Vulgate Project |
| Sýrlenska Peshitta Nýja testamentið (1905) | CrossWire |
| Enskar þýðingar Murdocks og Etheridges á Peshitta Nýja testamentinu | CrossWire |
| Hebresk Biblía Ginsburgs (1894), og Ginsburg+ orð fyrir orð | Ginsburg Hebrew Bible project (Apache-2.0 og GPL-3.0); enskan í Ginsburg+ úr WLC+ |
| Miqra according to the Masorah (MAM): hebreska Gamla testamentið úr Aleppo-handritinu, og MAM+ orð fyrir orð | Hebreska Wikiheimild (CC BY-SA); enskan í MAM+ úr WLC+ |
| Targúm (arameíska): Onkelos um Mósebækurnar, Jónatan um spámennina, targúmar ritanna | Sefaria: Onkelos frá Torat Emet, Mikraot Gedolot, Kroníkubækurnar frá Wikiheimild |
| Targúm Pseudo-Jónatans (arameíska) | Sefaria, frá Torat Emet |
| Targúm Pseudo-Jónatans (enska): þýðing Etheridges (1862) | Sefaria; eitt vers úr Community Translation hennar (CC0) |
| Targum+ og Ps-Jon+: arameíska targúmið og Targúm Pseudo-Jónatans orð fyrir orð, með Strong-tölum og ensku. **Aðeins til notkunar sem ekki er í hagnaðarskyni** (CC BY-NC) | Enska og tölur úr WLC+ (STEPBible, CC BY) þar sem orð samsvarar hebreskunni, annars úr orðabók Jastrows (stafræn útgáfa Sefaria, CC BY-NC) |
| LXX-Brenton+: gríska Sjötíumannaþýðingin orð fyrir orð, með apókrýfu bókunum, Strong-tölum og ensku | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: Vulgata Clementina orð fyrir orð, með Strong-tölum og ensku. **Aðeins til notkunar sem ekki er í hagnaðarskyni** (CC BY-NC-SA) | Merkingarforrit Stanza, þjálfað á PROIEL-trjábankanum (CC BY-NC-SA); Whitaker's WORDS; tölur úr WLC+, Byz+ og LXX-Brenton+ |
| Peshitta+: sýrlenska Peshitta orð fyrir orð, enskan og Strong-tölurnar úr grískunni | Byz+ og STEPBible (CC BY), þýðingar Murdocks og Etheridges |
| Grískt NT: Byzantine Majority Text (Byz, 2018) | Robinson og Pierpont |
| Byz+: býsanska gríska NT orð fyrir orð | Robinson og Pierpont; enska úr STEPBible (CC BY) |
| Westminster Leningrad Codex (WLC), hebreska Gamla testamentið, og WLC+ orð fyrir orð | Open Scriptures; enskan í WLC+ úr STEPBible (CC BY) |
| Webster's Bible með Strong-tölum (Webster+) | eBible.org; tölurnar fluttar úr KJV+ |
| Berean Standard Bible (BSB), með orð Krists í rauðu | berean.bible |
| Berean Standard Bible með Strong-tölum (BSB+) | berean.bible, úr þýðingartöflum hennar |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, úr Christian Classics Ethereal Library |
| Adam Clarke's Commentary on the Bible | CrossWire, úr Wikiheimild |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, úr Wikiheimild |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, úr Wikiheimild |
| Spurgeon's Treasury of David (Sálmarnir) | CrossWire, úr Spurgeon Archive |
| OpenBible.info Cross-References, tenglarnir sem lesendur kusu gagnlega | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, úr Christian Classics Ethereal Library |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, úr Christian Classics Ethereal Library |
| Bible Places: hvar hver staður er, og versin sem nefna hann | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, útgáfa Akai Tsurugi (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), óstytt | Útgáfa Eliran Wong |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, úr Christian Classics Ethereal Library |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: fimmtán kort, frá ættfeðrunum, brottförinni frá Egyptalandi og ættkvíslunum, um ríki Davíðs, klofnu ríkin og veldi Assýríumanna, Babýloníumanna og Persa, til lands Jesú og þjónustu hans, ferða Páls, kirknanna sjö og Rómaveldis, með uppdráttum af Jerúsalem á tímum Gamla testamentisins og á dögum Jesú | Teiknuð fyrir forritið, úr OpenBible.info (CC BY), landslagsgögnum NASA og USGS og Natural Earth |
| The Works of Flavius Josephus (þýðing Whistons): ævisaga hans, Antiquities, Wars of the Jews, Against Apion | Christian Classics Ethereal Library |
| The Life and Times of Jesus the Messiah eftir Edersheim | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (útgáfa Forbush, 1926) | Project Gutenberg |
| The Pilgrim's Progress eftir Bunyan, báðir hlutar | Christian Classics Ethereal Library |
| The Practice of the Presence of God eftir Bróður Lawrence | Christian Classics Ethereal Library |
| Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) og Rightly Dividing the Word (1921) eftir Clarence Larkin, með skýringarmyndum þeirra sem myndum | Skannanir Internet Archive af prentuðu bókunum |
| E. M. Bounds um bæn: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity og The Weapon of Prayer | Christian Classics Ethereal Library |
| In His Steps eftir Sheldon (1896) | Christian Classics Ethereal Library |
| Systematic Theology eftir Strong (1907), öll þrjú bindin | Project Gutenberg |

<!-- mac -->
Ef e-Sword X hefur líka eina af þessum geturðu lesið afrit þess í staðinn: veldu **e-Sword X** við hlið hennar undir [Einnig í e-Sword X](app:library#copies) á safnskjánum. Sá listi birtist aðeins á meðan kveikt er á **Lesa e-Sword X**.
<!-- /mac -->

## Snið

Forritið les Mac-snið e-Sword X:

| Ending | Hvað |
|---|---|
| `.bbli` | Biblíur |
| `.cmti` | Skýringarrit |
| `.dcti` | Orðabækur |
| `.lexi` | Orðasöfn |
| `.refi` | Uppflettirit, og landakort og tímalínur |
| `.devi` | Hugvekjur |

Safnskjárinn gefur landakortum og tímalínum sitt eigið spjald, og ritum Talmúd líka.

Það les ekki snið e-Sword fyrir Windows (`.bblx`, `.cmtx` og svo framvegis), EPUB eða SWORD-einingar. Þar sem eining er til á báðum sniðum skaltu sækja Mac-útgáfuna, líka í Windows: e-Sword fyrir Windows dulkóðar texta eininga sinna, svo forritið getur ekki lesið hann.

## Að bæta við einingum

<!-- mac -->
- **Frá e-Sword**: sæktu þær í Download-glugga e-Sword X. Þær fara í safn þess, sem forritið les.
<!-- /mac -->
- **Annars staðar frá**: afritaðu skrána í einingamöppuna þína (ekki í undirmöppu). **Sýna í <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) eða <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** á safnskjánum opnar hana.

Ýttu síðan á **Skanna aftur**.

Í síma eða spjaldtölvu, opnaðu ☰ › Safn:

- **Til að sækja** sýnir fleiri einingar: ýttu á niðurhalshnappinn við hlið einnar.
- **Bæta við úr skrám** bætir við einingaskrá sem þú átt á tækinu.
- Ruslafatan við hlið einingar sem þú sóttir eða bættir við fjarlægir hana.

## Að smíða einingar

Sumir textar eru ekki til niðurhals í e-Sword. Skriftur í frumkóða forritsins (ekki í forritinu sjálfu) smíða þá úr ókeypis heimildum. Þær þurfa Python 3, á Mac eða í Windows. Settu smíðaða einingu í einingamöppuna þína og hún birtist eftir **Skanna aftur**. Vers þeirra eru tölusett eins og í KJV, svo þau raðast við hlið hennar í Bera saman.

| Texti | Frá |
|---|---|
| Targúm (enska), Babýlonska Talmúd. Arameíska targúmið og Pseudo-Jónatan eru innbyggð; smíðaðu þau aðeins ef þú vilt sameinaðan texta Sefaria í staðinn | Sefaria |
| Gríska Nýja testamentið eftir Beza (1598), og Beza 1598+ orð fyrir orð | textus-receptus.com, STEPBible |
| Latin+, Vulgata Hieronýmusar orð fyrir orð, með Strong-tölum (þarfnast Latin Vulgate frá e-Sword) | Stanza, Whitaker's WORDS, STEPBible |
| Targum+ og Ps-Jon+, orð fyrir orð. Báðar eru innbyggðar; smíðaðu þær aðeins ef þú vilt fá þær úr sameinuðum texta Sefaria í staðinn | Sefaria, Jastrow |
| Peshitta SEDRA: Peshitta orð fyrir orð, með sýrlenskum orðskýringum og málfræði SEDRA | ETCBC, SEDRA |
| Rheims-Nýja testamentið (1582), lesið úr skannaðri bókinni | Internet Archive |
| Textus Receptus Stephanusar (1550), TR 1550+ orð fyrir orð, og Modern King James Version eftir Green í texta sínum frá 1993, sem MKJV 1993 (MKJV í e-Sword er endurskoðun hans frá 1998); hver hefur sín eigin frávik frá KJV | CrossWire, STEPBible |

Allar eru í almenningseign eða með opnu leyfi, nema sumar þýðingar Sefaria, orðskýringar SEDRA, orðabók Jastrows og Textus Receptus, sem eru aðeins til notkunar sem ekki er í hagnaðarskyni, og Modern King James Version, sem er háð höfundarrétti. Einkanám er í lagi.

## Ókeypis einingar sem vert er að eiga

Þessar eru í almenningseign. Þær sem merktar eru e-Sword koma úr Download-glugga e-Sword X; hinar eru á [Bible Support](https://www.biblesupport.com) (ókeypis innskráning).

**Biblíur**

- Greek NT INT+ (e-Sword): besta einstaka tólið fyrir grískuna á bak við KJV og nútímaþýðingar.
- Greek NT TR+ og WH+ (e-Sword): tveir grískir textar til viðbótar með Strong-tölum og málfræði.
- Greek OT+ og Hebrew OT+ (e-Sword): Gamla testamentið á grísku og hebresku, með Strong-tölum.

**Skýringarrit**

- Vincent's Word Studies (e-Sword): athugasemdir um grísku orðin, vers fyrir vers. Robertson's Word Pictures (e-Sword) er svipað, en ekki allt í almenningseign: síðustu tvö bindi þess eru háð höfundarrétti í Bandaríkjunum til 2028 og 2029.
- The Cambridge Bible, Companion Bible eftir Bullinger og Expositions eftir MacLaren (e-Sword); Lange og Meyer (Bible Support).

**Bækur og hugvekjur**

- The Ante-Nicene Fathers, Institutes eftir Calvin og History of the Christian Church eftir Schaff (e-Sword).
- Faith's Checkbook eftir Spurgeon og prédikanir hans (Bible Support).

- Sæktu hverja einingu sjálf(ur): einingar e-Sword má ekki láta ganga áfram, svo ekki afrita einingar einhvers annars.
- Fyrir höfundarréttarvarin verk, eins og nútímaþýðingar og skýringarrit, selur [eStudySource](https://estudysource.com/) vandaðar einingar með leyfi.
- Bók sem er aðeins til sem EPUB eða hreinn texti verður fyrst að breyta í `.refi`.

## Þakkir til e-Sword

Rick Meyers hefur gefið e-Sword ókeypis síðan árið 2000, og það hefur lagt orð Guðs, ásamt ævistarfi af skýringarritum, orðabókum og orðasöfnum, í hendur milljóna. Þetta forrit les snið e-Sword X og, ef þú átt e-Sword X, safn þess. Það á verki hans það að þakka. Takk, Rick.

- e-Sword er ókeypis, en það er ekki okkar að deila því. Leyfi þess heimilar ekki að einingum þess sé dreift áfram, svo forritið afritar þær aldrei, og ekkert úr e-Sword er innbyggt í það.
- Til að styðja verk hans, sjá [e-sword.net](https://www.e-sword.net/support.html).
