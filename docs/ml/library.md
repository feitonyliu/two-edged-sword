<!-- source: library.md 2644b0a6e226 -->

# ലൈബ്രറി

<!-- mac -->
Mac-ൽ, ആപ്പ് ബൈബിളുകളും പുസ്തകങ്ങളും മൂന്ന് സ്ഥലങ്ങളിൽനിന്ന് വായിക്കുന്നു, അവയിൽ ഒരിക്കലും മാറ്റം വരുത്തുന്നില്ല:

| ഫോൾഡർ | എന്ത് |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | നിങ്ങളുടെ മൊഡ്യൂൾ ഫോൾഡർ: നിങ്ങൾ കോപ്പി ചെയ്യുന്നവയും, നിങ്ങൾ നിർമ്മിക്കുന്ന മൊഡ്യൂളുകളും |
| ആപ്പിനുള്ളിൽ | ബിൽറ്റ്-ഇൻ മൊഡ്യൂളുകൾ (താഴെ) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | e-Sword X-ന്റെ ലൈബ്രറി, നിങ്ങൾക്ക് e-Sword X ഉണ്ടെങ്കിൽ |

- ഒന്നിലധികം സ്ഥലങ്ങളിൽ ഒരു മൊഡ്യൂൾ ഉണ്ടെങ്കിൽ, ഈ പട്ടികയിലെ ആദ്യത്തേത് ഉപയോഗിക്കും, **e-Sword X-ലും** എന്നതിനു കീഴിൽ നിങ്ങൾ e-Sword X-ന്റെ പകർപ്പ് തിരഞ്ഞെടുക്കുന്നില്ലെങ്കിൽ.
- e-Sword X ആവശ്യമില്ല. അതില്ലെങ്കിൽ, ആ ഫോൾഡർ ഒഴിവാക്കും.
- e-Sword X-ന്റെ ലൈബ്രറി ഒഴിവാക്കാൻ, ലൈബ്രറി സ്ക്രീനിൽ **e-Sword X-ൽ വായിക്കുക** ഓഫാക്കുക.
<!-- /mac -->

<!-- windows -->
Windows-ൽ, ആപ്പ് ബൈബിളുകളും പുസ്തകങ്ങളും രണ്ട് സ്ഥലങ്ങളിൽനിന്ന് വായിക്കുന്നു, അവയിൽ ഒരിക്കലും മാറ്റം വരുത്തുന്നില്ല:

| ഫോൾഡർ | എന്ത് |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | നിങ്ങളുടെ മൊഡ്യൂൾ ഫോൾഡർ: നിങ്ങൾ കോപ്പി ചെയ്യുന്നവയും, നിങ്ങൾ നിർമ്മിക്കുന്ന മൊഡ്യൂളുകളും |
| ആപ്പിനുള്ളിൽ | ബിൽറ്റ്-ഇൻ മൊഡ്യൂളുകൾ (താഴെ) |

രണ്ടിലും ഒരു മൊഡ്യൂൾ ഉണ്ടെങ്കിൽ, നിങ്ങളുടെ മൊഡ്യൂൾ ഫോൾഡറിലെ പകർപ്പ് ഉപയോഗിക്കും.
<!-- /windows -->

<!-- github -->
**ഉള്ളടക്കം:** [ലൈബ്രറി സ്ക്രീൻ](#the-library-screen) · [ബിൽറ്റ്-ഇൻ മൊഡ്യൂളുകൾ](#built-in-modules) · [ഫോർമാറ്റുകൾ](#formats) · [മൊഡ്യൂളുകൾ ചേർക്കൽ](#adding-modules) · [മൊഡ്യൂളുകൾ നിർമ്മിക്കൽ](#building-modules) · [ഉണ്ടായിരിക്കേണ്ട സൗജന്യ മൊഡ്യൂളുകൾ](#free-modules-worth-having) · [e-Sword-ന് നന്ദി](#thanks-to-e-sword)
<!-- /github -->

## ലൈബ്രറി സ്ക്രീൻ

- ഇത് എല്ലാ മൊഡ്യൂളുകളും അവയുടെ വലുപ്പവും സവിശേഷതകളും സഹിതം പട്ടികപ്പെടുത്തുന്നു. ഒന്നിനരികിലെ ⓘ അതിന്റെ വിവരണം, അതിന്റെ നിബന്ധനകൾ (പബ്ലിക് ഡൊമെയ്ൻ, തുറന്ന ലൈസൻസ്, വാണിജ്യേതര അല്ലെങ്കിൽ വ്യക്തിപരമായ ഉപയോഗം), അത് ഏത് ഫോൾഡറിൽനിന്ന് വന്നു എന്നിവ കാണിക്കുന്നു. ആപ്പ് നിർമ്മിക്കുന്ന മൊഡ്യൂളുകൾക്ക് ആ ജോലിയുടെ ഒരു ചെറിയ ചരിത്രവുമുണ്ട്.
- **തിരഞ്ഞെടുപ്പിൽ** ബൈബിൾ മെനുവിൽ ഏതെല്ലാം ബൈബിളുകൾ കാണിക്കണമെന്ന് തിരഞ്ഞെടുക്കുന്നു. മെനു അവയെ ഭാഷ തിരിച്ച് ഗ്രൂപ്പ് ചെയ്യുന്നു: ആദ്യം ഇംഗ്ലീഷ്, പിന്നെ മറ്റ് ഭാഷകൾ, പിന്നെ മൂലഭാഷകൾ.
- ഡിഫോൾട്ട് ബൈബിളും, [ഭാഷ്യങ്ങളുടെ](app:library#commentaries), [നിഘണ്ടുക്കളുടെ](app:library#dictionaries) ക്രമവും സജ്ജമാക്കുക.
- **വീണ്ടും സ്കാൻ ചെയ്യുക** ആപ്പ് തുടങ്ങിയതിനുശേഷം ചേർത്ത മൊഡ്യൂളുകൾ കണ്ടെത്തുന്നു.
- **<!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) അല്ലെങ്കിൽ <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->-ൽ കാണിക്കുക** നിങ്ങളുടെ മൊഡ്യൂൾ ഫോൾഡർ തുറക്കുന്നു.
<!-- mac -->
- **e-Sword X-ൽ വായിക്കുക** e-Sword X-ന്റെ ലൈബ്രറി ഓണാക്കുകയോ ഓഫാക്കുകയോ ചെയ്യുന്നു.
- [e-Sword X-ലും](app:library#copies) ആപ്പിനും e-Sword X-നും ഉള്ള മൊഡ്യൂളുകളും, ഓരോന്നിനും ഏത് പകർപ്പാണ് വായിക്കുന്നതെന്നും പട്ടികപ്പെടുത്തുന്നു. ആപ്പിന്റെ സ്വന്തം പകർപ്പാണ് ഡിഫോൾട്ട്. ഓരോ തിരഞ്ഞെടുപ്പിനും അരികിലെ ⓘ അത് വിശദീകരിക്കുന്നു.
<!-- /mac -->

## ബിൽറ്റ്-ഇൻ മൊഡ്യൂളുകൾ

ആപ്പ് ഇവയോടെയാണ് വരുന്നത്, അതിനാൽ മറ്റൊന്നും ഇൻസ്റ്റാൾ ചെയ്യാതെ പ്രവർത്തിക്കും. പട്ടിക മറ്റൊന്ന് പറയുന്നില്ലെങ്കിൽ എല്ലാം പബ്ലിക് ഡൊമെയ്ൻ ആണ്. ഓരോ മൊഡ്യൂളിന്റെയും ⓘ അതിന്റെ കടപ്പാട് കാണിക്കുന്നു.

| മൊഡ്യൂൾ | ഉറവിടം |
|---|---|
| King James Version (KJV), ക്രിസ്തുവിന്റെ വാക്കുകൾ ചുവപ്പിൽ | eBible.org, CrossWire |
| King James Version, Strong's നമ്പറുകളോടെ (KJV+) | eBible.org, CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | KJV+-ൽനിന്ന് എണ്ണിയെടുത്തത് |
| Treasury of Scripture Knowledge (TSK), ക്രോസ് റഫറൻസുകൾ | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, Christian Classics Ethereal Library-ൽനിന്ന് |
| Easton's Bible Dictionary | CrossWire, Christian Classics Ethereal Library-ൽനിന്ന് |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), ക്രിസ്തുവിന്റെ വാക്കുകൾ ചുവപ്പിൽ | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Brenton's English Septuagint (1844), അപ്പോക്രിഫ സഹിതം | eBible.org |
| Brenton's Greek Septuagint (1844), അപ്പോക്രിഫ സഹിതം | eBible.org |
| Tyndale's Bible (1526–1534) | CrossWire, Wikisource-ൽനിന്ന് |
| Geneva Bible (1599) | CrossWire |
| Douay-Rheims Bible (Challoner-ന്റെ പരിഷ്കരണം) | CrossWire |
| Latin Vulgate (Clementine, 1592) | Clementine Vulgate Project |
| Syriac Peshitta New Testament (1905) | CrossWire |
| Peshitta New Testament-ന്റെ Murdock-ന്റെയും Etheridge-ന്റെയും ഇംഗ്ലീഷ് വിവർത്തനങ്ങൾ | CrossWire |
| Ginsburg's Hebrew Bible (1894), വാക്കുവാക്കായ Ginsburg+-ഉം | Ginsburg Hebrew Bible project (Apache-2.0, GPL-3.0); Ginsburg+-ന്റെ ഇംഗ്ലീഷ് WLC+-ൽനിന്ന് |
| Miqra according to the Masorah (MAM): Aleppo Codex-ന്റെ എബ്രായ പഴയ നിയമം, വാക്കുവാക്കായ MAM+-ഉം | Hebrew Wikisource (CC BY-SA); MAM+-ന്റെ ഇംഗ്ലീഷ് WLC+-ൽനിന്ന് |
| Targum (അരാമ്യ): തോറയെക്കുറിച്ച് Onkelos, പ്രവാചകന്മാരെക്കുറിച്ച് Jonathan, എഴുത്തുകളുടെ തർഗൂമുകൾ | Sefaria: Torat Emet-ന്റെ Onkelos, Mikraot Gedolot, Wikisource-ന്റെ ദിനവൃത്താന്തങ്ങൾ |
| Targum Pseudo-Jonathan (അരാമ്യ) | Sefaria, Torat Emet-ൽനിന്ന് |
| Targum Pseudo-Jonathan (ഇംഗ്ലീഷ്): Etheridge-ന്റെ വിവർത്തനം (1862) | Sefaria; അതിന്റെ Community Translation-ൽനിന്ന് ഒരു വാക്യം (CC0) |
| Targum+, Ps-Jon+: അരാമ്യ തർഗൂമും Targum Pseudo-Jonathan-ഉം വാക്കുവാക്കായി, Strong's നമ്പറുകളും ഇംഗ്ലീഷും സഹിതം. **Non-commercial use only** (വാണിജ്യേതര ഉപയോഗത്തിന് മാത്രം, CC BY-NC) | ഒരു വാക്ക് എബ്രായവുമായി ജോടി ചേരുന്നിടത്ത് ഇംഗ്ലീഷും നമ്പറുകളും WLC+-ൽനിന്ന് (STEPBible, CC BY), അല്ലാത്തിടത്ത് Jastrow-ന്റെ നിഘണ്ടുവിൽനിന്ന് (Sefaria-യുടെ ഡിജിറ്റൽ പതിപ്പ്, CC BY-NC) |
| LXX-Brenton+: ഗ്രീക്ക് സെപ്റ്റുവജിന്റ് വാക്കുവാക്കായി, അപ്പോക്രിഫയും Strong's നമ്പറുകളും ഇംഗ്ലീഷും സഹിതം | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: Clementine Vulgate വാക്കുവാക്കായി, Strong's നമ്പറുകളും ഇംഗ്ലീഷും സഹിതം. **Non-commercial use only** (വാണിജ്യേതര ഉപയോഗത്തിന് മാത്രം, CC BY-NC-SA) | PROIEL treebank-ൽ (CC BY-NC-SA) പരിശീലിപ്പിച്ച Stanza-യുടെ ടാഗർ; Whitaker's WORDS; നമ്പറുകൾ WLC+, Byz+, LXX-Brenton+ എന്നിവയിൽനിന്ന് |
| Peshitta+: സുറിയാനി Peshitta വാക്കുവാക്കായി, അതിന്റെ ഇംഗ്ലീഷും Strong's നമ്പറുകളും ഗ്രീക്കിൽനിന്ന് | Byz+, STEPBible (CC BY), Murdock-ന്റെയും Etheridge-ന്റെയും വിവർത്തനങ്ങൾ |
| Greek NT: Byzantine Majority Text (Byz, 2018) | Robinson, Pierpont |
| Byz+: ബൈസന്റൈൻ ഗ്രീക്ക് പുതിയ നിയമം വാക്കുവാക്കായി | Robinson, Pierpont; ഇംഗ്ലീഷ് STEPBible-ൽനിന്ന് (CC BY) |
| The Westminster Leningrad Codex (WLC), എബ്രായ പഴയ നിയമം, വാക്കുവാക്കായ WLC+-ഉം | Open Scriptures; WLC+-ന്റെ ഇംഗ്ലീഷ് STEPBible-ൽനിന്ന് (CC BY) |
| Webster's Bible, Strong's നമ്പറുകളോടെ (Webster+) | eBible.org; നമ്പറുകൾ KJV+-ൽനിന്ന് കൊണ്ടുവന്നത് |
| Berean Standard Bible (BSB), ക്രിസ്തുവിന്റെ വാക്കുകൾ ചുവപ്പിൽ | berean.bible |
| Berean Standard Bible, Strong's നമ്പറുകളോടെ (BSB+) | berean.bible, അതിന്റെ വിവർത്തന പട്ടികകളിൽനിന്ന് |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, Christian Classics Ethereal Library-ൽനിന്ന് |
| Adam Clarke's Commentary on the Bible | CrossWire, Wikisource-ൽനിന്ന് |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, Wikisource-ൽനിന്ന് |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, Wikisource-ൽനിന്ന് |
| Spurgeon's Treasury of David (സങ്കീർത്തനങ്ങൾ) | CrossWire, Spurgeon Archive-ൽനിന്ന് |
| OpenBible.info Cross-References, വായനക്കാർ സഹായകരമെന്ന് വോട്ട് ചെയ്ത ലിങ്കുകൾ | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, Christian Classics Ethereal Library-ൽനിന്ന് |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, Christian Classics Ethereal Library-ൽനിന്ന് |
| Bible Places: ഓരോ സ്ഥലവും എവിടെയാണ്, അതിന്റെ പേര് പറയുന്ന വാക്യങ്ങൾ | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, Akai Tsurugi-യുടെ പതിപ്പ് (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), സംക്ഷേപിക്കാത്തത് | Eliran Wong-ന്റെ പതിപ്പ് |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, Christian Classics Ethereal Library-ൽനിന്ന് |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: പതിനഞ്ച് ഭൂപടങ്ങൾ, ഗോത്രപിതാക്കന്മാർ, പുറപ്പാട്, ഗോത്രങ്ങൾ എന്നിവ മുതൽ ദാവീദിന്റെ രാജ്യം, വിഭജിക്കപ്പെട്ട രാജ്യങ്ങൾ, അശ്ശൂർ, ബാബിലോൺ, പേർഷ്യ സാമ്രാജ്യങ്ങൾ എന്നിവയിലൂടെ യേശുവിന്റെ നാടും ശുശ്രൂഷയും, പൗലൊസിന്റെ യാത്രകൾ, ഏഴ് സഭകൾ, റോമാ സാമ്രാജ്യം വരെ, പഴയ നിയമ കാലത്തെയും യേശുവിന്റെ കാലത്തെയും യെരൂശലേമിന്റെ രൂപരേഖകളോടെ | ആപ്പിനായി വരച്ചത്, OpenBible.info (CC BY), NASA, USGS ഭൂപ്രകൃതി, Natural Earth എന്നിവയിൽനിന്ന് |
| The Works of Flavius Josephus (Whiston-ന്റെ വിവർത്തനം): his Life, the Antiquities, the Wars of the Jews, Against Apion | Christian Classics Ethereal Library |
| Edersheim's The Life and Times of Jesus the Messiah | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (Forbush-ന്റെ പതിപ്പ്, 1926) | Project Gutenberg |
| Bunyan's The Pilgrim's Progress, രണ്ട് ഭാഗങ്ങളും | Christian Classics Ethereal Library |
| Brother Lawrence's The Practice of the Presence of God | Christian Classics Ethereal Library |
| Clarence Larkin's Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921), Rightly Dividing the Word (1921), അവയുടെ ചാർട്ടുകൾ ചിത്രങ്ങളായി | അച്ചടിച്ച പുസ്തകങ്ങളുടെ Internet Archive സ്കാനുകൾ |
| E. M. Bounds on Prayer: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity and The Weapon of Prayer | Christian Classics Ethereal Library |
| Sheldon's In His Steps (1896) | Christian Classics Ethereal Library |
| Strong's Systematic Theology (1907), മൂന്ന് വാല്യങ്ങളും | Project Gutenberg |

<!-- mac -->
e-Sword X-നും ഇവയിൽ ഒന്ന് ഉണ്ടെങ്കിൽ, പകരം അതിന്റെ പകർപ്പ് വായിക്കാം: ലൈബ്രറി സ്ക്രീനിലെ [e-Sword X-ലും](app:library#copies) എന്നതിനു കീഴിൽ അതിനരികിലുള്ള **e-Sword X** തിരഞ്ഞെടുക്കുക. **e-Sword X-ൽ വായിക്കുക** ഓണായിരിക്കുമ്പോൾ മാത്രമേ ആ പട്ടിക കാണിക്കൂ.
<!-- /mac -->

## ഫോർമാറ്റുകൾ

ആപ്പ് e-Sword X-ന്റെ Mac ഫോർമാറ്റുകൾ വായിക്കുന്നു:

| എക്സ്റ്റൻഷൻ | എന്ത് |
|---|---|
| `.bbli` | ബൈബിളുകൾ |
| `.cmti` | ഭാഷ്യങ്ങൾ |
| `.dcti` | നിഘണ്ടുക്കൾ |
| `.lexi` | ലെക്സിക്കണുകൾ |
| `.refi` | റഫറൻസ് പുസ്തകങ്ങൾ, ഭൂപടങ്ങളും കാലരേഖകളും |
| `.devi` | ധ്യാനലേഖനങ്ങൾ |

ലൈബ്രറി സ്ക്രീൻ ഭൂപടങ്ങൾക്കും കാലരേഖകൾക്കും സ്വന്തമായി ഒരു കാർഡ് നൽകുന്നു, തൽമൂദിന്റെ ട്രാക്റ്റേറ്റുകൾക്കും.

Windows-നുള്ള e-Sword-ന്റെ ഫോർമാറ്റുകൾ (`.bblx`, `.cmtx` തുടങ്ങിയവ), EPUB, SWORD മൊഡ്യൂളുകൾ എന്നിവ ഇത് വായിക്കുന്നില്ല. ഒരു മൊഡ്യൂൾ രണ്ട് ഫോർമാറ്റുകളിലും വരുന്നുവെങ്കിൽ, Windows-ലും Mac ഫോർമാറ്റ് എടുക്കുക: Windows-നുള്ള e-Sword അതിന്റെ മൊഡ്യൂളുകളുടെ പാഠം എൻക്രിപ്റ്റ് ചെയ്യുന്നു, അതിനാൽ ആപ്പിന് അത് വായിക്കാനാവില്ല.

## മൊഡ്യൂളുകൾ ചേർക്കൽ

<!-- mac -->
- **e-Sword-ൽനിന്ന്**: e-Sword X-ന്റെ Download ജാലകത്തിൽ അവ ഡൗൺലോഡ് ചെയ്യുക. ആപ്പ് വായിക്കുന്ന അതിന്റെ ലൈബ്രറിയിലേക്ക് അവ പോകുന്നു.
<!-- /mac -->
- **മറ്റിടങ്ങളിൽനിന്ന്**: ഫയൽ നിങ്ങളുടെ മൊഡ്യൂൾ ഫോൾഡറിലേക്ക് (ഒരു ഉപഫോൾഡറിലേക്കല്ല) കോപ്പി ചെയ്യുക. ലൈബ്രറി സ്ക്രീനിലെ **<!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) അല്ലെങ്കിൽ <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->-ൽ കാണിക്കുക** അത് തുറക്കുന്നു.

എന്നിട്ട് **വീണ്ടും സ്കാൻ ചെയ്യുക** അമർത്തുക.

ഫോണിലോ ടാബ്ലറ്റിലോ, ☰ › ലൈബ്രറി തുറക്കുക:

- **ഡൗൺലോഡ് ചെയ്യാൻ** കൂടുതൽ മൊഡ്യൂളുകൾ പട്ടികപ്പെടുത്തുന്നു: ഒന്നിനരികിലെ ഡൗൺലോഡ് ബട്ടൺ ടാപ്പ് ചെയ്യുക.
- **Files-ൽ നിന്ന് ചേർക്കുക** ഉപകരണത്തിലുള്ള ഒരു മൊഡ്യൂൾ ഫയൽ ചേർക്കുന്നു.
- നിങ്ങൾ ഡൗൺലോഡ് ചെയ്തതോ ചേർത്തതോ ആയ ഒരു മൊഡ്യൂളിനരികിലെ ചവറ്റുകൊട്ട അത് നീക്കം ചെയ്യുന്നു.

## മൊഡ്യൂളുകൾ നിർമ്മിക്കൽ

ചില പാഠങ്ങൾ e-Sword ഡൗൺലോഡുകളല്ല. ആപ്പിന്റെ സോഴ്സ് കോഡിലെ (ആപ്പിലല്ല) സ്ക്രിപ്റ്റുകൾ സൗജന്യ ഉറവിടങ്ങളിൽനിന്ന് അവ നിർമ്മിക്കുന്നു. അവയ്ക്ക് Mac-ലോ Windows-ലോ Python 3 വേണം. നിർമ്മിച്ച മൊഡ്യൂൾ നിങ്ങളുടെ മൊഡ്യൂൾ ഫോൾഡറിൽ ഇട്ടാൽ **വീണ്ടും സ്കാൻ ചെയ്യുക**-ക്കു ശേഷം അത് കാണിക്കും. അവയുടെ വാക്യങ്ങൾ KJV-യുടേതുപോലെ നമ്പർ ചെയ്തിരിക്കുന്നു, അതിനാൽ താരതമ്യത്തിൽ അവ അതിനരികിൽ ഒത്തുനിൽക്കും.

| പാഠം | ഉറവിടം |
|---|---|
| Targum (ഇംഗ്ലീഷ്), ബാബിലോണിയൻ തൽമൂദ്. അരാമ്യ തർഗൂമും Pseudo-Jonathan-ഉം ബിൽറ്റ്-ഇൻ ആണ്; പകരം Sefaria-യുടെ ലയിപ്പിച്ച പാഠം വേണമെങ്കിൽ മാത്രം അവ നിർമ്മിക്കുക | Sefaria |
| Beza's Greek New Testament (1598), വാക്കുവാക്കായ Beza 1598+-ഉം | textus-receptus.com, STEPBible |
| Latin+, Jerome-ന്റെ Vulgate വാക്കുവാക്കായി, Strong's നമ്പറുകളോടെ (e-Sword-ന്റെ Latin Vulgate ആവശ്യമാണ്) | Stanza, Whitaker's WORDS, STEPBible |
| Targum+, Ps-Jon+, വാക്കുവാക്കായി. രണ്ടും ബിൽറ്റ്-ഇൻ ആണ്; പകരം Sefaria-യുടെ ലയിപ്പിച്ച പാഠത്തിൽനിന്ന് വേണമെങ്കിൽ മാത്രം അവ നിർമ്മിക്കുക | Sefaria, Jastrow |
| Peshitta SEDRA: Peshitta വാക്കുവാക്കായി, SEDRA-യുടെ സുറിയാനി അർത്ഥക്കുറിപ്പുകളും വ്യാകരണവും സഹിതം | ETCBC, SEDRA |
| The Rheims New Testament (1582), സ്കാൻ ചെയ്ത പുസ്തകത്തിൽനിന്ന് വായിച്ചത് | Internet Archive |
| Stephanus' Textus Receptus (1550), വാക്കുവാക്കായ TR 1550+, Green-ന്റെ Modern King James Version അതിന്റെ 1993 പാഠത്തിൽ MKJV 1993 ആയി (e-Sword-ന്റെ MKJV അദ്ദേഹത്തിന്റെ 1998 പരിഷ്കരണമാണ്); ഓരോന്നിനും KJV-യിൽനിന്നുള്ള സ്വന്തം വ്യത്യാസങ്ങളുണ്ട് | CrossWire, STEPBible |

ചില Sefaria വിവർത്തനങ്ങൾ, SEDRA-യുടെ അർത്ഥക്കുറിപ്പുകൾ, Jastrow-ന്റെ നിഘണ്ടു, Textus Receptus എന്നിവ വാണിജ്യേതര ഉപയോഗത്തിന് മാത്രമുള്ളതും, Modern King James Version പകർപ്പവകാശമുള്ളതും ഒഴികെ, എല്ലാം പബ്ലിക് ഡൊമെയ്ൻ അല്ലെങ്കിൽ തുറന്ന ലൈസൻസുള്ളവയാണ്. വ്യക്തിപരമായ പഠനത്തിന് കുഴപ്പമില്ല.

## ഉണ്ടായിരിക്കേണ്ട സൗജന്യ മൊഡ്യൂളുകൾ

ഇവ പബ്ലിക് ഡൊമെയ്ൻ ആണ്. e-Sword എന്ന് അടയാളപ്പെടുത്തിയവ e-Sword X-ന്റെ Download ജാലകത്തിൽനിന്ന് വരുന്നു; ബാക്കിയുള്ളവ [Bible Support](https://www.biblesupport.com)-ൽ ഉണ്ട് (സൗജന്യ സൈൻ ഇൻ).

**ബൈബിളുകൾ**

- Greek NT INT+ (e-Sword): KJV-ക്കും ആധുനിക പതിപ്പുകൾക്കും പിന്നിലെ ഗ്രീക്കിന് ഏറ്റവും മികച്ച ഒറ്റ ഉപകരണം.
- Greek NT TR+, WH+ (e-Sword): Strong's നമ്പറുകളും വ്യാകരണവുമുള്ള രണ്ട് ഗ്രീക്ക് പാഠങ്ങൾ കൂടി.
- Greek OT+, Hebrew OT+ (e-Sword): Strong's നമ്പറുകളോടെ, ഗ്രീക്കിലും എബ്രായത്തിലും പഴയ നിയമം.

**ഭാഷ്യങ്ങൾ**

- Vincent's Word Studies (e-Sword): ഗ്രീക്ക് വാക്കുകളെക്കുറിച്ചുള്ള കുറിപ്പുകൾ, വാക്യം തോറും. Robertson's Word Pictures (e-Sword) സമാനമാണ്, എന്നാൽ മുഴുവനും പബ്ലിക് ഡൊമെയ്ൻ അല്ല: അതിന്റെ അവസാന രണ്ട് വാല്യങ്ങൾക്ക് US-ൽ 2028, 2029 വരെ പകർപ്പവകാശമുണ്ട്.
- The Cambridge Bible, Bullinger's Companion Bible, MacLaren's Expositions (e-Sword); Lange, Meyer (Bible Support).

**പുസ്തകങ്ങളും ധ്യാനലേഖനങ്ങളും**

- The Ante-Nicene Fathers, Calvin's Institutes, Schaff's History of the Christian Church (e-Sword).
- Spurgeon's Faith's Checkbook, അദ്ദേഹത്തിന്റെ പ്രസംഗങ്ങൾ (Bible Support).

- ഓരോ മൊഡ്യൂളും സ്വയം ഡൗൺലോഡ് ചെയ്യുക: e-Sword-ന്റെ മൊഡ്യൂളുകൾ കൈമാറാൻ പാടില്ല, അതിനാൽ മറ്റൊരാളുടേത് കോപ്പി ചെയ്യരുത്.
- ആധുനിക വിവർത്തനങ്ങളും ഭാഷ്യങ്ങളും പോലുള്ള പകർപ്പവകാശമുള്ള കൃതികൾക്കായി, [eStudySource](https://estudysource.com/) ലൈസൻസുള്ള, ഉയർന്ന നിലവാരമുള്ള മൊഡ്യൂളുകൾ വിൽക്കുന്നു.
- EPUB ആയോ പ്ലെയിൻ ടെക്സ്റ്റ് ആയോ മാത്രം ഉള്ള ഒരു പുസ്തകം ആദ്യം `.refi` ആക്കി മാറ്റണം.

## e-Sword-ന് നന്ദി

2000 മുതൽ Rick Meyers e-Sword സൗജന്യമായി നൽകിവരുന്നു, ഒരു ആയുഷ്കാലത്തെ ഭാഷ്യങ്ങളും നിഘണ്ടുക്കളും ലെക്സിക്കണുകളും സഹിതം ദൈവവചനം ദശലക്ഷക്കണക്കിന് ആളുകളുടെ കൈകളിൽ അത് എത്തിച്ചിട്ടുണ്ട്. ഈ ആപ്പ് e-Sword X-ന്റെ ഫോർമാറ്റുകളും, നിങ്ങൾക്ക് e-Sword X ഉണ്ടെങ്കിൽ അതിന്റെ ലൈബ്രറിയും വായിക്കുന്നു. അത് അദ്ദേഹത്തിന്റെ അധ്വാനത്തോട് കടപ്പെട്ടിരിക്കുന്നു. നന്ദി, Rick.

- e-Sword സൗജന്യമാണ്, എന്നാൽ അത് പങ്കിടാൻ നമുക്ക് അവകാശമില്ല. അതിന്റെ ലൈസൻസ് മൊഡ്യൂളുകൾ കൈമാറാൻ അനുവദിക്കുന്നില്ല, അതിനാൽ ആപ്പ് ഒരിക്കലും അവ കോപ്പി ചെയ്യുന്നില്ല, e-Sword-ൽനിന്നുള്ള ഒന്നും ഇതിൽ ഉൾച്ചേർത്തിട്ടുമില്ല.
- അദ്ദേഹത്തിന്റെ പ്രവർത്തനത്തെ പിന്തുണയ്ക്കാൻ, [e-sword.net](https://www.e-sword.net/support.html) കാണുക.
