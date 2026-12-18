<!-- source: library.md 2644b0a6e226 -->

# पुस्तकालय

<!-- mac -->
Mac पर ऐप तीन जगहों से बाइबलें और पुस्तकें पढ़ता है, और उन्हें कभी नहीं बदलता:

| फ़ोल्डर | क्या |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | आपका मॉड्यूल फ़ोल्डर: जो आप इसमें कॉपी करें, और जो मॉड्यूल आप बनाएँ |
| ऐप के अंदर | अंतर्निहित मॉड्यूल (नीचे) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | e-Sword X का पुस्तकालय, अगर आपके पास e-Sword X है |

- जहाँ एक से ज़्यादा जगह कोई मॉड्यूल हो, वहाँ इस सूची में पहले वाला इस्तेमाल होता है, जब तक आप **e-Sword X में भी** के अंतर्गत e-Sword X की प्रति न चुनें।
- e-Sword X ज़रूरी नहीं है। उसके बिना वह फ़ोल्डर छोड़ दिया जाता है।
- e-Sword X के पुस्तकालय को बाहर रखने के लिए पुस्तकालय स्क्रीन पर **e-Sword X पढ़ें** बंद करें।
<!-- /mac -->

<!-- windows -->
Windows पर ऐप दो जगहों से बाइबलें और पुस्तकें पढ़ता है, और उन्हें कभी नहीं बदलता:

| फ़ोल्डर | क्या |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | आपका मॉड्यूल फ़ोल्डर: जो आप इसमें कॉपी करें, और जो मॉड्यूल आप बनाएँ |
| ऐप के अंदर | अंतर्निहित मॉड्यूल (नीचे) |

जहाँ दोनों में कोई मॉड्यूल हो, वहाँ आपके मॉड्यूल फ़ोल्डर की प्रति इस्तेमाल होती है।
<!-- /windows -->

<!-- github -->
**विषय-सूची:** [पुस्तकालय स्क्रीन](#the-library-screen) · [अंतर्निहित मॉड्यूल](#built-in-modules) · [फ़ॉर्मैट](#formats) · [मॉड्यूल जोड़ना](#adding-modules) · [मॉड्यूल बनाना](#building-modules) · [रखने लायक मुफ़्त मॉड्यूल](#free-modules-worth-having) · [e-Sword का धन्यवाद](#thanks-to-e-sword)
<!-- /github -->

## पुस्तकालय स्क्रीन

- यह हर मॉड्यूल की सूची देती है, उसके आकार और सुविधाओं के साथ। किसी मॉड्यूल के बगल का ⓘ उसका विवरण, उसकी शर्तें (सार्वजनिक क्षेत्र, खुला लाइसेंस, गैर-व्यावसायिक या निजी उपयोग) और वह किस फ़ोल्डर से आया, दिखाता है। ऐप जो मॉड्यूल बनाता है, उनमें उस काम का एक छोटा इतिहास भी होता है।
- **चयनकर्ता में** चुनता है कि बाइबल मेनू में कौन-सी बाइबलें दिखें। मेनू उन्हें भाषा के अनुसार समूहों में रखता है: पहले अंग्रेज़ी, फिर दूसरी भाषाएँ, फिर मूल भाषाएँ।
- डिफ़ॉल्ट बाइबल, और [टिप्पणियों](app:library#commentaries) और [अभिधानों](app:library#dictionaries) का क्रम तय करें।
- **रीस्कैन करें** ऐप शुरू होने के बाद जोड़े गए मॉड्यूल ढूँढता है।
- **<!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) या <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github --> में दिखाएँ** आपका मॉड्यूल फ़ोल्डर खोलता है।
<!-- mac -->
- **e-Sword X पढ़ें** e-Sword X के पुस्तकालय को चालू या बंद करता है।
- [e-Sword X में भी](app:library#copies) उन मॉड्यूलों की सूची देता है जो ऐप और e-Sword X दोनों के पास हैं, और हर एक की कौन-सी प्रति पढ़ी जाती है। ऐप की अपनी प्रति डिफ़ॉल्ट है। हर विकल्प के बगल का ⓘ उसे समझाता है।
<!-- /mac -->

## अंतर्निहित मॉड्यूल

ये ऐप के साथ आते हैं, इसलिए कुछ और इंस्टॉल किए बिना भी यह काम करता है। जब तक तालिका में कुछ और न लिखा हो, सभी सार्वजनिक क्षेत्र में हैं। हर मॉड्यूल का ⓘ उसके श्रेय दिखाता है।

| मॉड्यूल | स्रोत |
|---|---|
| King James Version (KJV), मसीह के वचन लाल में | eBible.org और CrossWire |
| King James Version, Strong's संख्याओं के साथ (KJV+) | eBible.org और CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | KJV+ से गिनकर बनाई गई |
| Treasury of Scripture Knowledge (TSK), क्रॉस-रेफ़रेंस | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, Christian Classics Ethereal Library से |
| Easton's Bible Dictionary | CrossWire, Christian Classics Ethereal Library से |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), मसीह के वचन लाल में | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Brenton's English Septuagint (1844), अपोक्रिफा के साथ | eBible.org |
| Brenton's Greek Septuagint (1844), अपोक्रिफा के साथ | eBible.org |
| Tyndale's Bible (1526–1534) | CrossWire, Wikisource से |
| Geneva Bible (1599) | CrossWire |
| Douay-Rheims Bible (Challoner का संशोधन) | CrossWire |
| Latin Vulgate (Clementine, 1592) | Clementine Vulgate Project |
| Syriac Peshitta New Testament (1905) | CrossWire |
| Peshitta नए नियम के Murdock और Etheridge के अंग्रेज़ी अनुवाद | CrossWire |
| Ginsburg's Hebrew Bible (1894), और शब्द-दर-शब्द Ginsburg+ | Ginsburg Hebrew Bible project (Apache-2.0 और GPL-3.0); Ginsburg+ की अंग्रेज़ी WLC+ से |
| Miqra according to the Masorah (MAM): Aleppo Codex का हिब्रू पुराना नियम, और शब्द-दर-शब्द MAM+ | Hebrew Wikisource (CC BY-SA); MAM+ की अंग्रेज़ी WLC+ से |
| Targum (अरामी): तोराह पर Onkelos, भविष्यद्वक्ताओं पर Jonathan, लेखों (Writings) के Targums | Sefaria: Torat Emet का Onkelos, Mikraot Gedolot, Wikisource का इतिहास (Chronicles) |
| Targum Pseudo-Jonathan (अरामी) | Sefaria, Torat Emet से |
| Targum Pseudo-Jonathan (अंग्रेज़ी): Etheridge का अनुवाद (1862) | Sefaria; एक पद उसके Community Translation से (CC0) |
| Targum+ और Ps-Jon+: अरामी Targum और Targum Pseudo-Jonathan शब्द-दर-शब्द, Strong's संख्याओं और अंग्रेज़ी के साथ। **केवल गैर-व्यावसायिक उपयोग** (CC BY-NC) | अंग्रेज़ी और संख्याएँ WLC+ (STEPBible, CC BY) से, जहाँ शब्द हिब्रू से मेल खाता है, नहीं तो Jastrow के शब्दकोश से (Sefaria का डिजिटाइज़ेशन, CC BY-NC) |
| LXX-Brenton+: यूनानी सेप्टुआजिंट शब्द-दर-शब्द, अपोक्रिफा, Strong's संख्याओं और अंग्रेज़ी के साथ | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: Clementine Vulgate शब्द-दर-शब्द, Strong's संख्याओं और अंग्रेज़ी के साथ। **केवल गैर-व्यावसायिक उपयोग** (CC BY-NC-SA) | Stanza का टैगर, PROIEL treebank पर प्रशिक्षित (CC BY-NC-SA); Whitaker's WORDS; संख्याएँ WLC+, Byz+ और LXX-Brenton+ से |
| Peshitta+: सीरियाई Peshitta शब्द-दर-शब्द, उसकी अंग्रेज़ी और Strong's संख्याएँ यूनानी से | Byz+ और STEPBible (CC BY), Murdock और Etheridge के अनुवाद |
| Greek NT: Byzantine Majority Text (Byz, 2018) | Robinson और Pierpont |
| Byz+: बाइज़ेंटाइन यूनानी नया नियम शब्द-दर-शब्द | Robinson और Pierpont; अंग्रेज़ी STEPBible से (CC BY) |
| Westminster Leningrad Codex (WLC), हिब्रू पुराना नियम, और शब्द-दर-शब्द WLC+ | Open Scriptures; WLC+ की अंग्रेज़ी STEPBible से (CC BY) |
| Webster's Bible, Strong's संख्याओं के साथ (Webster+) | eBible.org; संख्याएँ KJV+ से ली गईं |
| Berean Standard Bible (BSB), मसीह के वचन लाल में | berean.bible |
| Berean Standard Bible, Strong's संख्याओं के साथ (BSB+) | berean.bible, उसकी अनुवाद तालिकाओं से |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, Christian Classics Ethereal Library से |
| Adam Clarke's Commentary on the Bible | CrossWire, Wikisource से |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, Wikisource से |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, Wikisource से |
| Spurgeon's Treasury of David (भजन संहिता) | CrossWire, Spurgeon Archive से |
| OpenBible.info Cross-References, वे लिंक जिन्हें पाठकों ने उपयोगी बताया | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, Christian Classics Ethereal Library से |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, Christian Classics Ethereal Library से |
| Bible Places: हर स्थान कहाँ है, और वे पद जिनमें उसका नाम आता है | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, Akai Tsurugi का संस्करण (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), पूर्ण | Eliran Wong का संस्करण |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, Christian Classics Ethereal Library से |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: पंद्रह मानचित्र, कुलपिताओं, निर्गमन और गोत्रों से लेकर दाऊद के राज्य, बँटे हुए राज्यों और अश्शूरी, बेबीलोनी और फ़ारसी साम्राज्यों से होते हुए, यीशु के देश और सेवकाई, पौलुस की यात्राओं, सात कलीसियाओं और रोमी साम्राज्य तक, पुराने नियम के और यीशु के समय के यरूशलेम के नक्शों के साथ | ऐप के लिए बनाए गए, OpenBible.info (CC BY), NASA और USGS भू-भाग और Natural Earth से |
| The Works of Flavius Josephus (Whiston का अनुवाद): उनकी Life, Antiquities, Wars of the Jews, Against Apion | Christian Classics Ethereal Library |
| Edersheim की The Life and Times of Jesus the Messiah | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (Forbush का संस्करण, 1926) | Project Gutenberg |
| Bunyan की The Pilgrim's Progress, दोनों भाग | Christian Classics Ethereal Library |
| Brother Lawrence की The Practice of the Presence of God | Christian Classics Ethereal Library |
| Clarence Larkin की Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) और Rightly Dividing the Word (1921), उनके चार्ट चित्रों के रूप में | छपी पुस्तकों के Internet Archive के स्कैन |
| प्रार्थना पर E. M. Bounds: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity और The Weapon of Prayer | Christian Classics Ethereal Library |
| Sheldon की In His Steps (1896) | Christian Classics Ethereal Library |
| Strong की Systematic Theology (1907), तीनों खंड | Project Gutenberg |

<!-- mac -->
अगर e-Sword X के पास भी इनमें से कोई है, तो आप उसकी प्रति पढ़ सकते हैं: पुस्तकालय स्क्रीन पर [e-Sword X में भी](app:library#copies) के अंतर्गत उसके बगल में **e-Sword X** चुनें। वह सूची तभी दिखती है जब **e-Sword X पढ़ें** चालू हो।
<!-- /mac -->

## फ़ॉर्मैट

ऐप e-Sword X के Mac फ़ॉर्मैट पढ़ता है:

| एक्सटेंशन | क्या |
|---|---|
| `.bbli` | बाइबलें |
| `.cmti` | टिप्पणियाँ |
| `.dcti` | अभिधान |
| `.lexi` | शब्दकोश |
| `.refi` | संदर्भ पुस्तकें, और मानचित्र और समयरेखाएँ |
| `.devi` | भक्ति-पाठ |

पुस्तकालय स्क्रीन मानचित्रों और समयरेखाओं को उनका अपना कार्ड देती है, और तल्मुद के ग्रंथों को भी।

यह Windows वाले e-Sword के फ़ॉर्मैट (`.bblx`, `.cmtx` आदि), EPUB या SWORD मॉड्यूल नहीं पढ़ता। जहाँ कोई मॉड्यूल दोनों फ़ॉर्मैट में आता है, वहाँ Mac वाला लें, Windows पर भी: Windows वाला e-Sword अपने मॉड्यूलों का पाठ एन्क्रिप्ट करता है, इसलिए ऐप उसे पढ़ नहीं सकता।

## मॉड्यूल जोड़ना

<!-- mac -->
- **e-Sword से**: उन्हें e-Sword X की Download विंडो में डाउनलोड करें। वे उसके पुस्तकालय में जाते हैं, जिसे ऐप पढ़ता है।
<!-- /mac -->
- **कहीं और से**: फ़ाइल को अपने मॉड्यूल फ़ोल्डर में कॉपी करें (किसी सबफ़ोल्डर में नहीं)। पुस्तकालय स्क्रीन पर **<!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) या <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github --> में दिखाएँ** उसे खोलता है।

फिर **रीस्कैन करें** दबाएँ।

फ़ोन या टैबलेट पर ☰ › पुस्तकालय खोलें:

- **डाउनलोड के लिए** और मॉड्यूलों की सूची देता है: किसी के बगल के डाउनलोड बटन पर टैप करें।
- **Files से जोड़ें** उपकरण पर मौजूद कोई मॉड्यूल फ़ाइल जोड़ता है।
- आपके डाउनलोड किए या जोड़े मॉड्यूल के बगल का कूड़ेदान उसे हटाता है।

## मॉड्यूल बनाना

कुछ पाठ e-Sword पर डाउनलोड के लिए नहीं हैं। ऐप के सोर्स कोड की स्क्रिप्टें (ऐप में नहीं) उन्हें मुफ़्त स्रोतों से बनाती हैं। इन्हें Mac या Windows पर Python 3 चाहिए। बना हुआ मॉड्यूल अपने मॉड्यूल फ़ोल्डर में रखें, और वह **रीस्कैन करें** के बाद दिखता है। इनके पदों की संख्या KJV जैसी है, इसलिए तुलना में वे उसके बगल में सही मेल खाते हैं।

| पाठ | स्रोत |
|---|---|
| Targum (अंग्रेज़ी), बेबीलोनी तल्मुद। अरामी Targum और Pseudo-Jonathan अंतर्निहित हैं; इन्हें तभी बनाएँ जब आपको इनके बजाय Sefaria का मिला-जुला पाठ चाहिए | Sefaria |
| Beza का यूनानी नया नियम (1598), और शब्द-दर-शब्द Beza 1598+ | textus-receptus.com, STEPBible |
| Latin+, Jerome की Vulgate शब्द-दर-शब्द, Strong's संख्याओं के साथ (e-Sword की Latin Vulgate चाहिए) | Stanza, Whitaker's WORDS, STEPBible |
| Targum+ और Ps-Jon+, शब्द-दर-शब्द। दोनों अंतर्निहित हैं; इन्हें तभी बनाएँ जब आपको ये Sefaria के मिले-जुले पाठ से चाहिए | Sefaria, Jastrow |
| Peshitta SEDRA: Peshitta शब्द-दर-शब्द, SEDRA के सीरियाई शब्दार्थों और व्याकरण के साथ | ETCBC, SEDRA |
| Rheims New Testament (1582), स्कैन की गई पुस्तक से पढ़ा गया | Internet Archive |
| Stephanus का Textus Receptus (1550), शब्द-दर-शब्द TR 1550+, और Green का Modern King James Version उसके 1993 के पाठ में, MKJV 1993 के रूप में (e-Sword का MKJV उनका 1998 का संशोधन है); हर एक के KJV से अपने अंतर हैं | CrossWire, STEPBible |

सभी सार्वजनिक क्षेत्र में हैं या खुले लाइसेंस वाले हैं, सिवाय कुछ Sefaria अनुवादों, SEDRA के शब्दार्थों, Jastrow के शब्दकोश और Textus Receptus के, जो केवल गैर-व्यावसायिक उपयोग के लिए हैं, और Modern King James Version के, जो कॉपीराइट में है। निजी अध्ययन के लिए ठीक है।

## रखने लायक मुफ़्त मॉड्यूल

ये सार्वजनिक क्षेत्र में हैं। जिन पर e-Sword लिखा है, वे e-Sword X की Download विंडो से आते हैं; बाक़ी [Bible Support](https://www.biblesupport.com) पर हैं (मुफ़्त साइन-इन)।

**बाइबलें**

- Greek NT INT+ (e-Sword): KJV और आधुनिक संस्करणों के पीछे के यूनानी पाठ के लिए सबसे अच्छा अकेला टूल।
- Greek NT TR+ और WH+ (e-Sword): Strong's संख्याओं और व्याकरण के साथ दो और यूनानी पाठ।
- Greek OT+ और Hebrew OT+ (e-Sword): यूनानी और हिब्रू में पुराना नियम, Strong's संख्याओं के साथ।

**टिप्पणियाँ**

- Vincent's Word Studies (e-Sword): यूनानी शब्दों पर नोट्स, पद-दर-पद। Robertson's Word Pictures (e-Sword) ऐसी ही है, पर पूरी सार्वजनिक क्षेत्र में नहीं: इसके आख़िरी दो खंड अमेरिका में 2028 और 2029 तक कॉपीराइट में हैं।
- Cambridge Bible, Bullinger की Companion Bible और MacLaren's Expositions (e-Sword); Lange और Meyer (Bible Support)।

**पुस्तकें और भक्ति-पाठ**

- Ante-Nicene Fathers, Calvin's Institutes और Schaff's History of the Christian Church (e-Sword)।
- Spurgeon की Faith's Checkbook और उनके उपदेश (Bible Support)।

- हर मॉड्यूल ख़ुद डाउनलोड करें: e-Sword के मॉड्यूल आगे नहीं दिए जा सकते, इसलिए किसी और के मॉड्यूल कॉपी न करें।
- कॉपीराइट वाली रचनाओं के लिए, जैसे आधुनिक अनुवाद और टिप्पणियाँ, [eStudySource](https://estudysource.com/) लाइसेंस-युक्त, उच्च गुणवत्ता वाले मॉड्यूल बेचता है।
- जो पुस्तक केवल EPUB या सादे पाठ के रूप में है, उसे पहले `.refi` में बदलना होगा।

## e-Sword का धन्यवाद

Rick Meyers ने 2000 से e-Sword मुफ़्त दिया है, और इसने परमेश्वर का वचन, जीवन भर की टिप्पणियों, अभिधानों और शब्दकोशों के साथ, लाखों लोगों के हाथों में पहुँचाया है। यह ऐप e-Sword X के फ़ॉर्मैट और, अगर आपके पास e-Sword X है, उसका पुस्तकालय पढ़ता है। यह उनके काम की देन है। धन्यवाद, Rick।

- e-Sword मुफ़्त है, पर इसे बाँटना हमारा अधिकार नहीं है। इसका लाइसेंस इसके मॉड्यूल आगे देने की अनुमति नहीं देता, इसलिए ऐप उन्हें कभी कॉपी नहीं करता, और e-Sword की कोई चीज़ इसमें शामिल नहीं है।
- उनके काम का समर्थन करने के लिए देखें [e-sword.net](https://www.e-sword.net/support.html)।
