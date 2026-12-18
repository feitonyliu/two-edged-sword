<!-- source: library.md 2644b0a6e226 -->

# Raamatukogu

<!-- mac -->
Macis loeb rakendus Piibleid ja raamatuid kolmest kohast ega muuda neid kunagi:

| Kaust | Mis |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | Sinu moodulite kaust: mida sinna kopeerid, ja moodulid, mida koostad |
| Rakenduse sees | Sisseehitatud moodulid (allpool) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | e-Sword X-i kogu, kui sul on e-Sword X |

- Kui moodul on rohkem kui ühes kohas, kasutatakse selles loendis esimest, välja arvatud juhul, kui valid jaotises **Ka e-Sword X-is** e-Sword X-i koopia.
- e-Sword X-i pole vaja. Ilma selleta jäetakse see kaust vahele.
- e-Sword X-i kogu väljajätmiseks lülita raamatukogu ekraanil välja **Loe e-Sword X-i**.
<!-- /mac -->

<!-- windows -->
Windowsis loeb rakendus Piibleid ja raamatuid kahest kohast ega muuda neid kunagi:

| Kaust | Mis |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | Sinu moodulite kaust: mida sinna kopeerid, ja moodulid, mida koostad |
| Rakenduse sees | Sisseehitatud moodulid (allpool) |

Kui moodul on mõlemas, kasutatakse sinu moodulite kausta koopiat.
<!-- /windows -->

<!-- github -->
**Sisukord:** [Raamatukogu ekraan](#the-library-screen) · [Sisseehitatud moodulid](#built-in-modules) · [Vormingud](#formats) · [Moodulite lisamine](#adding-modules) · [Moodulite koostamine](#building-modules) · [Tasuta moodulid, mida tasub omada](#free-modules-worth-having) · [Tänu e-Swordile](#thanks-to-e-sword)
<!-- /github -->

## Raamatukogu ekraan

- See loetleb kõik moodulid koos nende suuruse ja omadustega. Mooduli kõrval olev ⓘ näitab selle kirjeldust, tingimusi (avalik omand, avatud litsents, mitteäriline või isiklik kasutus) ja seda, millisest kaustast see pärineb. Rakenduse koostatud moodulitel on ka lühike töö ajalugu.
- **Valijas** valib, millised Piiblid ilmuvad Piibli menüüsse. Menüü rühmitab need keele järgi: kõigepealt inglise, siis teised keeled, siis algkeeled.
- Määra vaikimisi Piibel ning [kommentaaride](app:library#commentaries) ja [sõnaraamatute](app:library#dictionaries) järjekord.
- **Skaneeri uuesti** leiab moodulid, mis on lisatud pärast rakenduse käivitamist.
- **Näita rakenduses <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) või <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** avab sinu moodulite kausta.
<!-- mac -->
- **Loe e-Sword X-i** lülitab e-Sword X-i kogu sisse või välja.
- [Ka e-Sword X-is](app:library#copies) loetleb moodulid, mis on nii rakendusel kui ka e-Sword X-il, ja selle, milline koopia igaühe puhul loetakse. Vaikimisi on rakenduse enda koopia. Iga valiku kõrval olev ⓘ selgitab seda.
<!-- /mac -->

## Sisseehitatud moodulid

Rakendusega on kaasas need moodulid, nii et see töötab ka siis, kui midagi muud pole paigaldatud. Kõik on avalik omand, kui tabel ei ütle teisiti. Iga mooduli ⓘ näitab selle tänusõnu.

| Moodul | Allikas |
|---|---|
| King James Version (KJV), Kristuse sõnad punaselt | eBible.org ja CrossWire |
| King James Version Strong'i numbritega (KJV+) | eBible.org ja CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | Loendatud KJV+ põhjal |
| Treasury of Scripture Knowledge (TSK), ristviited | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, Christian Classics Ethereal Library'st |
| Easton's Bible Dictionary | CrossWire, Christian Classics Ethereal Library'st |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), Kristuse sõnad punaselt | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Brentoni ingliskeelne Septuaginta (1844), koos apokrüüfidega | eBible.org |
| Brentoni kreekakeelne Septuaginta (1844), koos apokrüüfidega | eBible.org |
| Tyndale'i Piibel (1526–1534) | CrossWire, Wikisource'ist |
| Genfi Piibel (1599) | CrossWire |
| Douay-Rheimsi Piibel (Challoneri redaktsioon) | CrossWire |
| Ladina Vulgata (Clementina, 1592) | Clementine Vulgate Project |
| Süüria Pešitta Uus Testament (1905) | CrossWire |
| Murdocki ja Etheridge'i ingliskeelsed Pešitta Uue Testamendi tõlked | CrossWire |
| Ginsburgi heebrea Piibel (1894) ja sõnasõnaline Ginsburg+ | Ginsburg Hebrew Bible project (Apache-2.0 ja GPL-3.0); Ginsburg+ inglise tekst WLC+-ist |
| Miqra according to the Masorah (MAM): Aleppo koodeksi heebrea Vana Testament ja sõnasõnaline MAM+ | Heebreakeelne Wikisource (CC BY-SA); MAM+ inglise tekst WLC+-ist |
| Targum (aramea): Onkelos Toora kohta, Jonathan Prohvetite kohta, Kirjutiste targumid | Sefaria: Torat Emeti Onkelos, Mikraot Gedolot, Wikisource'i Kroonikad |
| Targum Pseudo-Jonathan (aramea) | Sefaria, Torat Emetist |
| Targum Pseudo-Jonathan (inglise): Etheridge'i tõlge (1862) | Sefaria; üks salm selle kogukonnatõlkest (CC0) |
| Targum+ ja Ps-Jon+: aramea Targum ja Targum Pseudo-Jonathan sõnasõnaliselt, Strong'i numbrite ja inglise tekstiga. **Ainult mitteäriliseks kasutuseks** (CC BY-NC) | Inglise tekst ja numbrid WLC+-ist (STEPBible, CC BY), kus sõna vastab heebrea sõnale, muidu Jastrow' sõnaraamatust (Sefaria digiteering, CC BY-NC) |
| LXX-Brenton+: kreeka Septuaginta sõnasõnaliselt, koos apokrüüfide, Strong'i numbrite ja inglise tekstiga | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: Clementina Vulgata sõnasõnaliselt, Strong'i numbrite ja inglise tekstiga. **Ainult mitteäriliseks kasutuseks** (CC BY-NC-SA) | Stanza märgendaja, treenitud PROIEL-i puudepangal (CC BY-NC-SA); Whitaker's WORDS; numbrid WLC+-ist, Byz+-ist ja LXX-Brenton+-ist |
| Peshitta+: süüria Pešitta sõnasõnaliselt, inglise tekst ja Strong'i numbrid kreeka tekstist | Byz+ ja STEPBible (CC BY), Murdocki ja Etheridge'i tõlked |
| Greek NT: Byzantine Majority Text (Byz, 2018) | Robinson ja Pierpont |
| Byz+: Bütsantsi kreeka Uus Testament sõnasõnaliselt | Robinson ja Pierpont; inglise tekst STEPBible'ist (CC BY) |
| Westminster Leningrad Codex (WLC), heebrea Vana Testament, ja sõnasõnaline WLC+ | Open Scriptures; WLC+ inglise tekst STEPBible'ist (CC BY) |
| Websteri Piibel Strong'i numbritega (Webster+) | eBible.org; numbrid üle võetud KJV+-ist |
| Berean Standard Bible (BSB), Kristuse sõnad punaselt | berean.bible |
| Berean Standard Bible Strong'i numbritega (BSB+) | berean.bible, selle tõlketabelitest |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, Christian Classics Ethereal Library'st |
| Adam Clarke's Commentary on the Bible | CrossWire, Wikisource'ist |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, Wikisource'ist |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, Wikisource'ist |
| Spurgeon's Treasury of David (Psalmid) | CrossWire, Spurgeon Archive'ist |
| OpenBible.info Cross-References, lingid, mida lugejad on kasulikuks hinnanud | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, Christian Classics Ethereal Library'st |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, Christian Classics Ethereal Library'st |
| Bible Places: kus iga koht asub ja salmid, mis seda nimetavad | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, Akai Tsurugi väljaanne (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), lühendamata | Eliran Wongi väljaanne |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, Christian Classics Ethereal Library'st |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: viisteist kaarti, alates patriarhidest, väljarändamisest ja suguharudest Taaveti kuningriigi, jagatud kuningriikide ning Assüüria, Babüloonia ja Pärsia impeeriumi kaudu Jeesuse maa ja teenistuse, Pauluse reiside, seitsme koguduse ja Rooma impeeriumini, lisaks Jeruusalemma plaanid Vana Testamendi ajal ja Jeesuse päevil | Joonistatud rakenduse jaoks OpenBible.info (CC BY), NASA ja USGS-i maastikuandmete ning Natural Earthi põhjal |
| The Works of Flavius Josephus (Whistoni tõlge): tema elulugu, „Juudi muinasaja“, „Juudi sõda“, „Apioni vastu“ | Christian Classics Ethereal Library |
| Edersheim, The Life and Times of Jesus the Messiah | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (Forbushi väljaanne, 1926) | Project Gutenberg |
| Bunyan, The Pilgrim's Progress, mõlemad osad | Christian Classics Ethereal Library |
| Vend Lawrence, The Practice of the Presence of God | Christian Classics Ethereal Library |
| Clarence Larkini Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) ja Rightly Dividing the Word (1921), nende joonised piltidena | Internet Archive'i skaneeringud trükitud raamatutest |
| E. M. Bounds palvest: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity ja The Weapon of Prayer | Christian Classics Ethereal Library |
| Sheldon, In His Steps (1896) | Christian Classics Ethereal Library |
| Strong's Systematic Theology (1907), kõik kolm köidet | Project Gutenberg |

<!-- mac -->
Kui ka e-Sword X-il on mõni neist, võid lugeda selle koopiat: vali raamatukogu ekraanil jaotises [Ka e-Sword X-is](app:library#copies) selle kõrval **e-Sword X**. See loend on nähtav ainult siis, kui **Loe e-Sword X-i** on sees.
<!-- /mac -->

## Vormingud

Rakendus loeb e-Sword X-i Maci vorminguid:

| Laiend | Mis |
|---|---|
| `.bbli` | Piiblid |
| `.cmti` | Kommentaarid |
| `.dcti` | Sõnaraamatud |
| `.lexi` | Leksikonid |
| `.refi` | Teatmeteosed ning kaardid ja ajajooned |
| `.devi` | Mõtiskluste raamatud |

Raamatukogu ekraan annab kaartidele ja ajajoontele oma kaardi, samuti Talmudi traktaatidele.

See ei loe Windowsi e-Swordi vorminguid (`.bblx`, `.cmtx` jne), EPUB-i ega SWORD-mooduleid. Kui moodul on saadaval mõlemas vormingus, hangi Maci oma, ka Windowsis: Windowsi e-Sword krüpteerib oma moodulite teksti, nii et rakendus ei saa seda lugeda.

## Moodulite lisamine

<!-- mac -->
- **e-Swordist**: laadi need alla e-Sword X-i allalaadimisaknas. Need lähevad selle kogusse, mida rakendus loeb.
<!-- /mac -->
- **Mujalt**: kopeeri fail oma moodulite kausta (mitte alamkausta). Raamatukogu ekraanil olev **Näita rakenduses <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) või <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** avab selle.

Seejärel vajuta **Skaneeri uuesti**.

Telefonis või tahvelarvutis ava ☰ › Raamatukogu:

- **Allalaadimiseks** loetleb rohkem mooduleid: puuduta mooduli kõrval olevat allalaadimisnuppu.
- **Lisa failidest** lisab moodulifaili, mis on sul seadmes.
- Allalaaditud või lisatud mooduli kõrval olev prügikast eemaldab selle.

## Moodulite koostamine

Mõned tekstid pole e-Swordi allalaaditavad. Rakenduse lähtekoodis (mitte rakenduses endas) olevad skriptid koostavad need tasuta allikatest. Need vajavad Python 3-e, Macis või Windowsis. Pane koostatud moodul oma moodulite kausta ja see ilmub pärast nuppu **Skaneeri uuesti**. Nende salmid on nummerdatud nagu KJV-s, nii et Võrdle ekraanil joonduvad need selle kõrvale.

| Tekst | Allikas |
|---|---|
| Targum (inglise), Babüloni Talmud. Aramea Targum ja Pseudo-Jonathan on sisse ehitatud; koosta need ainult siis, kui soovid selle asemel Sefaria ühendatud teksti | Sefaria |
| Beza kreeka Uus Testament (1598) ja sõnasõnaline Beza 1598+ | textus-receptus.com, STEPBible |
| Latin+, Hieronymuse Vulgata sõnasõnaliselt, Strong'i numbritega (vajab e-Swordi ladina Vulgatat) | Stanza, Whitaker's WORDS, STEPBible |
| Targum+ ja Ps-Jon+, sõnasõnaliselt. Mõlemad on sisse ehitatud; koosta need ainult siis, kui soovid neid hoopis Sefaria ühendatud tekstist | Sefaria, Jastrow |
| Peshitta SEDRA: Pešitta sõnasõnaliselt, SEDRA süüriakeelsete sõnaseletuste ja grammatikaga | ETCBC, SEDRA |
| Rheimsi Uus Testament (1582), loetud skaneeritud raamatust | Internet Archive |
| Stephanuse Textus Receptus (1550), sõnasõnaline TR 1550+ ja Greeni Modern King James Version 1993. aasta tekstina, nimega MKJV 1993 (e-Swordi MKJV on tema 1998. aasta redaktsioon); igaühel on oma erinevused KJV-st | CrossWire, STEPBible |

Kõik on avalik omand või avatud litsentsiga, välja arvatud mõned Sefaria tõlked, SEDRA sõnaseletused, Jastrow' sõnaraamat ja Textus Receptus, mis on ainult mitteäriliseks kasutuseks, ning Modern King James Version, mis on autoriõigusega kaitstud. Isiklikuks uurimiseks sobib.

## Tasuta moodulid, mida tasub omada

Need on avalik omand. e-Swordiga märgitud tulevad e-Sword X-i allalaadimisaknast; ülejäänud on saidil [Bible Support](https://www.biblesupport.com) (tasuta sisselogimine).

**Piiblid**

- Greek NT INT+ (e-Sword): parim üksik tööriist KJV ja tänapäevaste tõlgete taga oleva kreeka teksti jaoks.
- Greek NT TR+ ja WH+ (e-Sword): veel kaks kreeka teksti Strong'i numbrite ja grammatikaga.
- Greek OT+ ja Hebrew OT+ (e-Sword): Vana Testament kreeka ja heebrea keeles, Strong'i numbritega.

**Kommentaarid**

- Vincent's Word Studies (e-Sword): märkused kreeka sõnade kohta, salm salmi haaval. Robertson's Word Pictures (e-Sword) on sarnane, kuid mitte täielikult avalik omand: selle kaks viimast köidet on USA-s autoriõigusega kaitstud kuni 2028. ja 2029. aastani.
- The Cambridge Bible, Bullingeri Companion Bible ja MacLareni Expositions (e-Sword); Lange ja Meyer (Bible Support).

**Raamatud ja mõtisklused**

- The Ante-Nicene Fathers, Calvini Institutes ja Schaffi History of the Christian Church (e-Sword).
- Spurgeoni Faith's Checkbook ja tema jutlused (Bible Support).

- Laadi iga moodul ise alla: e-Swordi mooduleid ei tohi edasi anda, nii et ära kopeeri kellegi teise omi.
- Autoriõigusega kaitstud teoste, näiteks tänapäevaste tõlgete ja kommentaaride jaoks müüb [eStudySource](https://estudysource.com/) litsentsitud kvaliteetseid mooduleid.
- Raamat, mis on olemas ainult EPUB-i või lihttekstina, tuleb kõigepealt teisendada `.refi`-failiks.

## Tänu e-Swordile

Rick Meyers on andnud e-Swordi tasuta alates 2000. aastast ja see on pannud Jumala Sõna koos terve eluaja jagu kommentaaride, sõnaraamatute ja leksikonidega miljonite inimeste kätte. See rakendus loeb e-Sword X-i vorminguid ja, kui sul on e-Sword X, selle kogu. See võlgneb selle tema tööle. Aitäh, Rick!

- e-Sword on tasuta, kuid see pole meie jagada. Selle litsents ei luba selle mooduleid edasi anda, seega ei kopeeri rakendus neid kunagi ja midagi e-Swordist pole sellesse sisse ehitatud.
- Tema töö toetamiseks vaata [e-sword.net](https://www.e-sword.net/support.html).
