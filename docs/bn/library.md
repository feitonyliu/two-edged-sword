<!-- source: library.md 2644b0a6e226 -->

# লাইব্রেরি

<!-- mac -->
Mac-এ অ্যাপটি তিনটি জায়গা থেকে বাইবেল ও বই পড়ে, আর কখনো সেগুলো বদলায় না:

| ফোল্ডার | কী |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | আপনার মডিউল ফোল্ডার: আপনি যা কপি করে রাখেন, আর আপনার তৈরি মডিউল |
| অ্যাপের ভেতরে | বিল্ট-ইন মডিউল (নিচে) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | e-Sword X-এর লাইব্রেরি, যদি আপনার e-Sword X থাকে |

- একাধিক জায়গায় একই মডিউল থাকলে এই তালিকার প্রথমটি ব্যবহার হয়, যদি না আপনি **e-Sword X-এও আছে**-এর নিচে e-Sword X-এর কপি বাছেন।
- e-Sword X দরকার নেই। এটি না থাকলে সেই ফোল্ডার বাদ যায়।
- e-Sword X-এর লাইব্রেরি বাদ দিতে লাইব্রেরি স্ক্রিনে **e-Sword X থেকে পড়ুন** বন্ধ করুন।
<!-- /mac -->

<!-- windows -->
Windows-এ অ্যাপটি দুটি জায়গা থেকে বাইবেল ও বই পড়ে, আর কখনো সেগুলো বদলায় না:

| ফোল্ডার | কী |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | আপনার মডিউল ফোল্ডার: আপনি যা কপি করে রাখেন, আর আপনার তৈরি মডিউল |
| অ্যাপের ভেতরে | বিল্ট-ইন মডিউল (নিচে) |

দুই জায়গাতেই একটি মডিউল থাকলে আপনার মডিউল ফোল্ডারের কপি ব্যবহার হয়।
<!-- /windows -->

<!-- github -->
**সূচি:** [লাইব্রেরি স্ক্রিন](#the-library-screen) · [বিল্ট-ইন মডিউল](#built-in-modules) · [ফরম্যাট](#formats) · [মডিউল যোগ করা](#adding-modules) · [মডিউল তৈরি](#building-modules) · [রাখার মতো বিনামূল্যের মডিউল](#free-modules-worth-having) · [e-Sword-কে ধন্যবাদ](#thanks-to-e-sword)
<!-- /github -->

## লাইব্রেরি স্ক্রিন

- এটি প্রতিটি মডিউলের তালিকা দেয়, তার সাইজ ও বৈশিষ্ট্যসহ। পাশের ⓘ দেখায় তার বিবরণ, শর্ত (পাবলিক ডোমেইন, খোলা লাইসেন্স, অ-বাণিজ্যিক বা ব্যক্তিগত ব্যবহার) আর কোন ফোল্ডার থেকে তা এসেছে। অ্যাপের তৈরি মডিউলগুলোতে কাজটির একটি ছোট ইতিহাসও থাকে।
- **বাছাই তালিকায়** ঠিক করে কোন বাইবেলগুলো বাইবেল মেনুতে দেখা যাবে। মেনু এগুলোকে ভাষা অনুযায়ী সাজায়: প্রথমে ইংরেজি, তারপর অন্য ভাষা, তারপর মূল ভাষাগুলো।
- ডিফল্ট বাইবেল, আর [ভাষ্য](app:library#commentaries) ও [অভিধানের](app:library#dictionaries) ক্রম ঠিক করুন।
- **আবার স্ক্যান** অ্যাপ চালুর পরে যোগ করা মডিউলগুলো তুলে নেয়।
- **<!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) বা <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->-এ দেখান** আপনার মডিউল ফোল্ডার খোলে।
<!-- mac -->
- **e-Sword X থেকে পড়ুন** e-Sword X-এর লাইব্রেরি চালু বা বন্ধ করে।
- [e-Sword X-এও আছে](app:library#copies) সেই মডিউলগুলোর তালিকা দেয় যা অ্যাপ ও e-Sword X দুটিরই আছে, আর প্রতিটির জন্য কোন কপি পড়া হয়। অ্যাপের নিজের কপিই ডিফল্ট। প্রতিটি বিকল্পের পাশের ⓘ তা ব্যাখ্যা করে।
<!-- /mac -->

## বিল্ট-ইন মডিউল

এগুলো অ্যাপের সঙ্গেই আসে, তাই আর কিছু ইনস্টল না করেও এটি কাজ করে। টেবিলে অন্য কিছু না বলা থাকলে সবই পাবলিক ডোমেইন। প্রতিটি মডিউলের ⓘ তার কৃতজ্ঞতা দেখায়।

| মডিউল | উৎস |
|---|---|
| King James Version (KJV), খ্রীষ্টের কথা লাল রঙে | eBible.org ও CrossWire |
| Strong's নম্বরসহ King James Version (KJV+) | eBible.org ও CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | KJV+ থেকে গণনা করা |
| Treasury of Scripture Knowledge (TSK), ক্রস-রেফারেন্স | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, Christian Classics Ethereal Library থেকে |
| Easton's Bible Dictionary | CrossWire, Christian Classics Ethereal Library থেকে |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), খ্রীষ্টের কথা লাল রঙে | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Brenton's English Septuagint (1844), অ্যাপোক্রিফাসহ | eBible.org |
| Brenton's Greek Septuagint (1844), অ্যাপোক্রিফাসহ | eBible.org |
| Tyndale's Bible (1526–1534) | CrossWire, Wikisource থেকে |
| Geneva Bible (1599) | CrossWire |
| Douay-Rheims Bible (Challoner-এর সংশোধন) | CrossWire |
| Latin Vulgate (Clementine, 1592) | Clementine Vulgate Project |
| Syriac Peshitta New Testament (1905) | CrossWire |
| Peshitta New Testament-এর Murdock ও Etheridge-এর ইংরেজি অনুবাদ | CrossWire |
| Ginsburg's Hebrew Bible (1894), এবং শব্দে শব্দে Ginsburg+ | Ginsburg Hebrew Bible project (Apache-2.0 ও GPL-3.0); Ginsburg+-এর ইংরেজি WLC+ থেকে |
| Miqra according to the Masorah (MAM): Aleppo Codex-এর হিব্রু পুরোনো নিয়ম, এবং শব্দে শব্দে MAM+ | হিব্রু Wikisource (CC BY-SA); MAM+-এর ইংরেজি WLC+ থেকে |
| Targum (আরামাইক): তোরাহ-র ওপর Onkelos, ভাববাদীদের ওপর Jonathan, লেখাসমূহের টার্গুম | Sefaria: Torat Emet-এর Onkelos, Mikraot Gedolot, Wikisource-এর বংশাবলি |
| Targum Pseudo-Jonathan (আরামাইক) | Sefaria, Torat Emet থেকে |
| Targum Pseudo-Jonathan (ইংরেজি): Etheridge-এর অনুবাদ (1862) | Sefaria; একটি আয়াত তার Community Translation থেকে (CC0) |
| Targum+ ও Ps-Jon+: আরামাইক টার্গুম ও Targum Pseudo-Jonathan শব্দে শব্দে, Strong's নম্বর ও ইংরেজিসহ। **শুধু অ-বাণিজ্যিক ব্যবহারের জন্য** (CC BY-NC) | ইংরেজি ও নম্বর WLC+ থেকে (STEPBible, CC BY) যেখানে শব্দটি হিব্রুর সঙ্গে মেলে, নইলে Jastrow-এর অভিধান থেকে (Sefaria-র ডিজিটাল সংস্করণ, CC BY-NC) |
| LXX-Brenton+: গ্রিক সেপ্টুয়াজিন্ট শব্দে শব্দে, অ্যাপোক্রিফা, Strong's নম্বর ও ইংরেজিসহ | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: Clementine Vulgate শব্দে শব্দে, Strong's নম্বর ও ইংরেজিসহ। **শুধু অ-বাণিজ্যিক ব্যবহারের জন্য** (CC BY-NC-SA) | Stanza-র ট্যাগার, PROIEL treebank-এ প্রশিক্ষিত (CC BY-NC-SA); Whitaker's WORDS; নম্বর WLC+, Byz+ ও LXX-Brenton+ থেকে |
| Peshitta+: সিরীয় Peshitta শব্দে শব্দে, এর ইংরেজি ও Strong's নম্বর গ্রিক থেকে | Byz+ ও STEPBible (CC BY), Murdock ও Etheridge-এর অনুবাদ |
| Greek NT: Byzantine Majority Text (Byz, 2018) | Robinson ও Pierpont |
| Byz+: বাইজেন্টাইন গ্রিক নতুন নিয়ম শব্দে শব্দে | Robinson ও Pierpont; ইংরেজি STEPBible থেকে (CC BY) |
| Westminster Leningrad Codex (WLC), হিব্রু পুরোনো নিয়ম, এবং শব্দে শব্দে WLC+ | Open Scriptures; WLC+-এর ইংরেজি STEPBible থেকে (CC BY) |
| Strong's নম্বরসহ Webster's Bible (Webster+) | eBible.org; নম্বরগুলো KJV+ থেকে নেওয়া |
| Berean Standard Bible (BSB), খ্রীষ্টের কথা লাল রঙে | berean.bible |
| Strong's নম্বরসহ Berean Standard Bible (BSB+) | berean.bible, তার অনুবাদ-টেবিল থেকে |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, Christian Classics Ethereal Library থেকে |
| Adam Clarke's Commentary on the Bible | CrossWire, Wikisource থেকে |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, Wikisource থেকে |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, Wikisource থেকে |
| Spurgeon's Treasury of David (গীতসংহিতা) | CrossWire, Spurgeon Archive থেকে |
| OpenBible.info Cross-References, যে লিঙ্কগুলো পাঠকেরা সহায়ক বলে ভোট দিয়েছেন | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, Christian Classics Ethereal Library থেকে |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, Christian Classics Ethereal Library থেকে |
| Bible Places: প্রতিটি স্থান কোথায়, আর যে আয়াতগুলোতে তার নাম আছে | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, Akai Tsurugi-র সংস্করণ (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), অসংক্ষেপিত | Eliran Wong-এর সংস্করণ |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, Christian Classics Ethereal Library থেকে |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: পনেরোটি মানচিত্র, কুলপতিরা, মিসর থেকে বহির্গমন ও গোষ্ঠীগুলো থেকে দায়ূদের রাজ্য, বিভক্ত রাজ্য এবং অশূরীয়, বাবিলীয় ও পারসিক সাম্রাজ্য পেরিয়ে যীশুর দেশ ও সেবাকাজ, পৌলের যাত্রা, সাতটি মণ্ডলী ও রোমান সাম্রাজ্য পর্যন্ত, সঙ্গে পুরোনো নিয়মের ও যীশুর সময়ের যিরূশালেমের নকশা | অ্যাপের জন্য আঁকা, OpenBible.info (CC BY), NASA ও USGS-এর ভূপ্রকৃতি এবং Natural Earth থেকে |
| The Works of Flavius Josephus (Whiston-এর অনুবাদ): তাঁর Life, Antiquities, Wars of the Jews, Against Apion | Christian Classics Ethereal Library |
| Edersheim's The Life and Times of Jesus the Messiah | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (Forbush-এর সংস্করণ, 1926) | Project Gutenberg |
| Bunyan's The Pilgrim's Progress, দুই খণ্ডই | Christian Classics Ethereal Library |
| Brother Lawrence's The Practice of the Presence of God | Christian Classics Ethereal Library |
| Clarence Larkin-এর Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) ও Rightly Dividing the Word (1921), তাদের চার্টগুলো ছবি হিসেবে | মুদ্রিত বইগুলোর Internet Archive-এর স্ক্যান |
| E. M. Bounds on Prayer: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity ও The Weapon of Prayer | Christian Classics Ethereal Library |
| Sheldon's In His Steps (1896) | Christian Classics Ethereal Library |
| Strong's Systematic Theology (1907), তিনটি খণ্ডই | Project Gutenberg |

<!-- mac -->
e-Sword X-এও এগুলোর কোনোটি থাকলে, তার বদলে সেই কপি পড়তে পারেন: লাইব্রেরি স্ক্রিনে [e-Sword X-এও আছে](app:library#copies)-এর নিচে এর পাশে **e-Sword X** বাছুন। সেই তালিকা কেবল **e-Sword X থেকে পড়ুন** চালু থাকলে দেখা যায়।
<!-- /mac -->

## ফরম্যাট

অ্যাপটি e-Sword X-এর Mac ফরম্যাট পড়ে:

| এক্সটেনশন | কী |
|---|---|
| `.bbli` | বাইবেল |
| `.cmti` | ভাষ্য |
| `.dcti` | অভিধান |
| `.lexi` | শব্দকোষ |
| `.refi` | রেফারেন্স বই, এবং মানচিত্র ও সময়রেখা |
| `.devi` | আধ্যাত্মিক পাঠ |

লাইব্রেরি স্ক্রিন মানচিত্র ও সময়রেখাকে নিজস্ব কার্ড দেয়, তালমুদের ট্র্যাক্টেটগুলোকেও।

এটি e-Sword for Windows-এর ফরম্যাট (`.bblx`, `.cmtx` ইত্যাদি), EPUB বা SWORD মডিউল পড়ে না। কোনো মডিউল দুই ফরম্যাটেই পাওয়া গেলে Mac-এরটি নিন, Windows-এও: e-Sword for Windows তার মডিউলের লেখা এনক্রিপ্ট করে, তাই অ্যাপ তা পড়তে পারে না।

## মডিউল যোগ করা

<!-- mac -->
- **e-Sword থেকে**: e-Sword X-এর Download উইন্ডোতে সেগুলো ডাউনলোড করুন। সেগুলো তার লাইব্রেরিতে যায়, যা অ্যাপ পড়ে।
<!-- /mac -->
- **অন্য জায়গা থেকে**: ফাইলটি আপনার মডিউল ফোল্ডারে কপি করুন (কোনো সাবফোল্ডারে নয়)। লাইব্রেরি স্ক্রিনে **<!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) বা <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->-এ দেখান** সেটি খোলে।

তারপর **আবার স্ক্যান** চাপুন।

ফোন বা ট্যাবলেটে ☰ › লাইব্রেরি খুলুন:

- **ডাউনলোডের জন্য** আরও মডিউলের তালিকা দেয়: একটির পাশের ডাউনলোড বোতামে ট্যাপ করুন।
- **Files থেকে যোগ করুন** ডিভাইসে থাকা একটি মডিউল ফাইল যোগ করে।
- আপনার ডাউনলোড করা বা যোগ করা মডিউলের পাশের ময়লার ঝুড়ি সেটি সরিয়ে দেয়।

## মডিউল তৈরি

কিছু লেখা e-Sword-এর ডাউনলোডে নেই। অ্যাপের সোর্স কোডের স্ক্রিপ্ট (অ্যাপের ভেতরে নয়) বিনামূল্যের উৎস থেকে সেগুলো তৈরি করে। এগুলোর জন্য Python 3 লাগে, Mac-এ বা Windows-এ। তৈরি মডিউল আপনার মডিউল ফোল্ডারে রাখুন, **আবার স্ক্যান**-এর পরে তা দেখা যাবে। এগুলোর আয়াত KJV-এর মতো নম্বর দেওয়া, তাই ‘তুলনা’-য় এর পাশে মিলে যায়।

| লেখা | উৎস |
|---|---|
| Targum (ইংরেজি), ব্যাবিলনীয় তালমুদ। আরামাইক টার্গুম ও Pseudo-Jonathan বিল্ট-ইন; শুধু যদি তার বদলে Sefaria-র একত্রিত লেখা চান তবেই এগুলো তৈরি করুন | Sefaria |
| Beza's Greek New Testament (1598), এবং শব্দে শব্দে Beza 1598+ | textus-receptus.com, STEPBible |
| Latin+, Jerome-এর Vulgate শব্দে শব্দে, Strong's নম্বরসহ (e-Sword-এর Latin Vulgate লাগে) | Stanza, Whitaker's WORDS, STEPBible |
| Targum+ ও Ps-Jon+, শব্দে শব্দে। দুটিই বিল্ট-ইন; শুধু যদি Sefaria-র একত্রিত লেখা থেকে চান তবেই এগুলো তৈরি করুন | Sefaria, Jastrow |
| Peshitta SEDRA: Peshitta শব্দে শব্দে, SEDRA-র সিরীয় শব্দার্থ ও ব্যাকরণসহ | ETCBC, SEDRA |
| The Rheims New Testament (1582), স্ক্যান করা বই থেকে পড়া | Internet Archive |
| Stephanus' Textus Receptus (1550), শব্দে শব্দে TR 1550+, এবং Green's Modern King James Version তার 1993-এর লেখায়, MKJV 1993 নামে (e-Sword-এর MKJV তাঁর 1998-এর সংশোধন); প্রতিটির KJV-এর সঙ্গে নিজস্ব পার্থক্যের তালিকা আছে | CrossWire, STEPBible |

সবই পাবলিক ডোমেইন বা খোলা লাইসেন্সে, তবে কিছু Sefaria অনুবাদ, SEDRA-র শব্দার্থ, Jastrow-এর অভিধান ও Textus Receptus শুধু অ-বাণিজ্যিক ব্যবহারের জন্য, আর Modern King James Version কপিরাইটযুক্ত। ব্যক্তিগত অধ্যয়নে কোনো সমস্যা নেই।

## রাখার মতো বিনামূল্যের মডিউল

এগুলো পাবলিক ডোমেইন। e-Sword চিহ্নিতগুলো আসে e-Sword X-এর Download উইন্ডো থেকে; বাকিগুলো [Bible Support](https://www.biblesupport.com)-এ আছে (বিনামূল্যে সাইন ইন)।

**বাইবেল**

- Greek NT INT+ (e-Sword): KJV ও আধুনিক সংস্করণগুলোর পেছনের গ্রিকের জন্য একক সেরা টুল।
- Greek NT TR+ ও WH+ (e-Sword): Strong's নম্বর ও ব্যাকরণসহ আরও দুটি গ্রিক পাঠ।
- Greek OT+ ও Hebrew OT+ (e-Sword): গ্রিক ও হিব্রুতে পুরোনো নিয়ম, Strong's নম্বরসহ।

**ভাষ্য**

- Vincent's Word Studies (e-Sword): গ্রিক শব্দগুলোর ওপর টীকা, আয়াতে আয়াতে। Robertson's Word Pictures (e-Sword) একই রকম, কিন্তু সবটা পাবলিক ডোমেইন নয়: এর শেষ দুই খণ্ড যুক্তরাষ্ট্রে 2028 ও 2029 পর্যন্ত কপিরাইটযুক্ত।
- The Cambridge Bible, Bullinger's Companion Bible ও MacLaren's Expositions (e-Sword); Lange ও Meyer (Bible Support)।

**বই ও আধ্যাত্মিক পাঠ**

- The Ante-Nicene Fathers, Calvin's Institutes ও Schaff's History of the Christian Church (e-Sword)।
- Spurgeon's Faith's Checkbook ও তাঁর উপদেশগুলো (Bible Support)।

- প্রতিটি মডিউল নিজে ডাউনলোড করুন: e-Sword-এর মডিউল অন্যকে দেওয়া যায় না, তাই অন্য কারও কপি করবেন না।
- কপিরাইটযুক্ত কাজের জন্য, যেমন আধুনিক অনুবাদ ও ভাষ্য, [eStudySource](https://estudysource.com/) লাইসেন্সপ্রাপ্ত, উচ্চমানের মডিউল বিক্রি করে।
- যে বই শুধু EPUB বা সাধারণ লেখা হিসেবে আছে, তা আগে `.refi`-তে রূপান্তর করতে হবে।

## e-Sword-কে ধন্যবাদ

Rick Meyers 2000 সাল থেকে e-Sword বিনামূল্যে দিয়ে আসছেন, আর এটি ঈশ্বরের বাক্য, সঙ্গে সারা জীবনের ভাষ্য, অভিধান ও শব্দকোষ, লক্ষ লক্ষ মানুষের হাতে পৌঁছে দিয়েছে। এই অ্যাপ e-Sword X-এর ফরম্যাট পড়ে এবং, আপনার e-Sword X থাকলে, তার লাইব্রেরিও। এর জন্য এটি তাঁর কাজের কাছে ঋণী। ধন্যবাদ, Rick।

- e-Sword বিনামূল্যে, কিন্তু তা শেয়ার করার অধিকার আমাদের নেই। এর লাইসেন্স মডিউলগুলো অন্যকে দেওয়ার অনুমতি দেয় না, তাই অ্যাপ কখনো সেগুলো কপি করে না, আর e-Sword-এর কিছুই এতে বিল্ট-ইন নেই।
- তাঁর কাজে সহায়তা করতে দেখুন [e-sword.net](https://www.e-sword.net/support.html)।
