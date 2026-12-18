<!-- source: library.md 2644b0a6e226 -->

# คลังหนังสือ

<!-- mac -->
บน Mac แอปอ่านพระคัมภีร์และหนังสือจากสามแห่ง และไม่แก้ไขเลย:

| โฟลเดอร์ | อะไร |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | โฟลเดอร์โมดูลของคุณ: สิ่งที่คุณคัดลอกเข้ามา และโมดูลที่คุณสร้าง |
| ภายในแอป | โมดูลในตัว (ด้านล่าง) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | คลังของ e-Sword X หากคุณมี e-Sword X |

- หากมีโมดูลเดียวกันมากกว่าหนึ่งแห่ง จะใช้แห่งแรกในรายการนี้ เว้นแต่คุณเลือกสำเนาของ e-Sword X ใต้ **มีใน e-Sword X ด้วย**
- ไม่จำเป็นต้องมี e-Sword X หากไม่มี แอปจะข้ามโฟลเดอร์นั้นไป
- หากไม่ต้องการใช้คลังของ e-Sword X ให้ปิด **อ่านจาก e-Sword X** ในหน้าจอคลังหนังสือ
<!-- /mac -->

<!-- windows -->
บน Windows แอปอ่านพระคัมภีร์และหนังสือจากสองแห่ง และไม่แก้ไขเลย:

| โฟลเดอร์ | อะไร |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | โฟลเดอร์โมดูลของคุณ: สิ่งที่คุณคัดลอกเข้ามา และโมดูลที่คุณสร้าง |
| ภายในแอป | โมดูลในตัว (ด้านล่าง) |

หากมีโมดูลเดียวกันทั้งสองแห่ง จะใช้สำเนาในโฟลเดอร์โมดูลของคุณ
<!-- /windows -->

<!-- github -->
**สารบัญ:** [หน้าจอคลังหนังสือ](#the-library-screen) · [โมดูลในตัว](#built-in-modules) · [รูปแบบไฟล์](#formats) · [การเพิ่มโมดูล](#adding-modules) · [การสร้างโมดูล](#building-modules) · [โมดูลฟรีที่น่ามี](#free-modules-worth-having) · [ขอบคุณ e-Sword](#thanks-to-e-sword)
<!-- /github -->

## หน้าจอคลังหนังสือ

- แสดงรายการโมดูลทุกตัว พร้อมขนาดและคุณสมบัติ ปุ่ม ⓘ ข้างโมดูลแสดงคำอธิบาย เงื่อนไข (สาธารณสมบัติ สัญญาอนุญาตแบบเปิด ไม่ใช่เชิงพาณิชย์ หรือใช้ส่วนตัว) และโฟลเดอร์ที่มา โมดูลที่แอปสร้างยังมีประวัติสั้นๆ ของงานนั้นด้วย
- **ในตัวเลือก** กำหนดว่าพระคัมภีร์ใดปรากฏในเมนูพระคัมภีร์ เมนูจัดกลุ่มตามภาษา: ภาษาอังกฤษก่อน แล้วภาษาอื่นๆ แล้วภาษาเดิม
- ตั้งพระคัมภีร์เริ่มต้น และลำดับของ[คำอธิบายประกอบ](app:library#commentaries)และ[พจนานุกรม](app:library#dictionaries)
- **สแกนใหม่** รับโมดูลที่เพิ่มเข้ามาหลังจากแอปเริ่มทำงาน
- **แสดงใน <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) หรือ <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** เปิดโฟลเดอร์โมดูลของคุณ
<!-- mac -->
- **อ่านจาก e-Sword X** เปิดหรือปิดคลังของ e-Sword X
- [มีใน e-Sword X ด้วย](app:library#copies) แสดงรายการโมดูลที่มีทั้งในแอปและใน e-Sword X และสำเนาใดที่ใช้อ่านสำหรับแต่ละโมดูล ค่าเริ่มต้นคือสำเนาของแอปเอง ปุ่ม ⓘ ข้างแต่ละตัวเลือกอธิบายตัวเลือกนั้น
<!-- /mac -->

## โมดูลในตัว

แอปมาพร้อมโมดูลเหล่านี้ จึงใช้งานได้โดยไม่ต้องติดตั้งอะไรเพิ่ม ทั้งหมดเป็นสาธารณสมบัติ เว้นแต่ตารางระบุไว้เป็นอย่างอื่น ปุ่ม ⓘ ของแต่ละโมดูลแสดงผู้มีส่วนร่วม

| โมดูล | ที่มา |
|---|---|
| King James Version (KJV) พร้อมพระดำรัสของพระคริสต์เป็นสีแดง | eBible.org และ CrossWire |
| King James Version พร้อมหมายเลข Strong's (KJV+) | eBible.org และ CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | นับจาก KJV+ |
| Treasury of Scripture Knowledge (TSK) อ้างอิงไขว้ | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire จาก Christian Classics Ethereal Library |
| Easton's Bible Dictionary | CrossWire จาก Christian Classics Ethereal Library |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB) พร้อมพระดำรัสของพระคริสต์เป็นสีแดง | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Brenton's English Septuagint (1844) พร้อมอะพอคริฟา | eBible.org |
| Brenton's Greek Septuagint (1844) พร้อมอะพอคริฟา | eBible.org |
| Tyndale's Bible (1526–1534) | CrossWire จาก Wikisource |
| Geneva Bible (1599) | CrossWire |
| Douay-Rheims Bible (ฉบับปรับปรุงของ Challoner) | CrossWire |
| Latin Vulgate (Clementine, 1592) | Clementine Vulgate Project |
| Syriac Peshitta New Testament (1905) | CrossWire |
| ฉบับแปลภาษาอังกฤษของ Murdock และ Etheridge จาก Peshitta New Testament | CrossWire |
| Ginsburg's Hebrew Bible (1894) และ Ginsburg+ แบบคำต่อคำ | Ginsburg Hebrew Bible project (Apache-2.0 และ GPL-3.0) ภาษาอังกฤษของ Ginsburg+ จาก WLC+ |
| Miqra according to the Masorah (MAM): พันธสัญญาเดิมภาษาฮีบรูของ Aleppo Codex และ MAM+ แบบคำต่อคำ | Hebrew Wikisource (CC BY-SA) ภาษาอังกฤษของ MAM+ จาก WLC+ |
| Targum (อาราเมอิก): Onkelos สำหรับโทราห์ Jonathan สำหรับผู้เผยพระวจนะ และ Targum ของหมวดงานเขียน | Sefaria: Onkelos ของ Torat Emet, Mikraot Gedolot, พงศาวดารจาก Wikisource |
| Targum Pseudo-Jonathan (อาราเมอิก) | Sefaria จาก Torat Emet |
| Targum Pseudo-Jonathan (อังกฤษ): ฉบับแปลของ Etheridge (1862) | Sefaria หนึ่งข้อจาก Community Translation (CC0) |
| Targum+ และ Ps-Jon+: Targum ภาษาอาราเมอิกและ Targum Pseudo-Jonathan แบบคำต่อคำ พร้อมหมายเลข Strong's และภาษาอังกฤษ **ใช้เพื่อการที่ไม่ใช่เชิงพาณิชย์เท่านั้น** (CC BY-NC) | ภาษาอังกฤษและหมายเลขจาก WLC+ (STEPBible, CC BY) ในที่ที่คำจับคู่กับฉบับฮีบรูได้ นอกนั้นจากพจนานุกรมของ Jastrow (ฉบับดิจิทัลของ Sefaria, CC BY-NC) |
| LXX-Brenton+: ฉบับเซปทัวจินต์ภาษากรีกแบบคำต่อคำ พร้อมอะพอคริฟา หมายเลข Strong's และภาษาอังกฤษ | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: Clementine Vulgate แบบคำต่อคำ พร้อมหมายเลข Strong's และภาษาอังกฤษ **ใช้เพื่อการที่ไม่ใช่เชิงพาณิชย์เท่านั้น** (CC BY-NC-SA) | ตัวแท็กของ Stanza ที่ฝึกด้วย PROIEL treebank (CC BY-NC-SA), Whitaker's WORDS หมายเลขจาก WLC+, Byz+ และ LXX-Brenton+ |
| Peshitta+: Peshitta ภาษาซีเรียคแบบคำต่อคำ ภาษาอังกฤษและหมายเลข Strong's มาจากฉบับกรีก | Byz+ และ STEPBible (CC BY) ฉบับแปลของ Murdock และ Etheridge |
| Greek NT: Byzantine Majority Text (Byz, 2018) | Robinson และ Pierpont |
| Byz+: พันธสัญญาใหม่ภาษากรีกแบบไบแซนไทน์ แบบคำต่อคำ | Robinson และ Pierpont ภาษาอังกฤษจาก STEPBible (CC BY) |
| Westminster Leningrad Codex (WLC) พันธสัญญาเดิมภาษาฮีบรู และ WLC+ แบบคำต่อคำ | Open Scriptures ภาษาอังกฤษของ WLC+ จาก STEPBible (CC BY) |
| Webster's Bible พร้อมหมายเลข Strong's (Webster+) | eBible.org หมายเลขยกมาจาก KJV+ |
| Berean Standard Bible (BSB) พร้อมพระดำรัสของพระคริสต์เป็นสีแดง | berean.bible |
| Berean Standard Bible พร้อมหมายเลข Strong's (BSB+) | berean.bible จากตารางการแปลของฉบับนี้ |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire จาก Christian Classics Ethereal Library |
| Adam Clarke's Commentary on the Bible | CrossWire จาก Wikisource |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire จาก Wikisource |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire จาก Wikisource |
| Spurgeon's Treasury of David (สดุดี) | CrossWire จาก Spurgeon Archive |
| OpenBible.info Cross-References ลิงก์ที่ผู้อ่านโหวตว่ามีประโยชน์ | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire จาก Christian Classics Ethereal Library |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire จาก Christian Classics Ethereal Library |
| Bible Places: ตำแหน่งของแต่ละสถานที่ และข้อที่กล่าวถึง | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire ฉบับของ Akai Tsurugi (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB) ฉบับสมบูรณ์ | ฉบับของ Eliran Wong |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire จาก Christian Classics Ethereal Library |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: แผนที่สิบห้าแผ่น ตั้งแต่บรรพบุรุษ การอพยพออกจากอียิปต์ และเผ่าต่างๆ ผ่านอาณาจักรของดาวิด อาณาจักรที่แตกแยก และจักรวรรดิอัสซีเรีย บาบิโลน และเปอร์เซีย จนถึงดินแดนและพันธกิจของพระเยซู การเดินทางของเปาโล คริสตจักรทั้งเจ็ด และจักรวรรดิโรมัน พร้อมผังกรุงเยรูซาเล็มในสมัยพันธสัญญาเดิมและในสมัยของพระเยซู | วาดขึ้นสำหรับแอปนี้ จาก OpenBible.info (CC BY) ข้อมูลภูมิประเทศของ NASA และ USGS และ Natural Earth |
| The Works of Flavius Josephus (ฉบับแปลของ Whiston): Life, Antiquities, Wars of the Jews, Against Apion | Christian Classics Ethereal Library |
| The Life and Times of Jesus the Messiah ของ Edersheim | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (ฉบับของ Forbush, 1926) | Project Gutenberg |
| The Pilgrim's Progress ของ Bunyan ทั้งสองภาค | Christian Classics Ethereal Library |
| The Practice of the Presence of God ของ Brother Lawrence | Christian Classics Ethereal Library |
| Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) และ Rightly Dividing the Word (1921) ของ Clarence Larkin พร้อมแผนภูมิเป็นภาพ | ภาพสแกนหนังสือฉบับพิมพ์ของ Internet Archive |
| E. M. Bounds เรื่องการอธิษฐาน: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity และ The Weapon of Prayer | Christian Classics Ethereal Library |
| In His Steps (1896) ของ Sheldon | Christian Classics Ethereal Library |
| Systematic Theology (1907) ของ Strong ครบทั้งสามเล่ม | Project Gutenberg |

<!-- mac -->
หาก e-Sword X มีโมดูลใดในนี้ด้วย คุณอ่านสำเนาของ e-Sword X แทนได้: เลือก **e-Sword X** ข้างโมดูลนั้นใต้ [มีใน e-Sword X ด้วย](app:library#copies) ในหน้าจอคลังหนังสือ รายการนี้แสดงเฉพาะเมื่อเปิด **อ่านจาก e-Sword X** อยู่
<!-- /mac -->

## รูปแบบไฟล์

แอปอ่านรูปแบบไฟล์ Mac ของ e-Sword X:

| นามสกุล | อะไร |
|---|---|
| `.bbli` | พระคัมภีร์ |
| `.cmti` | คำอธิบายประกอบ |
| `.dcti` | พจนานุกรม |
| `.lexi` | พจนานุกรมศัพท์ |
| `.refi` | หนังสืออ้างอิง แผนที่ และเส้นเวลา |
| `.devi` | บทเฝ้าเดี่ยว |

หน้าจอคลังหนังสือแยกการ์ดให้แผนที่และเส้นเวลา รวมถึงเทรคเทตของทัลมุดด้วย

แอปไม่อ่านรูปแบบไฟล์ของ e-Sword สำหรับ Windows (`.bblx`, `.cmtx` เป็นต้น) EPUB หรือโมดูล SWORD หากโมดูลมีทั้งสองรูปแบบ ให้ใช้รูปแบบ Mac แม้บน Windows: e-Sword สำหรับ Windows เข้ารหัสข้อความของโมดูล แอปจึงอ่านไม่ได้

## การเพิ่มโมดูล

<!-- mac -->
- **จาก e-Sword**: ดาวน์โหลดในหน้าต่าง Download ของ e-Sword X โมดูลจะเข้าไปอยู่ในคลังของ e-Sword X ซึ่งแอปอ่านได้
<!-- /mac -->
- **จากที่อื่น**: คัดลอกไฟล์ไปไว้ในโฟลเดอร์โมดูลของคุณ (ไม่ใช่โฟลเดอร์ย่อย) **แสดงใน <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) หรือ <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** ในหน้าจอคลังหนังสือจะเปิดโฟลเดอร์นั้น

จากนั้นกด **สแกนใหม่**

บนโทรศัพท์หรือแท็บเล็ต เปิด ☰ › คลังหนังสือ:

- **ที่ดาวน์โหลดได้** แสดงรายการโมดูลเพิ่มเติม: แตะปุ่มดาวน์โหลดข้างโมดูลที่ต้องการ
- **เพิ่มจากไฟล์** เพิ่มไฟล์โมดูลที่คุณมีในอุปกรณ์
- ปุ่มถังขยะข้างโมดูลที่คุณดาวน์โหลดหรือเพิ่มไว้ใช้ลบโมดูลนั้น

## การสร้างโมดูล

ข้อความบางชุดไม่มีให้ดาวน์โหลดใน e-Sword สคริปต์ในซอร์สโค้ดของแอป (ไม่ได้อยู่ในตัวแอป) สร้างโมดูลเหล่านี้จากแหล่งที่ใช้ได้ฟรี ต้องใช้ Python 3 บน Mac หรือ Windows วางโมดูลที่สร้างแล้วในโฟลเดอร์โมดูลของคุณ แล้วโมดูลจะแสดงหลังจาก **สแกนใหม่** ข้อในโมดูลเหล่านี้ใช้เลขข้อแบบเดียวกับ KJV จึงเรียงตรงกันใน เปรียบเทียบ

| ข้อความ | ที่มา |
|---|---|
| Targum (อังกฤษ) ทัลมุดบาบิโลน Targum ภาษาอาราเมอิกและ Pseudo-Jonathan มีในตัวอยู่แล้ว สร้างเฉพาะเมื่อต้องการข้อความแบบรวมของ Sefaria แทน | Sefaria |
| Greek New Testament ของ Beza (1598) และ Beza 1598+ แบบคำต่อคำ | textus-receptus.com, STEPBible |
| Latin+ ฉบับวัลเกตของเจอโรมแบบคำต่อคำ พร้อมหมายเลข Strong's (ต้องมี Latin Vulgate ของ e-Sword) | Stanza, Whitaker's WORDS, STEPBible |
| Targum+ และ Ps-Jon+ แบบคำต่อคำ ทั้งสองมีในตัวอยู่แล้ว สร้างเฉพาะเมื่อต้องการจากข้อความแบบรวมของ Sefaria แทน | Sefaria, Jastrow |
| Peshitta SEDRA: Peshitta แบบคำต่อคำ พร้อมคำอธิบายศัพท์ภาษาซีเรียคและไวยากรณ์ของ SEDRA | ETCBC, SEDRA |
| Rheims New Testament (1582) อ่านจากภาพสแกนหนังสือ | Internet Archive |
| Textus Receptus ของ Stephanus (1550), TR 1550+ แบบคำต่อคำ และ Modern King James Version ของ Green ในข้อความปี 1993 ในชื่อ MKJV 1993 (MKJV ของ e-Sword คือฉบับปรับปรุงปี 1998 ของเขา) แต่ละฉบับมีรายการความต่างจาก KJV ของตนเอง | CrossWire, STEPBible |

ทั้งหมดเป็นสาธารณสมบัติหรือใช้สัญญาอนุญาตแบบเปิด ยกเว้นฉบับแปลบางฉบับของ Sefaria คำอธิบายศัพท์ของ SEDRA พจนานุกรมของ Jastrow และ Textus Receptus ซึ่งใช้ได้เฉพาะที่ไม่ใช่เชิงพาณิชย์ และ Modern King James Version ซึ่งยังมีลิขสิทธิ์ การใช้เพื่อการศึกษาส่วนตัวทำได้

## โมดูลฟรีที่น่ามี

โมดูลเหล่านี้เป็นสาธารณสมบัติ ที่มีเครื่องหมาย e-Sword มาจากหน้าต่าง Download ของ e-Sword X ที่เหลืออยู่บน [Bible Support](https://www.biblesupport.com) (ลงชื่อเข้าใช้ฟรี)

**พระคัมภีร์**

- Greek NT INT+ (e-Sword): เครื่องมือเดี่ยวที่ดีที่สุดสำหรับภาษากรีกเบื้องหลัง KJV และฉบับแปลสมัยใหม่
- Greek NT TR+ และ WH+ (e-Sword): ข้อความภาษากรีกอีกสองฉบับ พร้อมหมายเลข Strong's และไวยากรณ์
- Greek OT+ และ Hebrew OT+ (e-Sword): พันธสัญญาเดิมภาษากรีกและฮีบรู พร้อมหมายเลข Strong's

**คำอธิบายประกอบ**

- Vincent's Word Studies (e-Sword): บันทึกเกี่ยวกับคำภาษากรีก ทีละข้อ Robertson's Word Pictures (e-Sword) คล้ายกัน แต่ไม่ได้เป็นสาธารณสมบัติทั้งหมด: สองเล่มสุดท้ายยังมีลิขสิทธิ์ในสหรัฐอเมริกาจนถึงปี 2028 และ 2029
- The Cambridge Bible, Companion Bible ของ Bullinger และ Expositions ของ MacLaren (e-Sword) Lange และ Meyer (Bible Support)

**หนังสือและบทเฝ้าเดี่ยว**

- The Ante-Nicene Fathers, Institutes ของ Calvin และ History of the Christian Church ของ Schaff (e-Sword)
- Faith's Checkbook ของ Spurgeon และคำเทศนาของเขา (Bible Support)

- ดาวน์โหลดแต่ละโมดูลด้วยตัวเอง: โมดูลของ e-Sword ห้ามส่งต่อ จึงอย่าคัดลอกของผู้อื่น
- สำหรับงานที่มีลิขสิทธิ์ เช่น ฉบับแปลและคำอธิบายประกอบสมัยใหม่ [eStudySource](https://estudysource.com/) จำหน่ายโมดูลคุณภาพสูงที่มีสัญญาอนุญาตถูกต้อง
- หนังสือที่มีเฉพาะในรูปแบบ EPUB หรือข้อความธรรมดา ต้องแปลงเป็น `.refi` ก่อน

## ขอบคุณ e-Sword

Rick Meyers ได้แจก e-Sword ให้ใช้ฟรีมาตั้งแต่ปี 2000 และ e-Sword ได้นำพระวจนะของพระเจ้า พร้อมคำอธิบายประกอบ พจนานุกรม และพจนานุกรมศัพท์ที่สั่งสมมาตลอดชีวิต ไปสู่มือของผู้คนนับล้าน แอปนี้อ่านรูปแบบไฟล์ของ e-Sword X และคลังของ e-Sword X หากคุณมี ซึ่งเป็นผลมาจากงานของเขา ขอบคุณครับ Rick

- e-Sword ใช้ได้ฟรี แต่ไม่ใช่ของเราที่จะแบ่งปัน สัญญาอนุญาตของ e-Sword ไม่อนุญาตให้ส่งต่อโมดูล แอปจึงไม่คัดลอกโมดูลเหล่านั้นเลย และไม่มีสิ่งใดจาก e-Sword ถูกรวมไว้ในแอป
- หากต้องการสนับสนุนงานของเขา ดูที่ [e-sword.net](https://www.e-sword.net/support.html)
