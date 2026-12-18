<!-- source: library.md 2644b0a6e226 -->

# စာကြည့်တိုက်

<!-- mac -->
Mac တွင် အက်ပ်သည် သမ္မာကျမ်းစာများနှင့် စာအုပ်များကို နေရာ သုံးခုမှ ဖတ်ပြီး ၎င်းတို့ကို ဘယ်တော့မှ မပြောင်းလဲပါ:

| ဖိုင်တွဲ | ပါဝင်သည်များ |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | သင့်မော်ဂျူးဖိုင်တွဲ: သင်ကူးထည့်သည်များနှင့် သင်တည်ဆောက်သော မော်ဂျူးများ |
| အက်ပ်အတွင်း | ပါဝင်ပြီးသား မော်ဂျူးများ (အောက်တွင်) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | e-Sword X ရှိလျှင် e-Sword X ၏ စာကြည့်တိုက် |

- မော်ဂျူးတစ်ခုသည် နေရာ တစ်ခုထက်ပို၍ ရှိလျှင် **e-Sword X တွင်လည်း** အောက်တွင် e-Sword X ၏ မိတ္တူကို ရွေးထားခြင်း မရှိပါက ဤစာရင်းရှိ ပထမ နေရာမှ မော်ဂျူးကို အသုံးပြုသည်။
- e-Sword X မလိုအပ်ပါ။ ၎င်းမရှိလျှင် ထိုဖိုင်တွဲကို ကျော်သည်။
- e-Sword X ၏ စာကြည့်တိုက်ကို ချန်ထားရန် စာကြည့်တိုက် စခရင်တွင် **e-Sword X ကို ဖတ်ရှုပါ** ကို ပိတ်ပါ။
<!-- /mac -->

<!-- windows -->
Windows တွင် အက်ပ်သည် သမ္မာကျမ်းစာများနှင့် စာအုပ်များကို နေရာ နှစ်ခုမှ ဖတ်ပြီး ၎င်းတို့ကို ဘယ်တော့မှ မပြောင်းလဲပါ:

| ဖိုင်တွဲ | ပါဝင်သည်များ |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | သင့်မော်ဂျူးဖိုင်တွဲ: သင်ကူးထည့်သည်များနှင့် သင်တည်ဆောက်သော မော်ဂျူးများ |
| အက်ပ်အတွင်း | ပါဝင်ပြီးသား မော်ဂျူးများ (အောက်တွင်) |

မော်ဂျူးတစ်ခုသည် နေရာ နှစ်ခုလုံးတွင် ရှိလျှင် သင့်မော်ဂျူးဖိုင်တွဲရှိ မိတ္တူကို အသုံးပြုသည်။
<!-- /windows -->

<!-- github -->
**မာတိကာ:** [စာကြည့်တိုက် စခရင်](#the-library-screen) · [ပါဝင်ပြီးသား မော်ဂျူးများ](#built-in-modules) · [ပုံစံများ](#formats) · [မော်ဂျူးများ ထည့်ခြင်း](#adding-modules) · [မော်ဂျူးများ တည်ဆောက်ခြင်း](#building-modules) · [ရယူထားသင့်သော အခမဲ့ မော်ဂျူးများ](#free-modules-worth-having) · [e-Sword ကို ကျေးဇူးတင်ခြင်း](#thanks-to-e-sword)
<!-- /github -->

## စာကြည့်တိုက် စခရင်

- မော်ဂျူးတိုင်းကို ၎င်း၏ အရွယ်အစားနှင့် အင်္ဂါရပ်များနှင့်အတူ စာရင်းပြသည်။ တစ်ခု၏ ဘေးရှိ ⓘ က ၎င်း၏ ဖော်ပြချက်၊ ၎င်း၏ စည်းကမ်းချက်များ (public domain၊ ပွင့်လင်းလိုင်စင်၊ စီးပွားဖြစ် မဟုတ်သည့် သို့မဟုတ် ကိုယ်ပိုင် အသုံးပြုမှု) နှင့် ၎င်းလာသည့် ဖိုင်တွဲကို ပြသည်။ အက်ပ် တည်ဆောက်သော မော်ဂျူးများတွင် ထိုလုပ်ငန်း၏ သမိုင်းအကျဉ်းလည်း ပါသည်။
- **ရွေးချယ်စရာအတွင်း** က သမ္မာကျမ်းစာ မီနူးတွင် မည်သည့် သမ္မာကျမ်းစာများ ပေါ်မည်ကို ရွေးသည်။ မီနူးက ၎င်းတို့ကို ဘာသာစကားအလိုက် အုပ်စုဖွဲ့သည်: အင်္ဂလိပ် ဦးစွာ၊ ထို့နောက် အခြား ဘာသာစကားများ၊ ထို့နောက် မူရင်း ဘာသာစကားများ။
- ပုံသေ သမ္မာကျမ်းစာနှင့် [ကျမ်းဖွင့်စာများ](app:library#commentaries) နှင့် [အဘိဓာန်များ](app:library#dictionaries) ၏ အစဉ်ကို သတ်မှတ်ပါ။
- **ပြန်လည်ရှာဖွေရန်** က အက်ပ် စတင်ပြီးနောက် ထည့်ထားသော မော်ဂျူးများကို ရှာယူသည်။
- **<!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) သို့မဟုတ် <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github --> တွင် ပြသရန်** က သင့်မော်ဂျူးဖိုင်တွဲကို ဖွင့်သည်။
<!-- mac -->
- **e-Sword X ကို ဖတ်ရှုပါ** က e-Sword X ၏ စာကြည့်တိုက်ကို ဖွင့်သည် သို့မဟုတ် ပိတ်သည်။
- [e-Sword X တွင်လည်း](app:library#copies) သည် အက်ပ်နှင့် e-Sword X နှစ်ခုလုံးတွင် ရှိသော မော်ဂျူးများနှင့် တစ်ခုစီအတွက် မည်သည့် မိတ္တူကို ဖတ်သည်ကို စာရင်းပြသည်။ အက်ပ်၏ ကိုယ်ပိုင် မိတ္တူသည် ပုံသေ ဖြစ်သည်။ ရွေးချယ်စရာ တစ်ခုစီဘေးရှိ ⓘ က ၎င်းကို ရှင်းပြသည်။
<!-- /mac -->

## ပါဝင်ပြီးသား မော်ဂျူးများ

အက်ပ်တွင် ဤမော်ဂျူးများ ပါလာသောကြောင့် အခြားဘာမျှ မထည့်သွင်းဘဲ အသုံးပြုနိုင်သည်။ ဇယားတွင် အခြားသို့ ဖော်ပြထားခြင်း မရှိလျှင် အားလုံး public domain ဖြစ်သည်။ မော်ဂျူးတစ်ခုစီ၏ ⓘ က ၎င်း၏ ကျေးဇူးတင်လွှာကို ပြသည်။

| မော်ဂျူး | ရင်းမြစ် |
|---|---|
| King James Version (KJV)၊ ခရစ်တော်၏ စကားများကို အနီရောင်ဖြင့် | eBible.org နှင့် CrossWire |
| Strong's နံပါတ်များပါ King James Version (KJV+) | eBible.org နှင့် CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | KJV+ မှ ရေတွက်ထားသည် |
| Treasury of Scripture Knowledge (TSK)၊ အပြန်အလှန် ကျမ်းညွှန်းများ | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire၊ Christian Classics Ethereal Library မှ |
| Easton's Bible Dictionary | CrossWire၊ Christian Classics Ethereal Library မှ |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB)၊ ခရစ်တော်၏ စကားများကို အနီရောင်ဖြင့် | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Brenton's English Septuagint (1844)၊ Apocrypha အပါအဝင် | eBible.org |
| Brenton's Greek Septuagint (1844)၊ Apocrypha အပါအဝင် | eBible.org |
| Tyndale's Bible (1526–1534) | CrossWire၊ Wikisource မှ |
| Geneva Bible (1599) | CrossWire |
| Douay-Rheims Bible (Challoner ၏ ပြင်ဆင်မူ) | CrossWire |
| Latin Vulgate (Clementine, 1592) | Clementine Vulgate Project |
| Syriac Peshitta New Testament (1905) | CrossWire |
| Peshitta New Testament ၏ Murdock နှင့် Etheridge တို့၏ အင်္ဂလိပ် ဘာသာပြန်များ | CrossWire |
| Ginsburg's Hebrew Bible (1894) နှင့် စကားလုံးအလိုက် Ginsburg+ | Ginsburg Hebrew Bible project (Apache-2.0 နှင့် GPL-3.0)၊ Ginsburg+ ၏ အင်္ဂလိပ်ကို WLC+ မှ |
| Miqra according to the Masorah (MAM): Aleppo Codex ၏ ဟေဗြဲ ဓမ္မဟောင်း နှင့် စကားလုံးအလိုက် MAM+ | Hebrew Wikisource (CC BY-SA)၊ MAM+ ၏ အင်္ဂလိပ်ကို WLC+ မှ |
| Targum (အာရမိတ်): Torah အပေါ် Onkelos၊ ပရောဖက်ကျမ်းများအပေါ် Jonathan၊ Writings ၏ Targum များ | Sefaria: Torat Emet ၏ Onkelos၊ Mikraot Gedolot၊ Wikisource ၏ Chronicles |
| Targum Pseudo-Jonathan (အာရမိတ်) | Sefaria၊ Torat Emet မှ |
| Targum Pseudo-Jonathan (အင်္ဂလိပ်): Etheridge ၏ ဘာသာပြန် (1862) | Sefaria၊ ၎င်း၏ Community Translation (CC0) မှ ကျမ်းပိုဒ်တစ်ပိုဒ် |
| Targum+ နှင့် Ps-Jon+: အာရမိတ် Targum နှင့် Targum Pseudo-Jonathan ကို စကားလုံးအလိုက်၊ Strong's နံပါတ်များနှင့် အင်္ဂလိပ်ပါ။ **စီးပွားဖြစ် မဟုတ်သည့် အသုံးပြုမှုအတွက်သာ** (CC BY-NC) | စကားလုံးက ဟေဗြဲနှင့် တွဲလျှင် အင်္ဂလိပ်နှင့် နံပါတ်များကို WLC+ (STEPBible, CC BY) မှ၊ မဟုတ်လျှင် Jastrow ၏ အဘိဓာန် (Sefaria ၏ ဒစ်ဂျစ်တယ်မူ, CC BY-NC) မှ |
| LXX-Brenton+: ဂရိ Septuagint ကို စကားလုံးအလိုက်၊ Apocrypha၊ Strong's နံပါတ်များနှင့် အင်္ဂလိပ်ပါ | GLAUx (CC BY-SA)၊ STEPBible (CC BY) |
| Vulg-C+: Clementine Vulgate ကို စကားလုံးအလိုက်၊ Strong's နံပါတ်များနှင့် အင်္ဂလိပ်ပါ။ **စီးပွားဖြစ် မဟုတ်သည့် အသုံးပြုမှုအတွက်သာ** (CC BY-NC-SA) | PROIEL treebank (CC BY-NC-SA) ပေါ်တွင် လေ့ကျင့်ထားသော Stanza ၏ tagger၊ Whitaker's WORDS၊ နံပါတ်များကို WLC+၊ Byz+ နှင့် LXX-Brenton+ မှ |
| Peshitta+: ဆီးရီးယား Peshitta ကို စကားလုံးအလိုက်၊ ၎င်း၏ အင်္ဂလိပ်နှင့် Strong's နံပါတ်များကို ဂရိမှ | Byz+ နှင့် STEPBible (CC BY)၊ Murdock နှင့် Etheridge တို့၏ ဘာသာပြန်များ |
| Greek NT: Byzantine Majority Text (Byz, 2018) | Robinson နှင့် Pierpont |
| Byz+: Byzantine ဂရိ ဓမ္မသစ်ကို စကားလုံးအလိုက် | Robinson နှင့် Pierpont၊ အင်္ဂလိပ်ကို STEPBible (CC BY) မှ |
| Westminster Leningrad Codex (WLC)၊ ဟေဗြဲ ဓမ္မဟောင်း နှင့် စကားလုံးအလိုက် WLC+ | Open Scriptures၊ WLC+ ၏ အင်္ဂလိပ်ကို STEPBible (CC BY) မှ |
| Strong's နံပါတ်များပါ Webster's Bible (Webster+) | eBible.org၊ နံပါတ်များကို KJV+ မှ ကူးယူထားသည် |
| Berean Standard Bible (BSB)၊ ခရစ်တော်၏ စကားများကို အနီရောင်ဖြင့် | berean.bible |
| Strong's နံပါတ်များပါ Berean Standard Bible (BSB+) | berean.bible၊ ၎င်း၏ ဘာသာပြန် ဇယားများမှ |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire၊ Christian Classics Ethereal Library မှ |
| Adam Clarke's Commentary on the Bible | CrossWire၊ Wikisource မှ |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire၊ Wikisource မှ |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire၊ Wikisource မှ |
| Spurgeon's Treasury of David (ဆာလံကျမ်း) | CrossWire၊ Spurgeon Archive မှ |
| OpenBible.info Cross-References၊ စာဖတ်သူများက အသုံးဝင်သည်ဟု မဲပေးထားသော လင့်ခ်များ | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire၊ Christian Classics Ethereal Library မှ |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire၊ Christian Classics Ethereal Library မှ |
| Bible Places: နေရာ တစ်ခုစီ ရှိရာနှင့် ၎င်းကို ဖော်ပြသော ကျမ်းပိုဒ်များ | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire၊ Akai Tsurugi ၏ ထုတ်ဝေမှု (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB)၊ အကျဉ်းမချုံ့သောမူ | Eliran Wong ၏ ထုတ်ဝေမှု |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire၊ Christian Classics Ethereal Library မှ |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: မြေပုံ ဆယ့်ငါးခု၊ ဘိုးဘေးများ၊ ထွက်မြောက်ခြင်းနှင့် အနွယ်များမှ ဒါဝိဒ်၏ နိုင်ငံတော်၊ ခွဲထွက်သော နိုင်ငံများနှင့် အာရှုရိ၊ ဗာဗုလုန်နှင့် ပေရသိ အင်ပါယာများ၊ ယေရှု၏ ပြည်နှင့် အမှုတော်၊ ပေါလု၏ ခရီးစဉ်များ၊ အသင်းတော် ခုနစ်ပါးနှင့် ရောမ အင်ပါယာအထိ၊ ဓမ္မဟောင်းခေတ်နှင့် ယေရှု၏ ခေတ်ရှိ ယေရုရှလင်မြို့ ပုံစံများနှင့်အတူ | အက်ပ်အတွက် ရေးဆွဲထားသည်၊ OpenBible.info (CC BY)၊ NASA နှင့် USGS မြေမျက်နှာသွင်ပြင်နှင့် Natural Earth မှ |
| The Works of Flavius Josephus (Whiston ၏ ဘာသာပြန်): ၎င်း၏ Life၊ Antiquities၊ Wars of the Jews၊ Against Apion | Christian Classics Ethereal Library |
| Edersheim's The Life and Times of Jesus the Messiah | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (Forbush ၏ ထုတ်ဝေမှု, 1926) | Project Gutenberg |
| Bunyan's The Pilgrim's Progress၊ အပိုင်း နှစ်ပိုင်းလုံး | Christian Classics Ethereal Library |
| Brother Lawrence's The Practice of the Presence of God | Christian Classics Ethereal Library |
| Clarence Larkin's Dispensational Truth (1920)၊ The Book of Revelation (1919)၊ The Book of Daniel (1929)၊ The Second Coming of Christ (1918)၊ The Spirit World (1921) နှင့် Rightly Dividing the Word (1921)၊ ၎င်းတို့၏ ဇယားများကို ပုံများအဖြစ် | Internet Archive ၏ ပုံနှိပ်စာအုပ် scan များ |
| E. M. Bounds on Prayer: Power Through Prayer၊ Purpose in Prayer၊ Prayer and Praying Men၊ The Reality၊ The Essentials၊ The Necessity နှင့် The Weapon of Prayer | Christian Classics Ethereal Library |
| Sheldon's In His Steps (1896) | Christian Classics Ethereal Library |
| Strong's Systematic Theology (1907)၊ အတွဲ သုံးတွဲလုံး | Project Gutenberg |

<!-- mac -->
e-Sword X တွင်လည်း ဤထဲမှ တစ်ခု ရှိလျှင် ၎င်း၏ မိတ္တူကို အစားထိုး ဖတ်နိုင်သည်: စာကြည့်တိုက် စခရင်ရှိ [e-Sword X တွင်လည်း](app:library#copies) အောက်တွင် ၎င်းဘေးရှိ **e-Sword X** ကို ရွေးပါ။ ထိုစာရင်းသည် **e-Sword X ကို ဖတ်ရှုပါ** ဖွင့်ထားစဉ်သာ ပေါ်သည်။
<!-- /mac -->

## ပုံစံများ

အက်ပ်သည် e-Sword X ၏ Mac ပုံစံများကို ဖတ်သည်:

| Extension | ပါဝင်သည်များ |
|---|---|
| `.bbli` | သမ္မာကျမ်းစာများ |
| `.cmti` | ကျမ်းဖွင့်စာများ |
| `.dcti` | အဘိဓာန်များ |
| `.lexi` | အဘိဓာန်ကြီးများ (lexicon) |
| `.refi` | ကိုးကားစာအုပ်များ၊ မြေပုံများနှင့် အချိန်ဇယားများ |
| `.devi` | ဆင်ခြင်စာများ |

စာကြည့်တိုက် စခရင်သည် မြေပုံများနှင့် အချိန်ဇယားများကို ၎င်းတို့၏ ကိုယ်ပိုင် ကတ်တွင် ပြပြီး Talmud ၏ ကျမ်းပိုင်းများကိုလည်း ထိုနည်းတူ ပြသည်။

Windows အတွက် e-Sword ၏ ပုံစံများ (`.bblx`၊ `.cmtx` စသည်)၊ EPUB သို့မဟုတ် SWORD မော်ဂျူးများကို မဖတ်ပါ။ မော်ဂျူးတစ်ခုကို ပုံစံ နှစ်မျိုးလုံးဖြင့် ရနိုင်လျှင် Windows တွင်ပင် Mac ပုံစံကို ယူပါ: Windows အတွက် e-Sword သည် ၎င်း၏ မော်ဂျူးများ၏ စာသားကို စာဝှက်ထားသောကြောင့် အက်ပ်က မဖတ်နိုင်ပါ။

## မော်ဂျူးများ ထည့်ခြင်း

<!-- mac -->
- **e-Sword မှ**: e-Sword X ၏ Download ဝင်းဒိုးတွင် ဒေါင်းလုဒ်လုပ်ပါ။ ၎င်းတို့သည် အက်ပ်ဖတ်သော ၎င်း၏ စာကြည့်တိုက်ထဲသို့ ရောက်သွားသည်။
<!-- /mac -->
- **အခြားနေရာမှ**: ဖိုင်ကို သင့်မော်ဂျူးဖိုင်တွဲထဲသို့ ကူးထည့်ပါ (ဖိုင်တွဲခွဲထဲသို့ မဟုတ်)။ စာကြည့်တိုက် စခရင်ရှိ **<!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) သို့မဟုတ် <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github --> တွင် ပြသရန်** က ၎င်းကို ဖွင့်သည်။

ထို့နောက် **ပြန်လည်ရှာဖွေရန်** ကို နှိပ်ပါ။

ဖုန်း သို့မဟုတ် တက်ဘလက်တွင် ☰ › စာကြည့်တိုက် ကို ဖွင့်ပါ:

- **ဒေါင်းလုဒ်ဆွဲရန်** တွင် နောက်ထပ် မော်ဂျူးများကို ဖော်ပြသည်: တစ်ခု၏ ဘေးရှိ ဒေါင်းလုဒ် ခလုတ်ကို တို့ပါ။
- **Files မှ ထည့်ရန်** က စက်ပေါ်တွင် သင့်ရှိသော မော်ဂျူးဖိုင်ကို ထည့်သည်။
- သင် ဒေါင်းလုဒ်လုပ်ထားသော သို့မဟုတ် ထည့်ထားသော မော်ဂျူးဘေးရှိ အမှိုက်ပုံးက ၎င်းကို ဖယ်ရှားသည်။

## မော်ဂျူးများ တည်ဆောက်ခြင်း

အချို့ စာသားများသည် e-Sword ဒေါင်းလုဒ်များ မဟုတ်ပါ။ အက်ပ်၏ source code ရှိ script များ (အက်ပ်ထဲတွင် မဟုတ်) က ၎င်းတို့ကို အခမဲ့ ရင်းမြစ်များမှ တည်ဆောက်သည်။ ၎င်းတို့သည် Mac သို့မဟုတ် Windows ပေါ်တွင် Python 3 လိုအပ်သည်။ တည်ဆောက်ထားသော မော်ဂျူးကို သင့်မော်ဂျူးဖိုင်တွဲထဲ ထည့်လျှင် **ပြန်လည်ရှာဖွေရန်** ပြီးနောက် ပေါ်လာသည်။ ၎င်းတို့၏ ကျမ်းပိုဒ်များကို KJV ကဲ့သို့ နံပါတ်တပ်ထားသောကြောင့် နှိုင်းယှဉ်ပါ တွင် ၎င်းဘေး၌ တန်းညီစွာ ပြသည်။

| စာသား | ရင်းမြစ် |
|---|---|
| Targum (အင်္ဂလိပ်)၊ Babylonian Talmud။ အာရမိတ် Targum နှင့် Pseudo-Jonathan သည် အတွင်းပါဝင်ပြီးသား ဖြစ်သည်။ Sefaria ၏ ပေါင်းစပ်ထားသော စာသားကို အစားထိုး လိုချင်မှသာ တည်ဆောက်ပါ | Sefaria |
| Beza ၏ ဂရိ ဓမ္မသစ် (1598) နှင့် စကားလုံးအလိုက် Beza 1598+ | textus-receptus.com, STEPBible |
| Latin+၊ Jerome ၏ Vulgate ကို စကားလုံးအလိုက်၊ Strong's နံပါတ်များပါ (e-Sword ၏ Latin Vulgate လိုအပ်သည်) | Stanza, Whitaker's WORDS, STEPBible |
| Targum+ နှင့် Ps-Jon+၊ စကားလုံးအလိုက်။ နှစ်ခုလုံး အတွင်းပါဝင်ပြီးသား ဖြစ်သည်။ Sefaria ၏ ပေါင်းစပ်ထားသော စာသားမှ အစားထိုး လိုချင်မှသာ တည်ဆောက်ပါ | Sefaria, Jastrow |
| Peshitta SEDRA: Peshitta ကို စကားလုံးအလိုက်၊ SEDRA ၏ ဆီးရီးယား အဓိပ္ပာယ်ဖွင့်ချက်များနှင့် သဒ္ဒါပါ | ETCBC, SEDRA |
| Rheims New Testament (1582)၊ scan ဖတ်ထားသော စာအုပ်မှ ဖတ်ယူထားသည် | Internet Archive |
| Stephanus ၏ Textus Receptus (1550)၊ စကားလုံးအလိုက် TR 1550+ နှင့် Green ၏ Modern King James Version ၏ 1993 စာသားကို MKJV 1993 အဖြစ် (e-Sword ၏ MKJV သည် ၎င်း၏ 1998 ပြင်ဆင်မူ ဖြစ်သည်)။ တစ်ခုစီတွင် KJV နှင့် ၎င်း၏ ကိုယ်ပိုင် ကွာခြားချက်များ ပါသည် | CrossWire, STEPBible |

အားလုံးသည် public domain သို့မဟုတ် ပွင့်လင်းလိုင်စင် ဖြစ်သည်၊ စီးပွားဖြစ် မဟုတ်သည့် အသုံးပြုမှုအတွက်သာ ဖြစ်သော Sefaria ဘာသာပြန် အချို့၊ SEDRA ၏ အဓိပ္ပာယ်ဖွင့်ချက်များ၊ Jastrow ၏ အဘိဓာန်နှင့် Textus Receptus နှင့် မူပိုင်ခွင့် ရှိနေသေးသော Modern King James Version မှလွဲ၍။ ကိုယ်ပိုင် လေ့လာမှုအတွက်မူ ရသည်။

## ရယူထားသင့်သော အခမဲ့ မော်ဂျူးများ

ဤမော်ဂျူးများသည် public domain ဖြစ်သည်။ e-Sword ဟု မှတ်ထားသည်များကို e-Sword X ၏ Download ဝင်းဒိုးမှ ရယူနိုင်ပြီး ကျန်သည်များမှာ [Bible Support](https://www.biblesupport.com) (အခမဲ့ အကောင့်ဝင်ရန်) တွင် ရှိသည်။

**သမ္မာကျမ်းစာများ**

- Greek NT INT+ (e-Sword): KJV နှင့် ခေတ်သစ် ဘာသာပြန်များ၏ နောက်ကွယ်ရှိ ဂရိအတွက် အကောင်းဆုံး ကိရိယာ တစ်ခု။
- Greek NT TR+ နှင့် WH+ (e-Sword): Strong's နံပါတ်များနှင့် သဒ္ဒါပါ နောက်ထပ် ဂရိ စာသား နှစ်ခု။
- Greek OT+ နှင့် Hebrew OT+ (e-Sword): Strong's နံပါတ်များပါ ဂရိနှင့် ဟေဗြဲ ဓမ္မဟောင်း။

**ကျမ်းဖွင့်စာများ**

- Vincent's Word Studies (e-Sword): ကျမ်းပိုဒ်အလိုက် ဂရိ စကားလုံးများအပေါ် မှတ်ချက်များ။ Robertson's Word Pictures (e-Sword) သည် ဆင်တူသော်လည်း အားလုံး public domain မဟုတ်ပါ: ၎င်း၏ နောက်ဆုံး အတွဲ နှစ်တွဲသည် အမေရိကန်တွင် 2028 နှင့် 2029 အထိ မူပိုင်ခွင့် ရှိနေသေးသည်။
- Cambridge Bible၊ Bullinger ၏ Companion Bible နှင့် MacLaren ၏ Expositions (e-Sword)၊ Lange နှင့် Meyer (Bible Support)။

**စာအုပ်များနှင့် ဆင်ခြင်စာများ**

- Ante-Nicene Fathers၊ Calvin ၏ Institutes နှင့် Schaff ၏ History of the Christian Church (e-Sword)။
- Spurgeon ၏ Faith's Checkbook နှင့် ၎င်း၏ တရားဒေသနာများ (Bible Support)။

- မော်ဂျူး တစ်ခုစီကို ကိုယ်တိုင် ဒေါင်းလုဒ်လုပ်ပါ: e-Sword ၏ မော်ဂျူးများကို အခြားသူထံ ဆက်ပေးခွင့် မရှိသောကြောင့် အခြားသူ၏ မော်ဂျူးကို မကူးယူပါနှင့်။
- ခေတ်သစ် ဘာသာပြန်များနှင့် ကျမ်းဖွင့်စာများ ကဲ့သို့ မူပိုင်ခွင့်ရှိသော စာပေများအတွက် [eStudySource](https://estudysource.com/) သည် လိုင်စင်ရ အရည်အသွေးမြင့် မော်ဂျူးများကို ရောင်းချသည်။
- EPUB သို့မဟုတ် ရိုးရိုး စာသားအဖြစ်သာ ရှိသော စာအုပ်ကို `.refi` သို့ ဦးစွာ ပြောင်းရမည်။

## e-Sword ကို ကျေးဇူးတင်ခြင်း

Rick Meyers သည် 2000 ခုနှစ်မှစ၍ e-Sword ကို အခမဲ့ ပေးခဲ့ပြီး ၎င်းက ဘုရားသခင်၏ နှုတ်ကပါဌ်တော်ကို တစ်သက်တာစာ ကျမ်းဖွင့်စာများ၊ အဘိဓာန်များနှင့် အဘိဓာန်ကြီးများနှင့်အတူ သန်းပေါင်းများစွာသော လူတို့၏ လက်ထဲသို့ ရောက်စေခဲ့သည်။ ဤအက်ပ်သည် e-Sword X ၏ ပုံစံများကို ဖတ်ပြီး သင့်တွင် e-Sword X ရှိလျှင် ၎င်း၏ စာကြည့်တိုက်ကိုပါ ဖတ်သည်။ ထိုအရာကို ၎င်း၏ လုပ်ဆောင်မှုကြောင့် ရရှိခြင်း ဖြစ်သည်။ ကျေးဇူးတင်ပါသည်၊ Rick။

- e-Sword သည် အခမဲ့ ဖြစ်သော်လည်း ကျွန်ုပ်တို့ မျှဝေခွင့်ရှိသည့် အရာ မဟုတ်ပါ။ ၎င်း၏ လိုင်စင်က ၎င်း၏ မော်ဂျူးများကို ဆက်ပေးခွင့် မပြုသောကြောင့် အက်ပ်က ၎င်းတို့ကို ဘယ်တော့မှ မကူးယူဘဲ e-Sword မှ မည်သည့်အရာကိုမျှ ၎င်းထဲတွင် ထည့်သွင်းမထားပါ။
- ၎င်း၏ လုပ်ဆောင်မှုကို ပံ့ပိုးရန် [e-sword.net](https://www.e-sword.net/support.html) ကို ကြည့်ပါ။
