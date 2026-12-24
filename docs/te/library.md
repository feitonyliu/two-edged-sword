<!-- source: library.md 2644b0a6e226 -->

# లైబ్రరీ

<!-- mac -->
Mac లో, యాప్ బైబిళ్ళను, పుస్తకాలను మూడు చోట్ల నుంచి చదువుతుంది, వాటిని ఎప్పుడూ మార్చదు:

| ఫోల్డర్ | ఏమిటి |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | మీ మాడ్యూల్స్ ఫోల్డర్: మీరు కాపీ చేసేవి, మీరు తయారుచేసే మాడ్యూల్స్ |
| యాప్ లోపల | అంతర్నిర్మిత మాడ్యూల్స్ (కింద చూడండి) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | మీ దగ్గర e-Sword X ఉంటే, దాని లైబ్రరీ |

- ఒక మాడ్యూల్ ఒకటి కంటే ఎక్కువ చోట్ల ఉంటే, ఈ జాబితాలో మొదటిది వాడబడుతుంది, మీరు **e-Sword Xలో కూడా** కింద e-Sword X ప్రతిని ఎంచుకుంటే తప్ప.
- e-Sword X అవసరం లేదు. అది లేకపోతే, ఆ ఫోల్డర్ దాటవేయబడుతుంది.
- e-Sword X లైబ్రరీని వదిలివేయడానికి, లైబ్రరీ స్క్రీన్‌లో **e-Sword X చదవండి** ఆఫ్ చేయండి.
<!-- /mac -->

<!-- windows -->
Windows లో, యాప్ బైబిళ్ళను, పుస్తకాలను రెండు చోట్ల నుంచి చదువుతుంది, వాటిని ఎప్పుడూ మార్చదు:

| ఫోల్డర్ | ఏమిటి |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | మీ మాడ్యూల్స్ ఫోల్డర్: మీరు కాపీ చేసేవి, మీరు తయారుచేసే మాడ్యూల్స్ |
| యాప్ లోపల | అంతర్నిర్మిత మాడ్యూల్స్ (కింద చూడండి) |

ఒక మాడ్యూల్ రెండు చోట్లా ఉంటే, మీ మాడ్యూల్స్ ఫోల్డర్‌లోని ప్రతి వాడబడుతుంది.
<!-- /windows -->

<!-- github -->
**విషయ సూచిక:** [లైబ్రరీ స్క్రీన్](#the-library-screen) · [అంతర్నిర్మిత మాడ్యూల్స్](#built-in-modules) · [ఫార్మాట్‌లు](#formats) · [మాడ్యూల్స్ జోడించడం](#adding-modules) · [మాడ్యూల్స్ తయారుచేయడం](#building-modules) · [ఉంచుకోదగిన ఉచిత మాడ్యూల్స్](#free-modules-worth-having) · [e-Sword కు కృతజ్ఞతలు](#thanks-to-e-sword)
<!-- /github -->

## లైబ్రరీ స్క్రీన్

- ఇది ప్రతి మాడ్యూల్‌ను, దాని పరిమాణం, సౌకర్యాలతో చూపిస్తుంది. ఒకదాని పక్కన ఉన్న ⓘ దాని వివరణ, దాని నిబంధనలు (పబ్లిక్ డొమైన్, బహిరంగ అనుమతి, వాణిజ్యేతర లేదా వ్యక్తిగత వాడకం), అది ఏ ఫోల్డర్ నుంచి వచ్చిందో చూపిస్తుంది. యాప్ తయారుచేసే మాడ్యూల్స్‌కు ఆ పని యొక్క చిన్న చరిత్ర కూడా ఉంటుంది.
- **ఎంపిక జాబితాలో** బైబిలు మెనూలో ఏ బైబిళ్ళు కనిపించాలో ఎంచుకుంటుంది. మెనూ వాటిని భాష వారీగా సమూహపరుస్తుంది: మొదట ఇంగ్లీష్, తర్వాత ఇతర భాషలు, తర్వాత మూల భాషలు.
- డిఫాల్ట్ బైబిలును, [వ్యాఖ్యానాలు](app:library#commentaries), [నిఘంటువుల](app:library#dictionaries) క్రమాన్ని సెట్ చేయండి.
- **మళ్లీ స్కాన్** యాప్ ప్రారంభమైన తర్వాత జోడించిన మాడ్యూల్స్‌ను తీసుకుంటుంది.
- **<!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) లేదా <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->లో చూపించండి** మీ మాడ్యూల్స్ ఫోల్డర్‌ను తెరుస్తుంది.
<!-- mac -->
- **e-Sword X చదవండి** e-Sword X లైబ్రరీని ఆన్ లేదా ఆఫ్ చేస్తుంది.
- [e-Sword Xలో కూడా](app:library#copies) యాప్‌కు, e-Sword X కు రెండింటికీ ఉన్న మాడ్యూల్స్‌ను, ప్రతిదానికి ఏ ప్రతి చదవబడుతుందో చూపిస్తుంది. యాప్ సొంత ప్రతి డిఫాల్ట్. ప్రతి ఎంపిక పక్కన ఉన్న ⓘ దాన్ని వివరిస్తుంది.
<!-- /mac -->

## అంతర్నిర్మిత మాడ్యూల్స్

యాప్ వీటితో వస్తుంది, కాబట్టి ఇంకేమీ ఇన్‌స్టాల్ చేయకుండానే పనిచేస్తుంది. పట్టిక వేరే చెబితే తప్ప అన్నీ పబ్లిక్ డొమైన్. ప్రతి మాడ్యూల్ యొక్క ⓘ దాని కృతజ్ఞతలను చూపిస్తుంది.

| మాడ్యూల్ | మూలం |
|---|---|
| King James Version (KJV), క్రీస్తు మాటలు ఎరుపులో | eBible.org మరియు CrossWire |
| Strong's సంఖ్యలతో King James Version (KJV+) | eBible.org మరియు CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | KJV+ నుంచి లెక్కించబడింది |
| Treasury of Scripture Knowledge (TSK), అంతర సూచనలు | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, Christian Classics Ethereal Library నుంచి |
| Easton's Bible Dictionary | CrossWire, Christian Classics Ethereal Library నుంచి |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), క్రీస్తు మాటలు ఎరుపులో | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Brenton's English Septuagint (1844), అపోక్రిఫాతో | eBible.org |
| Brenton's Greek Septuagint (1844), అపోక్రిఫాతో | eBible.org |
| Tyndale's Bible (1526–1534) | CrossWire, Wikisource నుంచి |
| Geneva Bible (1599) | CrossWire |
| Douay-Rheims Bible (Challoner సవరణ) | CrossWire |
| Latin Vulgate (Clementine, 1592) | Clementine Vulgate Project |
| Syriac Peshitta New Testament (1905) | CrossWire |
| Peshitta New Testament కు Murdock, Etheridge ల ఇంగ్లీష్ అనువాదాలు | CrossWire |
| Ginsburg's Hebrew Bible (1894), మరియు పదం పదంగా Ginsburg+ | Ginsburg Hebrew Bible project (Apache-2.0 మరియు GPL-3.0); Ginsburg+ ఇంగ్లీష్ WLC+ నుంచి |
| Miqra according to the Masorah (MAM): Aleppo Codex యొక్క హీబ్రూ పాత నిబంధన, మరియు పదం పదంగా MAM+ | Hebrew Wikisource (CC BY-SA); MAM+ ఇంగ్లీష్ WLC+ నుంచి |
| Targum (అరామిక్): తోరాపై Onkelos, ప్రవక్తలపై Jonathan, రచనల టార్గమ్‌లు | Sefaria: Torat Emet యొక్క Onkelos, Mikraot Gedolot, Wikisource యొక్క Chronicles |
| Targum Pseudo-Jonathan (అరామిక్) | Sefaria, Torat Emet నుంచి |
| Targum Pseudo-Jonathan (ఇంగ్లీష్): Etheridge అనువాదం (1862) | Sefaria; దాని Community Translation నుంచి ఒక వచనం (CC0) |
| Targum+ మరియు Ps-Jon+: అరామిక్ Targum, Targum Pseudo-Jonathan పదం పదంగా, Strong's సంఖ్యలు, ఇంగ్లీష్‌తో. **వాణిజ్యేతర వాడకానికి మాత్రమే** (CC BY-NC) | ఒక పదం హీబ్రూతో జతకట్టే చోట ఇంగ్లీష్, సంఖ్యలు WLC+ నుంచి (STEPBible, CC BY), లేకపోతే Jastrow నిఘంటువు నుంచి (Sefaria డిజిటైజేషన్, CC BY-NC) |
| LXX-Brenton+: గ్రీకీ సెప్టువజింట్ పదం పదంగా, అపోక్రిఫా, Strong's సంఖ్యలు, ఇంగ్లీష్‌తో | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: Clementine Vulgate పదం పదంగా, Strong's సంఖ్యలు, ఇంగ్లీష్‌తో. **వాణిజ్యేతర వాడకానికి మాత్రమే** (CC BY-NC-SA) | PROIEL treebank పై శిక్షణ పొందిన Stanza ట్యాగర్ (CC BY-NC-SA); Whitaker's WORDS; సంఖ్యలు WLC+, Byz+, LXX-Brenton+ నుంచి |
| Peshitta+: సిరియాక్ Peshitta పదం పదంగా, దాని ఇంగ్లీష్, Strong's సంఖ్యలు గ్రీకీ నుంచి | Byz+ మరియు STEPBible (CC BY), Murdock, Etheridge ల అనువాదాలు |
| Greek NT: Byzantine Majority Text (Byz, 2018) | Robinson మరియు Pierpont |
| Byz+: బైజాంటైన్ గ్రీకీ క్రొత్త నిబంధన పదం పదంగా | Robinson మరియు Pierpont; ఇంగ్లీష్ STEPBible నుంచి (CC BY) |
| The Westminster Leningrad Codex (WLC), హీబ్రూ పాత నిబంధన, మరియు పదం పదంగా WLC+ | Open Scriptures; WLC+ ఇంగ్లీష్ STEPBible నుంచి (CC BY) |
| Strong's సంఖ్యలతో Webster's Bible (Webster+) | eBible.org; సంఖ్యలు KJV+ నుంచి తీసుకోబడ్డాయి |
| Berean Standard Bible (BSB), క్రీస్తు మాటలు ఎరుపులో | berean.bible |
| Strong's సంఖ్యలతో Berean Standard Bible (BSB+) | berean.bible, దాని అనువాద పట్టికల నుంచి |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, Christian Classics Ethereal Library నుంచి |
| Adam Clarke's Commentary on the Bible | CrossWire, Wikisource నుంచి |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, Wikisource నుంచి |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, Wikisource నుంచి |
| Spurgeon's Treasury of David (కీర్తనలు) | CrossWire, Spurgeon Archive నుంచి |
| OpenBible.info Cross-References, పాఠకులు ఉపయోగకరమని ఓటు వేసిన లింక్‌లు | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, Christian Classics Ethereal Library నుంచి |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, Christian Classics Ethereal Library నుంచి |
| Bible Places: ప్రతి ప్రదేశం ఎక్కడ ఉందో, దాన్ని పేర్కొనే వచనాలు | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, Akai Tsurugi సంచిక (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), సంక్షిప్తం చేయనిది | Eliran Wong సంచిక |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, Christian Classics Ethereal Library నుంచి |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: పదిహేను పటాలు, పితరులు, నిర్గమము, గోత్రాల నుంచి దావీదు రాజ్యం, విభజించబడిన రాజ్యాలు, అష్షూరు, బబులోను, పారసీక సామ్రాజ్యాల ద్వారా, యేసు దేశం, ఆయన పరిచర్య, పౌలు ప్రయాణాలు, ఏడు సంఘాలు, రోమా సామ్రాజ్యం వరకు, పాత నిబంధనలో మరియు యేసు దినాలలో యెరూషలేము పటాలతో | యాప్ కోసం గీయబడ్డాయి, OpenBible.info (CC BY), NASA మరియు USGS భూభాగం, Natural Earth నుంచి |
| The Works of Flavius Josephus (Whiston అనువాదం): ఆయన జీవిత చరిత్ర, Antiquities, Wars of the Jews, Against Apion | Christian Classics Ethereal Library |
| Edersheim's The Life and Times of Jesus the Messiah | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (Forbush సంచిక, 1926) | Project Gutenberg |
| Bunyan's The Pilgrim's Progress, రెండు భాగాలు | Christian Classics Ethereal Library |
| Brother Lawrence's The Practice of the Presence of God | Christian Classics Ethereal Library |
| Clarence Larkin's Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) మరియు Rightly Dividing the Word (1921), వాటి చార్ట్‌లు బొమ్మలుగా | ముద్రిత పుస్తకాలకు Internet Archive స్కాన్‌లు |
| E. M. Bounds on Prayer: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity మరియు The Weapon of Prayer | Christian Classics Ethereal Library |
| Sheldon's In His Steps (1896) | Christian Classics Ethereal Library |
| Strong's Systematic Theology (1907), మూడు సంపుటాలూ | Project Gutenberg |

<!-- mac -->
వీటిలో ఒకటి e-Sword X లో కూడా ఉంటే, బదులుగా దాని ప్రతిని చదవవచ్చు: లైబ్రరీ స్క్రీన్‌లో [e-Sword Xలో కూడా](app:library#copies) కింద దాని పక్కన **e-Sword X** ఎంచుకోండి. **e-Sword X చదవండి** ఆన్‌లో ఉన్నప్పుడు మాత్రమే ఆ జాబితా కనిపిస్తుంది.
<!-- /mac -->

## ఫార్మాట్‌లు

యాప్ e-Sword X యొక్క Mac ఫార్మాట్‌లను చదువుతుంది:

| పొడిగింపు | ఏమిటి |
|---|---|
| `.bbli` | బైబిళ్ళు |
| `.cmti` | వ్యాఖ్యానాలు |
| `.dcti` | నిఘంటువులు |
| `.lexi` | పదకోశాలు |
| `.refi` | సంప్రదింపు పుస్తకాలు, పటాలు, కాలక్రమాలు |
| `.devi` | అనుదిన ధ్యానాలు |

లైబ్రరీ స్క్రీన్ పటాలకు, కాలక్రమాలకు, తల్ముద్ గ్రంథభాగాలకు కూడా వాటి సొంత కార్డు ఇస్తుంది.

ఇది Windows కోసం e-Sword ఫార్మాట్‌లను (`.bblx`, `.cmtx` మొదలైనవి), EPUB లేదా SWORD మాడ్యూల్స్‌ను చదవదు. ఒక మాడ్యూల్ రెండు ఫార్మాట్‌లలోనూ వస్తే, Windows లో కూడా Mac దాన్నే తీసుకోండి: Windows కోసం e-Sword దాని మాడ్యూల్స్ పాఠాన్ని ఎన్‌క్రిప్ట్ చేస్తుంది, కాబట్టి యాప్ దాన్ని చదవలేదు.

## మాడ్యూల్స్ జోడించడం

<!-- mac -->
- **e-Sword నుంచి**: వాటిని e-Sword X యొక్క Download విండోలో డౌన్‌లోడ్ చేయండి. అవి దాని లైబ్రరీలోకి వెళ్తాయి, దాన్ని యాప్ చదువుతుంది.
<!-- /mac -->
- **ఇతర చోట్ల నుంచి**: ఫైల్‌ను మీ మాడ్యూల్స్ ఫోల్డర్‌లోకి (ఉప ఫోల్డర్‌లోకి కాదు) కాపీ చేయండి. లైబ్రరీ స్క్రీన్‌లోని **<!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) లేదా <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->లో చూపించండి** దాన్ని తెరుస్తుంది.

ఆ తర్వాత **మళ్లీ స్కాన్** నొక్కండి.

ఫోన్ లేదా టాబ్లెట్‌లో, ☰ › లైబ్రరీ తెరవండి:

- **డౌన్‌లోడ్ చేయడానికి** మరిన్ని మాడ్యూల్స్ జాబితా ఇస్తుంది: ఒకదాని పక్కన ఉన్న డౌన్‌లోడ్ బటన్ నొక్కండి.
- **Files నుండి చేర్చండి** పరికరంలో మీ దగ్గర ఉన్న మాడ్యూల్ ఫైల్‌ను జోడిస్తుంది.
- మీరు డౌన్‌లోడ్ చేసిన లేదా జోడించిన మాడ్యూల్ పక్కన ఉన్న చెత్తబుట్ట దాన్ని తీసేస్తుంది.

## మాడ్యూల్స్ తయారుచేయడం

కొన్ని పాఠాలు e-Sword డౌన్‌లోడ్‌లు కావు. యాప్ సోర్స్ కోడ్‌లోని స్క్రిప్ట్‌లు (యాప్‌లో కాదు) వాటిని ఉచిత మూలాల నుంచి తయారుచేస్తాయి. వాటికి Mac లో లేదా Windows లో Python 3 అవసరం. తయారైన మాడ్యూల్‌ను మీ మాడ్యూల్స్ ఫోల్డర్‌లో పెడితే **మళ్లీ స్కాన్** తర్వాత అది కనిపిస్తుంది. వాటి వచనాలు KJV లాగే సంఖ్యలు కలిగి ఉంటాయి, కాబట్టి పోల్చండి లో దాని పక్కన సరిగ్గా వరుసలో ఉంటాయి.

| పాఠం | మూలం |
|---|---|
| Targum (ఇంగ్లీష్), బబులోను తల్ముద్. అరామిక్ Targum, Pseudo-Jonathan అంతర్నిర్మితంగా ఉన్నాయి; బదులుగా Sefaria కలిపిన పాఠం కావాలనుకుంటే మాత్రమే వాటిని తయారుచేయండి | Sefaria |
| Beza's Greek New Testament (1598), మరియు పదం పదంగా Beza 1598+ | textus-receptus.com, STEPBible |
| Latin+, Jerome Vulgate పదం పదంగా, Strong's సంఖ్యలతో (e-Sword యొక్క Latin Vulgate అవసరం) | Stanza, Whitaker's WORDS, STEPBible |
| Targum+ మరియు Ps-Jon+, పదం పదంగా. రెండూ అంతర్నిర్మితంగా ఉన్నాయి; బదులుగా Sefaria కలిపిన పాఠం నుంచి కావాలనుకుంటే మాత్రమే వాటిని తయారుచేయండి | Sefaria, Jastrow |
| Peshitta SEDRA: Peshitta పదం పదంగా, SEDRA సిరియాక్ పదార్థాలు, వ్యాకరణంతో | ETCBC, SEDRA |
| The Rheims New Testament (1582), స్కాన్ చేసిన పుస్తకం నుంచి చదవబడింది | Internet Archive |
| Stephanus' Textus Receptus (1550), పదం పదంగా TR 1550+, మరియు Green's Modern King James Version దాని 1993 పాఠంలో, MKJV 1993 గా (e-Sword యొక్క MKJV ఆయన 1998 సవరణ); ప్రతిదానికి KJV తో దాని సొంత తేడాలు ఉన్నాయి | CrossWire, STEPBible |

కొన్ని Sefaria అనువాదాలు, SEDRA పదార్థాలు, Jastrow నిఘంటువు, Textus Receptus వాణిజ్యేతర వాడకానికి మాత్రమే, Modern King James Version కాపీరైట్‌లో ఉంది; ఇవి తప్ప అన్నీ పబ్లిక్ డొమైన్ లేదా బహిరంగ అనుమతితో ఉన్నాయి. వ్యక్తిగత అధ్యయనానికి అభ్యంతరం లేదు.

## ఉంచుకోదగిన ఉచిత మాడ్యూల్స్

ఇవి పబ్లిక్ డొమైన్. e-Sword అని గుర్తించినవి e-Sword X యొక్క Download విండో నుంచి వస్తాయి; మిగిలినవి [Bible Support](https://www.biblesupport.com) లో ఉన్నాయి (ఉచిత సైన్ ఇన్).

**బైబిళ్ళు**

- Greek NT INT+ (e-Sword): KJV, ఆధునిక అనువాదాల వెనుక ఉన్న గ్రీకీ కోసం అత్యుత్తమ ఏకైక సాధనం.
- Greek NT TR+ మరియు WH+ (e-Sword): Strong's సంఖ్యలు, వ్యాకరణంతో మరో రెండు గ్రీకీ పాఠాలు.
- Greek OT+ మరియు Hebrew OT+ (e-Sword): గ్రీకీ, హీబ్రూలో పాత నిబంధన, Strong's సంఖ్యలతో.

**వ్యాఖ్యానాలు**

- Vincent's Word Studies (e-Sword): గ్రీకీ పదాలపై గమనికలు, వచనం వచనంగా. Robertson's Word Pictures (e-Sword) ఇలాంటిదే, కానీ అంతా పబ్లిక్ డొమైన్ కాదు: దాని చివరి రెండు సంపుటాలు అమెరికాలో 2028, 2029 వరకు కాపీరైట్‌లో ఉన్నాయి.
- The Cambridge Bible, Bullinger's Companion Bible, MacLaren's Expositions (e-Sword); Lange మరియు Meyer (Bible Support).

**పుస్తకాలు, అనుదిన ధ్యానాలు**

- The Ante-Nicene Fathers, Calvin's Institutes, Schaff's History of the Christian Church (e-Sword).
- Spurgeon's Faith's Checkbook, ఆయన ప్రసంగాలు (Bible Support).

- ప్రతి మాడ్యూల్‌ను మీరే డౌన్‌లోడ్ చేసుకోండి: e-Sword మాడ్యూల్స్‌ను ఇతరులకు ఇవ్వకూడదు, కాబట్టి వేరొకరిది కాపీ చేయకండి.
- ఆధునిక అనువాదాలు, వ్యాఖ్యానాలు లాంటి కాపీరైట్ ఉన్న రచనల కోసం, [eStudySource](https://estudysource.com/) అనుమతి ఉన్న, నాణ్యమైన మాడ్యూల్స్‌ను అమ్ముతుంది.
- EPUB గా లేదా సాధారణ పాఠంగా మాత్రమే ఉన్న పుస్తకాన్ని ముందుగా `.refi` గా మార్చాలి.

## e-Sword కు కృతజ్ఞతలు

Rick Meyers 2000 నుంచి e-Sword ను ఉచితంగా ఇస్తున్నారు, అది దేవుని వాక్యాన్ని, జీవితకాలపు వ్యాఖ్యానాలు, నిఘంటువులు, పదకోశాలతో పాటు, లక్షలాది మంది చేతుల్లో పెట్టింది. ఈ యాప్ e-Sword X ఫార్మాట్‌లను, మీ దగ్గర e-Sword X ఉంటే దాని లైబ్రరీని చదువుతుంది. అది ఆయన కృషి వల్లనే సాధ్యమైంది. ధన్యవాదాలు, Rick.

- e-Sword ఉచితం, కానీ దాన్ని పంచుకునే హక్కు మాకు లేదు. దాని అనుమతి దాని మాడ్యూల్స్‌ను ఇతరులకు ఇవ్వడానికి అనుమతించదు, కాబట్టి యాప్ వాటిని ఎప్పుడూ కాపీ చేయదు, e-Sword నుంచి ఏదీ దీనిలో అంతర్నిర్మితంగా లేదు.
- ఆయన కృషికి తోడ్పడటానికి, [e-sword.net](https://www.e-sword.net/support.html) చూడండి.
