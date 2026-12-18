<!-- source: library.md 2644b0a6e226 -->

# បណ្ណាល័យ

<!-- mac -->
នៅលើ Mac កម្មវិធីអានព្រះគម្ពីរ និងសៀវភៅពីកន្លែងបី ហើយមិនដែលផ្លាស់ប្តូរពួកវាទេ៖

| ថត | អ្វី |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | ថតម៉ូឌុលរបស់អ្នក៖ អ្វីដែលអ្នកចម្លងចូល និងម៉ូឌុលដែលអ្នកបង្កើត |
| នៅក្នុងកម្មវិធី | ម៉ូឌុលដែលភ្ជាប់មកជាមួយ (ខាងក្រោម) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | បណ្ណាល័យរបស់ e-Sword X ប្រសិនបើអ្នកមាន e-Sword X |

- នៅកន្លែងដែលមានម៉ូឌុលមួយលើសពីមួយកន្លែង កន្លែងដំបូងក្នុងបញ្ជីនេះត្រូវបានប្រើ លុះត្រាតែអ្នកជ្រើសរើសច្បាប់ចម្លងរបស់ e-Sword X នៅក្រោម **នៅក្នុង e-Sword X ផងដែរ**។
- មិនចាំបាច់មាន e-Sword X ទេ។ បើគ្មានវា ថតនោះត្រូវបានរំលង។
- ដើម្បីទុកបណ្ណាល័យរបស់ e-Sword X ចោល សូមបិទ **អាន e-Sword X** នៅលើអេក្រង់បណ្ណាល័យ។
<!-- /mac -->

<!-- windows -->
នៅលើ Windows កម្មវិធីអានព្រះគម្ពីរ និងសៀវភៅពីកន្លែងពីរ ហើយមិនដែលផ្លាស់ប្តូរពួកវាទេ៖

| ថត | អ្វី |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | ថតម៉ូឌុលរបស់អ្នក៖ អ្វីដែលអ្នកចម្លងចូល និងម៉ូឌុលដែលអ្នកបង្កើត |
| នៅក្នុងកម្មវិធី | ម៉ូឌុលដែលភ្ជាប់មកជាមួយ (ខាងក្រោម) |

នៅកន្លែងដែលទាំងពីរមានម៉ូឌុលមួយ ច្បាប់ចម្លងនៅក្នុងថតម៉ូឌុលរបស់អ្នកត្រូវបានប្រើ។
<!-- /windows -->

<!-- github -->
**មាតិកា៖** [អេក្រង់បណ្ណាល័យ](#the-library-screen) · [ម៉ូឌុលដែលភ្ជាប់មកជាមួយ](#built-in-modules) · [ទម្រង់](#formats) · [ការបន្ថែមម៉ូឌុល](#adding-modules) · [ការបង្កើតម៉ូឌុល](#building-modules) · [ម៉ូឌុលឥតគិតថ្លៃដែលគួរមាន](#free-modules-worth-having) · [អរគុណ e-Sword](#thanks-to-e-sword)
<!-- /github -->

## អេក្រង់បណ្ណាល័យ

- វារាយបញ្ជីគ្រប់ម៉ូឌុល ជាមួយទំហំ និងលក្ខណៈពិសេសរបស់វា។ ⓘ នៅក្បែរម៉ូឌុលមួយ បង្ហាញការពិពណ៌នារបស់វា លក្ខខណ្ឌរបស់វា (សម្បត្តិសាធារណៈ អាជ្ញាបណ្ណបើកចំហ មិនមែនពាណិជ្ជកម្ម ឬការប្រើប្រាស់ផ្ទាល់ខ្លួន) និងថតដែលវាមកពី។ ម៉ូឌុលដែលកម្មវិធីបង្កើត ក៏មានប្រវត្តិខ្លីនៃការងារនោះដែរ។
- **នៅក្នុងជម្រើស** ជ្រើសរើសព្រះគម្ពីរណាខ្លះដែលលេចឡើងនៅក្នុងម៉ឺនុយព្រះគម្ពីរ។ ម៉ឺនុយដាក់ពួកវាជាក្រុមតាមភាសា៖ ភាសាអង់គ្លេសមុនគេ បន្ទាប់មកភាសាផ្សេងទៀត បន្ទាប់មកភាសាដើម។
- កំណត់ព្រះគម្ពីរលំនាំដើម និងលំដាប់នៃ [អត្ថាធិប្បាយ](app:library#commentaries) និង [វចនានុក្រម](app:library#dictionaries)។
- **ស្កេនឡើងវិញ** រកម៉ូឌុលដែលបានបន្ថែមតាំងពីកម្មវិធីបានចាប់ផ្តើម។
- **បង្ហាញនៅក្នុង <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) ឬ <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** បើកថតម៉ូឌុលរបស់អ្នក។
<!-- mac -->
- **អាន e-Sword X** បើក ឬបិទបណ្ណាល័យរបស់ e-Sword X។
- [នៅក្នុង e-Sword X ផងដែរ](app:library#copies) រាយបញ្ជីម៉ូឌុលដែលទាំងកម្មវិធី និង e-Sword X មាន និងច្បាប់ចម្លងមួយណាដែលត្រូវបានអានសម្រាប់នីមួយៗ។ ច្បាប់ចម្លងផ្ទាល់របស់កម្មវិធីគឺជាលំនាំដើម។ ⓘ នៅក្បែរជម្រើសនីមួយៗ ពន្យល់វា។
<!-- /mac -->

## ម៉ូឌុលដែលភ្ជាប់មកជាមួយ

កម្មវិធីមកជាមួយម៉ូឌុលទាំងនេះ ដូច្នេះវាដំណើរការបានដោយមិនចាំបាច់ដំឡើងអ្វីផ្សេងទៀតទេ។ ទាំងអស់គឺជាសម្បត្តិសាធារណៈ លុះត្រាតែតារាងនិយាយផ្សេង។ ⓘ របស់ម៉ូឌុលនីមួយៗ បង្ហាញការថ្លែងអំណរគុណរបស់វា។

| ម៉ូឌុល | ប្រភព |
|---|---|
| King James Version (KJV) ជាមួយព្រះបន្ទូលរបស់ព្រះគ្រីស្ទជាពណ៌ក្រហម | eBible.org និង CrossWire |
| King James Version ជាមួយលេខ Strong's (KJV+) | eBible.org និង CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | រាប់ចេញពី KJV+ |
| Treasury of Scripture Knowledge (TSK) ឯកសារយោងឆ្លង | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire ពី Christian Classics Ethereal Library |
| Easton's Bible Dictionary | CrossWire ពី Christian Classics Ethereal Library |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB) ជាមួយព្រះបន្ទូលរបស់ព្រះគ្រីស្ទជាពណ៌ក្រហម | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Brenton's English Septuagint (1844) ជាមួយអប៉ូគ្រីផា | eBible.org |
| Brenton's Greek Septuagint (1844) ជាមួយអប៉ូគ្រីផា | eBible.org |
| Tyndale's Bible (1526–1534) | CrossWire ពី Wikisource |
| Geneva Bible (1599) | CrossWire |
| Douay-Rheims Bible (ការកែសម្រួលរបស់ Challoner) | CrossWire |
| Latin Vulgate (Clementine, 1592) | Clementine Vulgate Project |
| Syriac Peshitta New Testament (1905) | CrossWire |
| ការបកប្រែភាសាអង់គ្លេសរបស់ Murdock និង Etheridge នៃ Peshitta New Testament | CrossWire |
| Ginsburg's Hebrew Bible (1894) និង Ginsburg+ ពាក្យម្តងមួយៗ | Ginsburg Hebrew Bible project (Apache-2.0 និង GPL-3.0); ភាសាអង់គ្លេសរបស់ Ginsburg+ ពី WLC+ |
| Miqra according to the Masorah (MAM)៖ គម្ពីរសញ្ញាចាស់ភាសាហេប្រឺនៃ Aleppo Codex និង MAM+ ពាក្យម្តងមួយៗ | Hebrew Wikisource (CC BY-SA); ភាសាអង់គ្លេសរបស់ MAM+ ពី WLC+ |
| Targum (ភាសាអារ៉ាម)៖ Onkelos លើ Torah, Jonathan លើព្យាការី Targum នៃកណ្ឌគម្ពីរ (Writings) | Sefaria៖ Onkelos របស់ Torat Emet, Mikraot Gedolot, របាក្សត្ររបស់ Wikisource |
| Targum Pseudo-Jonathan (ភាសាអារ៉ាម) | Sefaria ពី Torat Emet |
| Targum Pseudo-Jonathan (ភាសាអង់គ្លេស)៖ ការបកប្រែរបស់ Etheridge (1862) | Sefaria; ខមួយពី Community Translation របស់វា (CC0) |
| Targum+ និង Ps-Jon+៖ Targum ភាសាអារ៉ាម និង Targum Pseudo-Jonathan ពាក្យម្តងមួយៗ ជាមួយលេខ Strong's និងភាសាអង់គ្លេស។ **សម្រាប់ការប្រើប្រាស់មិនមែនពាណិជ្ជកម្មតែប៉ុណ្ណោះ** (CC BY-NC) | ភាសាអង់គ្លេស និងលេខពី WLC+ (STEPBible, CC BY) នៅកន្លែងដែលពាក្យមួយផ្គូផ្គងនឹងភាសាហេប្រឺ បើមិនដូច្នោះទេ ពីវចនានុក្រមរបស់ Jastrow (ការធ្វើឌីជីថលរបស់ Sefaria, CC BY-NC) |
| LXX-Brenton+៖ Septuagint ភាសាក្រិក ពាក្យម្តងមួយៗ ជាមួយអប៉ូគ្រីផា លេខ Strong's និងភាសាអង់គ្លេស | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+៖ Clementine Vulgate ពាក្យម្តងមួយៗ ជាមួយលេខ Strong's និងភាសាអង់គ្លេស។ **សម្រាប់ការប្រើប្រាស់មិនមែនពាណិជ្ជកម្មតែប៉ុណ្ណោះ** (CC BY-NC-SA) | កម្មវិធីដាក់ស្លាករបស់ Stanza ដែលបានហ្វឹកហាត់លើ PROIEL treebank (CC BY-NC-SA); WORDS របស់ Whitaker; លេខពី WLC+, Byz+ និង LXX-Brenton+ |
| Peshitta+៖ Peshitta ភាសាស៊ីរី ពាក្យម្តងមួយៗ ភាសាអង់គ្លេស និងលេខ Strong's របស់វាពីភាសាក្រិក | Byz+ និង STEPBible (CC BY) ការបកប្រែរបស់ Murdock និង Etheridge |
| Greek NT៖ Byzantine Majority Text (Byz, 2018) | Robinson និង Pierpont |
| Byz+៖ គម្ពីរសញ្ញាថ្មីភាសាក្រិក Byzantine ពាក្យម្តងមួយៗ | Robinson និង Pierpont; ភាសាអង់គ្លេសពី STEPBible (CC BY) |
| Westminster Leningrad Codex (WLC) គម្ពីរសញ្ញាចាស់ភាសាហេប្រឺ និង WLC+ ពាក្យម្តងមួយៗ | Open Scriptures; ភាសាអង់គ្លេសរបស់ WLC+ ពី STEPBible (CC BY) |
| Webster's Bible ជាមួយលេខ Strong's (Webster+) | eBible.org; លេខត្រូវបានយកមកពី KJV+ |
| Berean Standard Bible (BSB) ជាមួយព្រះបន្ទូលរបស់ព្រះគ្រីស្ទជាពណ៌ក្រហម | berean.bible |
| Berean Standard Bible ជាមួយលេខ Strong's (BSB+) | berean.bible ពីតារាងបកប្រែរបស់វា |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire ពី Christian Classics Ethereal Library |
| Adam Clarke's Commentary on the Bible | CrossWire ពី Wikisource |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire ពី Wikisource |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire ពី Wikisource |
| Spurgeon's Treasury of David (ទំនុកតម្កើង) | CrossWire ពី Spurgeon Archive |
| OpenBible.info Cross-References តំណដែលអ្នកអានបានបោះឆ្នោតថាមានប្រយោជន៍ | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire ពី Christian Classics Ethereal Library |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire ពី Christian Classics Ethereal Library |
| Bible Places៖ ទីតាំងនៃទីកន្លែងនីមួយៗ និងខគម្ពីរដែលនិយាយពីវា | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire បោះពុម្ពរបស់ Akai Tsurugi (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB) ពេញលេញ | បោះពុម្ពរបស់ Eliran Wong |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire ពី Christian Classics Ethereal Library |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps៖ ផែនទីដប់ប្រាំ ចាប់ពីបុព្វបុរស ការចាកចេញពីស្រុកអេស៊ីព្ទ និងកុលសម្ព័ន្ធ ឆ្លងកាត់នគររបស់ស្តេចដាវីឌ នគរដែលបែកចែក និងចក្រភពអាស្ស៊ីរី បាប៊ីឡូន និងពើស៊ី រហូតដល់ទឹកដី និងព័ន្ធកិច្ចរបស់ព្រះយេស៊ូវ ដំណើររបស់ប៉ុល ក្រុមជំនុំទាំងប្រាំពីរ និងចក្រភពរ៉ូម ជាមួយប្លង់ក្រុងយេរូសាឡិមក្នុងគម្ពីរសញ្ញាចាស់ និងនៅសម័យព្រះយេស៊ូវ | គូរសម្រាប់កម្មវិធីនេះ ពី OpenBible.info (CC BY) ដីភូមិសាស្ត្ររបស់ NASA និង USGS និង Natural Earth |
| The Works of Flavius Josephus (ការបកប្រែរបស់ Whiston)៖ his Life, the Antiquities, the Wars of the Jews, Against Apion | Christian Classics Ethereal Library |
| The Life and Times of Jesus the Messiah របស់ Edersheim | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (បោះពុម្ពរបស់ Forbush, 1926) | Project Gutenberg |
| The Pilgrim's Progress របស់ Bunyan ទាំងពីរភាគ | Christian Classics Ethereal Library |
| The Practice of the Presence of God របស់ Brother Lawrence | Christian Classics Ethereal Library |
| Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) និង Rightly Dividing the Word (1921) របស់ Clarence Larkin ជាមួយតារាងរបស់វាជារូបភាព | ការស្កេនសៀវភៅបោះពុម្ពរបស់ Internet Archive |
| E. M. Bounds អំពីការអធិស្ឋាន៖ Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity និង The Weapon of Prayer | Christian Classics Ethereal Library |
| In His Steps (1896) របស់ Sheldon | Christian Classics Ethereal Library |
| Systematic Theology (1907) របស់ Strong ទាំងបីភាគ | Project Gutenberg |

<!-- mac -->
ប្រសិនបើ e-Sword X ក៏មានម៉ូឌុលមួយក្នុងចំណោមទាំងនេះដែរ អ្នកអាចអានច្បាប់ចម្លងរបស់វាជំនួសវិញ៖ ជ្រើសរើស **e-Sword X** នៅក្បែរវា នៅក្រោម [នៅក្នុង e-Sword X ផងដែរ](app:library#copies) នៅលើអេក្រង់បណ្ណាល័យ។ បញ្ជីនោះបង្ហាញតែនៅពេលដែល **អាន e-Sword X** បើកប៉ុណ្ណោះ។
<!-- /mac -->

## ទម្រង់

កម្មវិធីអានទម្រង់ Mac របស់ e-Sword X៖

| កន្ទុយឯកសារ | អ្វី |
|---|---|
| `.bbli` | ព្រះគម្ពីរ |
| `.cmti` | អត្ថាធិប្បាយ |
| `.dcti` | វចនានុក្រម |
| `.lexi` | សទ្ទានុក្រម |
| `.refi` | សៀវភៅយោង ផែនទី និងបន្ទាត់ពេលវេលា |
| `.devi` | អត្ថបទបំប៉នជំនឿ |

អេក្រង់បណ្ណាល័យផ្តល់ឱ្យផែនទី និងបន្ទាត់ពេលវេលា នូវកាតផ្ទាល់ខ្លួនរបស់វា ហើយកិច្ចការ (tractate) របស់ Talmud ក៏ដូច្នោះដែរ។

វាមិនអានទម្រង់របស់ e-Sword សម្រាប់ Windows (`.bblx`, `.cmtx` ជាដើម) EPUB ឬម៉ូឌុល SWORD ទេ។ នៅកន្លែងដែលម៉ូឌុលមួយមានទាំងពីរទម្រង់ សូមយកទម្រង់ Mac សូម្បីតែនៅលើ Windows ក៏ដោយ៖ e-Sword សម្រាប់ Windows អ៊ិនគ្រីបអត្ថបទនៃម៉ូឌុលរបស់វា ដូច្នេះកម្មវិធីមិនអាចអានវាបានទេ។

## ការបន្ថែមម៉ូឌុល

<!-- mac -->
- **ពី e-Sword**៖ ទាញយកពួកវានៅក្នុងបង្អួច Download របស់ e-Sword X។ ពួកវាចូលទៅក្នុងបណ្ណាល័យរបស់វា ដែលកម្មវិធីអាន។
<!-- /mac -->
- **ពីកន្លែងផ្សេង**៖ ចម្លងឯកសារទៅក្នុងថតម៉ូឌុលរបស់អ្នក (មិនមែនថតរង)។ **បង្ហាញនៅក្នុង <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) ឬ <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** នៅលើអេក្រង់បណ្ណាល័យ បើកវា។

បន្ទាប់មកចុច **ស្កេនឡើងវិញ**។

នៅលើទូរស័ព្ទ ឬថេប្លេត សូមបើក ☰ › បណ្ណាល័យ៖

- **សម្រាប់ទាញយក** រាយបញ្ជីម៉ូឌុលបន្ថែមទៀត៖ ប៉ះប៊ូតុងទាញយកនៅក្បែរម៉ូឌុលមួយ។
- **បន្ថែមពី Files** បន្ថែមឯកសារម៉ូឌុលដែលអ្នកមាននៅលើឧបករណ៍។
- ធុងសំរាមនៅក្បែរម៉ូឌុលដែលអ្នកបានទាញយក ឬបន្ថែម ដកវាចេញ។

## ការបង្កើតម៉ូឌុល

អត្ថបទខ្លះមិនមែនជាការទាញយករបស់ e-Sword ទេ។ ស្គ្រីបនៅក្នុងកូដប្រភពរបស់កម្មវិធី (មិនមែននៅក្នុងកម្មវិធីខ្លួនឯងទេ) បង្កើតពួកវាពីប្រភពឥតគិតថ្លៃ។ ពួកវាត្រូវការ Python 3 នៅលើ Mac ឬនៅលើ Windows។ ដាក់ម៉ូឌុលដែលបានបង្កើតនៅក្នុងថតម៉ូឌុលរបស់អ្នក ហើយវានឹងបង្ហាញបន្ទាប់ពី **ស្កេនឡើងវិញ**។ ខគម្ពីររបស់ពួកវាមានលេខដូច KJV ដូច្នេះពួកវាតម្រៀបនៅក្បែរវាបានក្នុង ប្រៀបធៀប។

| អត្ថបទ | ប្រភព |
|---|---|
| Targum (ភាសាអង់គ្លេស) Talmud បាប៊ីឡូន។ Targum ភាសាអារ៉ាម និង Pseudo-Jonathan ភ្ជាប់មកជាមួយហើយ; បង្កើតពួកវាតែក្នុងករណីដែលអ្នកចង់បានអត្ថបទរួមបញ្ចូលគ្នារបស់ Sefaria ជំនួសវិញ | Sefaria |
| គម្ពីរសញ្ញាថ្មីភាសាក្រិករបស់ Beza (1598) និង Beza 1598+ ពាក្យម្តងមួយៗ | textus-receptus.com, STEPBible |
| Latin+ គឺ Vulgate របស់ Jerome ពាក្យម្តងមួយៗ ជាមួយលេខ Strong's (ត្រូវការ Latin Vulgate របស់ e-Sword) | Stanza, WORDS របស់ Whitaker, STEPBible |
| Targum+ និង Ps-Jon+ ពាក្យម្តងមួយៗ។ ទាំងពីរភ្ជាប់មកជាមួយហើយ; បង្កើតពួកវាតែក្នុងករណីដែលអ្នកចង់បានពួកវាពីអត្ថបទរួមបញ្ចូលគ្នារបស់ Sefaria ជំនួសវិញ | Sefaria, Jastrow |
| Peshitta SEDRA៖ Peshitta ពាក្យម្តងមួយៗ ជាមួយការពន្យល់ពាក្យភាសាស៊ីរី និងវេយ្យាករណ៍របស់ SEDRA | ETCBC, SEDRA |
| The Rheims New Testament (1582) អានពីសៀវភៅដែលបានស្កេន | Internet Archive |
| Textus Receptus របស់ Stephanus (1550) TR 1550+ ពាក្យម្តងមួយៗ និង Modern King James Version របស់ Green ក្នុងអត្ថបទឆ្នាំ 1993 ជា MKJV 1993 (MKJV របស់ e-Sword គឺជាការកែសម្រួលឆ្នាំ 1998 របស់គាត់); នីមួយៗមានភាពខុសគ្នាផ្ទាល់ខ្លួនពី KJV | CrossWire, STEPBible |

ទាំងអស់គឺជាសម្បត្តិសាធារណៈ ឬមានអាជ្ញាបណ្ណបើកចំហ លើកលែងតែការបកប្រែខ្លះរបស់ Sefaria ការពន្យល់ពាក្យរបស់ SEDRA វចនានុក្រមរបស់ Jastrow និង Textus Receptus ដែលសម្រាប់ការប្រើប្រាស់មិនមែនពាណិជ្ជកម្មតែប៉ុណ្ណោះ និង Modern King James Version ដែលនៅមានរក្សាសិទ្ធិ។ ការសិក្សាផ្ទាល់ខ្លួនមិនអីទេ។

## ម៉ូឌុលឥតគិតថ្លៃដែលគួរមាន

ទាំងនេះគឺជាសម្បត្តិសាធារណៈ។ ម៉ូឌុលដែលសម្គាល់ថា e-Sword មកពីបង្អួច Download របស់ e-Sword X; ម៉ូឌុលដែលនៅសល់មាននៅលើ [Bible Support](https://www.biblesupport.com) (ចូលដោយឥតគិតថ្លៃ)។

**ព្រះគម្ពីរ**

- Greek NT INT+ (e-Sword)៖ ឧបករណ៍តែមួយដ៏ល្អបំផុត សម្រាប់ភាសាក្រិកនៅពីក្រោយ KJV និងការបកប្រែសម័យទំនើប។
- Greek NT TR+ និង WH+ (e-Sword)៖ អត្ថបទក្រិកពីរទៀត ជាមួយលេខ Strong's និងវេយ្យាករណ៍។
- Greek OT+ និង Hebrew OT+ (e-Sword)៖ គម្ពីរសញ្ញាចាស់ជាភាសាក្រិក និងហេប្រឺ ជាមួយលេខ Strong's។

**អត្ថាធិប្បាយ**

- Vincent's Word Studies (e-Sword)៖ កំណត់សម្គាល់លើពាក្យក្រិក មួយខម្តងៗ។ Robertson's Word Pictures (e-Sword) ស្រដៀងគ្នា ប៉ុន្តែមិនមែនទាំងអស់ជាសម្បត្តិសាធារណៈទេ៖ ពីរភាគចុងក្រោយរបស់វានៅមានរក្សាសិទ្ធិនៅសហរដ្ឋអាមេរិក រហូតដល់ឆ្នាំ 2028 និង 2029។
- The Cambridge Bible, Companion Bible របស់ Bullinger និង Expositions របស់ MacLaren (e-Sword); Lange និង Meyer (Bible Support)។

**សៀវភៅ និងអត្ថបទបំប៉នជំនឿ**

- The Ante-Nicene Fathers, Institutes របស់ Calvin និង History of the Christian Church របស់ Schaff (e-Sword)។
- Faith's Checkbook របស់ Spurgeon និងសេចក្តីអធិប្បាយរបស់លោក (Bible Support)។

- ទាញយកម៉ូឌុលនីមួយៗដោយខ្លួនឯង៖ ម៉ូឌុលរបស់ e-Sword មិនអាចចែកបន្តបានទេ ដូច្នេះកុំចម្លងរបស់អ្នកដទៃ។
- សម្រាប់ស្នាដៃដែលមានរក្សាសិទ្ធិ ដូចជាការបកប្រែ និងអត្ថាធិប្បាយសម័យទំនើប [eStudySource](https://estudysource.com/) លក់ម៉ូឌុលដែលមានអាជ្ញាបណ្ណ និងគុណភាពខ្ពស់។
- សៀវភៅដែលមានតែជា EPUB ឬអត្ថបទធម្មតា ត្រូវតែបម្លែងទៅជា `.refi` ជាមុនសិន។

## អរគុណ e-Sword

Rick Meyers បានផ្តល់ e-Sword ដោយឥតគិតថ្លៃតាំងពីឆ្នាំ 2000 ហើយវាបានដាក់ព្រះបន្ទូលរបស់ព្រះ ជាមួយអត្ថាធិប្បាយ វចនានុក្រម និងសទ្ទានុក្រមដែលប្រមូលបានពេញមួយជីវិត ទៅក្នុងដៃរបស់មនុស្សរាប់លាននាក់។ កម្មវិធីនេះអានទម្រង់របស់ e-Sword X ហើយប្រសិនបើអ្នកមាន e-Sword X ក៏អានបណ្ណាល័យរបស់វាដែរ។ វាជំពាក់គុណការងាររបស់លោក។ សូមអរគុណ Rick។

- e-Sword គឺឥតគិតថ្លៃ ប៉ុន្តែវាមិនមែនជារបស់យើងដើម្បីចែករំលែកទេ។ អាជ្ញាបណ្ណរបស់វាមិនអនុញ្ញាតឱ្យចែកបន្តម៉ូឌុលរបស់វាទេ ដូច្នេះកម្មវិធីមិនដែលចម្លងពួកវាទេ ហើយគ្មានអ្វីពី e-Sword ត្រូវបានបញ្ចូលក្នុងកម្មវិធីនេះទេ។
- ដើម្បីគាំទ្រការងាររបស់លោក សូមមើល [e-sword.net](https://www.e-sword.net/support.html)។
