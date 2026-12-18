<!-- source: library.md 2644b0a6e226 -->

# 書庫

<!-- mac -->
在 Mac 上，應用程式從三個地方讀取聖經與書籍，而且從不更動它們：

| 資料夾 | 內容 |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | 您的模組資料夾：您複製進來的模組，以及您建置的模組 |
| 應用程式內部 | 內建模組（見下文） |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | e-Sword X 的書庫（若您有 e-Sword X） |

- 若同一個模組存在於多處，會使用此清單中排在最前面的那一份，除非您在 **也在 e-Sword X 中** 下選擇 e-Sword X 的那一份。
- 不一定需要 e-Sword X。沒有它時，會略過該資料夾。
- 若不想讀取 e-Sword X 的書庫，請在「書庫」畫面關閉 **讀取 e-Sword X**。
<!-- /mac -->

<!-- windows -->
在 Windows 上，應用程式從兩個地方讀取聖經與書籍，而且從不更動它們：

| 資料夾 | 內容 |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | 您的模組資料夾：您複製進來的模組，以及您建置的模組 |
| 應用程式內部 | 內建模組（見下文） |

若兩處都有同一個模組，會使用您模組資料夾中的那一份。
<!-- /windows -->

<!-- github -->
**目錄：** [「書庫」畫面](#the-library-screen) · [內建模組](#built-in-modules) · [格式](#formats) · [加入模組](#adding-modules) · [建置模組](#building-modules) · [值得擁有的免費模組](#free-modules-worth-having) · [感謝 e-Sword](#thanks-to-e-sword)
<!-- /github -->

## 「書庫」畫面

- 它會列出每個模組，以及其大小與功能。模組旁的 ⓘ 會顯示其說明、條款（公共領域、開放授權、非商業或個人使用），以及它來自哪個資料夾。應用程式建置的模組還附有一段簡短的製作歷史。
- **在選擇器中** 可選擇哪些聖經出現在聖經選單中。選單依語言分組：先是英文，再來是其他語言，最後是原文。
- 設定預設聖經，以及[註釋](app:library#commentaries)與[字典](app:library#dictionaries)的順序。
- **重新掃描** 會找出應用程式啟動後新加入的模組。
- **在 <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) 或 <!-- /github --><!-- windows -->檔案總管<!-- /windows --><!-- github --> (Windows)<!-- /github --> 中顯示** 會開啟您的模組資料夾。
<!-- mac -->
- **讀取 e-Sword X** 可開啟或關閉 e-Sword X 的書庫。
- [也在 e-Sword X 中](app:library#copies)會列出應用程式與 e-Sword X 都有的模組，以及每個模組讀取的是哪一份。預設為應用程式本身的那一份。每個選項旁的 ⓘ 會加以說明。
<!-- /mac -->

## 內建模組

應用程式內建以下模組，不必另外安裝任何東西就能使用。除非表中另有說明，否則全部屬於公共領域。每個模組的 ⓘ 會顯示其致謝資訊。

| 模組 | 來源 |
|---|---|
| King James Version（KJV），基督的話以紅色顯示 | eBible.org 與 CrossWire |
| 附 Strong's 編號的 King James Version（KJV+） | eBible.org 與 CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance（KJC） | 依 KJV+ 統計 |
| Treasury of Scripture Knowledge（TSK），平行經文 | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire，取自 Christian Classics Ethereal Library |
| Easton's Bible Dictionary | CrossWire，取自 Christian Classics Ethereal Library |
| American Standard Version（ASV，1901） | eBible.org |
| World English Bible（WEB），基督的話以紅色顯示 | eBible.org |
| Young's Literal Translation（YLT） | eBible.org |
| Darby Translation（1890） | eBible.org |
| Webster's Bible（1833） | eBible.org |
| Revised Version（RV，1885） | eBible.org |
| Weymouth New Testament（1912） | CrossWire |
| Brenton's English Septuagint（1844），含次經 | eBible.org |
| Brenton's Greek Septuagint（1844），含次經 | eBible.org |
| Tyndale's Bible（1526–1534） | CrossWire，取自 Wikisource |
| Geneva Bible（1599） | CrossWire |
| Douay-Rheims Bible（Challoner 修訂版） | CrossWire |
| Latin Vulgate（Clementine，1592） | Clementine Vulgate Project |
| Syriac Peshitta New Testament（1905） | CrossWire |
| Murdock 與 Etheridge 的 Peshitta 新約英譯本 | CrossWire |
| Ginsburg's Hebrew Bible（1894），以及逐字對照的 Ginsburg+ | Ginsburg Hebrew Bible project（Apache-2.0 與 GPL-3.0）；Ginsburg+ 的英文取自 WLC+ |
| Miqra according to the Masorah（MAM）：阿勒坡抄本的希伯來文舊約，以及逐字對照的 MAM+ | 希伯來文 Wikisource（CC BY-SA）；MAM+ 的英文取自 WLC+ |
| Targum（亞蘭文）：摩西五經的 Onkelos、先知書的 Jonathan、聖卷的 Targum | Sefaria：Torat Emet 的 Onkelos、Mikraot Gedolot、Wikisource 的歷代志 |
| Targum Pseudo-Jonathan（亞蘭文） | Sefaria，取自 Torat Emet |
| Targum Pseudo-Jonathan（英文）：Etheridge 的譯本（1862） | Sefaria；一節經文取自其 Community Translation（CC0） |
| Targum+ 與 Ps-Jon+：逐字對照的亞蘭文 Targum 與 Targum Pseudo-Jonathan，附 Strong's 編號與英文。**僅限非商業用途**（CC BY-NC） | 字詞能與希伯來文對應之處，英文與編號取自 WLC+（STEPBible，CC BY），其餘取自 Jastrow 的字典（Sefaria 的數位化版本，CC BY-NC） |
| LXX-Brenton+：逐字對照的希臘文七十士譯本，含次經、Strong's 編號與英文 | GLAUx（CC BY-SA）、STEPBible（CC BY） |
| Vulg-C+：逐字對照的 Clementine Vulgate，附 Strong's 編號與英文。**僅限非商業用途**（CC BY-NC-SA） | Stanza 的標註器，以 PROIEL treebank 訓練（CC BY-NC-SA）；Whitaker's WORDS；編號取自 WLC+、Byz+ 與 LXX-Brenton+ |
| Peshitta+：逐字對照的敘利亞文 Peshitta，其英文與 Strong's 編號取自希臘文 | Byz+ 與 STEPBible（CC BY）、Murdock 與 Etheridge 的譯本 |
| Greek NT: Byzantine Majority Text（Byz，2018） | Robinson 與 Pierpont |
| Byz+：逐字對照的拜占庭希臘文新約 | Robinson 與 Pierpont；英文取自 STEPBible（CC BY） |
| Westminster Leningrad Codex（WLC），希伯來文舊約，以及逐字對照的 WLC+ | Open Scriptures；WLC+ 的英文取自 STEPBible（CC BY） |
| 附 Strong's 編號的 Webster's Bible（Webster+） | eBible.org；編號沿用自 KJV+ |
| Berean Standard Bible（BSB），基督的話以紅色顯示 | berean.bible |
| 附 Strong's 編號的 Berean Standard Bible（BSB+） | berean.bible，取自其翻譯對照表 |
| Jamieson, Fausset & Brown Commentary（JFB） | CrossWire，取自 Christian Classics Ethereal Library |
| Adam Clarke's Commentary on the Bible | CrossWire，取自 Wikisource |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes（1917） | CrossWire，取自 Wikisource |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire，取自 Wikisource |
| Spurgeon's Treasury of David（詩篇） | CrossWire，取自 Spurgeon Archive |
| OpenBible.info Cross-References，讀者投票認為有幫助的連結 | OpenBible.info（CC BY） |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire，取自 Christian Classics Ethereal Library |
| International Standard Bible Encyclopedia（ISBE） | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire，取自 Christian Classics Ethereal Library |
| Bible Places：每個地點的位置，以及提到它的經文 | OpenBible.info（CC BY） |
| Webster's Dictionary（1828） | CrossWire，Akai Tsurugi 的版本（CC BY-SA） |
| Brown-Driver-Briggs Hebrew Lexicon（BDB），完整版 | Eliran Wong 的版本 |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire，取自 Christian Classics Ethereal Library |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps：十五幅地圖，從列祖、出埃及與各支派，經大衛的王國、分裂的王國，以及亞述、巴比倫與波斯帝國，到耶穌的地域與事工、保羅的旅程、七個教會與羅馬帝國，並附舊約時代與耶穌時代的耶路撒冷平面圖 | 為本應用程式繪製，取材自 OpenBible.info（CC BY）、NASA 與 USGS 地形資料，以及 Natural Earth |
| The Works of Flavius Josephus（Whiston 譯本）：他的自傳、Antiquities、Wars of the Jews、Against Apion | Christian Classics Ethereal Library |
| Edersheim 的 The Life and Times of Jesus the Messiah | Christian Classics Ethereal Library |
| Fox's Book of Martyrs（Forbush 版，1926） | Project Gutenberg |
| Bunyan 的 The Pilgrim's Progress，上下兩部 | Christian Classics Ethereal Library |
| Brother Lawrence 的 The Practice of the Presence of God | Christian Classics Ethereal Library |
| Clarence Larkin 的 Dispensational Truth（1920）、The Book of Revelation（1919）、The Book of Daniel（1929）、The Second Coming of Christ（1918）、The Spirit World（1921）與 Rightly Dividing the Word（1921），其圖表以圖片呈現 | Internet Archive 的印刷書掃描 |
| E. M. Bounds 論禱告：Power Through Prayer、Purpose in Prayer、Prayer and Praying Men、The Reality、The Essentials、The Necessity 與 The Weapon of Prayer | Christian Classics Ethereal Library |
| Sheldon 的 In His Steps（1896） | Christian Classics Ethereal Library |
| Strong 的 Systematic Theology（1907），全三冊 | Project Gutenberg |

<!-- mac -->
如果 e-Sword X 也有其中某個模組，您可以改為讀取它的那一份：在「書庫」畫面的[也在 e-Sword X 中](app:library#copies)下，選擇該模組旁的 **e-Sword X**。只有在 **讀取 e-Sword X** 開啟時，才會顯示這份清單。
<!-- /mac -->

## 格式

應用程式可讀取 e-Sword X 的 Mac 格式：

| 副檔名 | 內容 |
|---|---|
| `.bbli` | 聖經 |
| `.cmti` | 註釋 |
| `.dcti` | 字典 |
| `.lexi` | 詞典 |
| `.refi` | 參考書，以及地圖與年表 |
| `.devi` | 靈修 |

「書庫」畫面會為地圖與年表各給一張專屬卡片，塔木德的各篇章也是如此。

它無法讀取 Windows 版 e-Sword 的格式（`.bblx`、`.cmtx` 等）、EPUB 或 SWORD 模組。若某個模組兩種格式都有，請下載 Mac 版，在 Windows 上也一樣：Windows 版 e-Sword 會加密其模組的文字，因此應用程式無法讀取。

## 加入模組

<!-- mac -->
- **從 e-Sword**：在 e-Sword X 的 Download 視窗中下載。它們會放進 e-Sword X 的書庫，而應用程式會讀取該書庫。
<!-- /mac -->
- **從其他地方**：將檔案複製到您的模組資料夾（不是子資料夾）。「書庫」畫面上的 **在 <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) 或 <!-- /github --><!-- windows -->檔案總管<!-- /windows --><!-- github --> (Windows)<!-- /github --> 中顯示** 會開啟該資料夾。

接著按 **重新掃描**。

在手機或平板上，開啟 ☰ › Library：

- **To download** 會列出更多模組：點一下模組旁的下載按鈕。
- **Add from Files** 會加入您裝置上的模組檔案。
- 您下載或加入的模組旁有垃圾桶，可將其移除。

## 建置模組

有些文本無法從 e-Sword 下載。應用程式原始碼中的腳本（不在應用程式本身之中）可從免費來源建置這些模組。它們需要 Python 3，在 Mac 或 Windows 上皆可。將建置好的模組放進您的模組資料夾，按 **重新掃描** 後就會出現。它們的經文編號與 KJV 相同，因此在「比較」中可與 KJV 並排對齊。

| 文本 | 來源 |
|---|---|
| Targum（英文）、巴比倫塔木德。亞蘭文 Targum 與 Pseudo-Jonathan 已內建；只有在您想改用 Sefaria 的合併文本時才需要建置 | Sefaria |
| Beza 的希臘文新約（1598），以及逐字對照的 Beza 1598+ | textus-receptus.com、STEPBible |
| Latin+，逐字對照的耶柔米武加大譯本，附 Strong's 編號（需要 e-Sword 的 Latin Vulgate） | Stanza、Whitaker's WORDS、STEPBible |
| Targum+ 與 Ps-Jon+，逐字對照。兩者皆已內建；只有在您想改用 Sefaria 合併文本的版本時才需要建置 | Sefaria、Jastrow |
| Peshitta SEDRA：逐字對照的 Peshitta，附 SEDRA 的敘利亞文字詞注釋與文法 | ETCBC、SEDRA |
| Rheims New Testament（1582），從掃描的書中讀取 | Internet Archive |
| Stephanus 的 Textus Receptus（1550）、逐字對照的 TR 1550+，以及 Green 的 Modern King James Version 1993 年文本，名為 MKJV 1993（e-Sword 的 MKJV 是他 1998 年的修訂版）；每一本都有各自與 KJV 的差異清單 | CrossWire、STEPBible |

全部屬於公共領域或採開放授權，但部分 Sefaria 譯本、SEDRA 的字詞注釋、Jastrow 的字典與 Textus Receptus 僅限非商業用途，而 Modern King James Version 仍受著作權保護。個人研經使用沒有問題。

## 值得擁有的免費模組

這些都屬於公共領域。標有 e-Sword 的可從 e-Sword X 的 Download 視窗取得；其餘的在 [Bible Support](https://www.biblesupport.com)（需免費登入）。

**聖經**

- Greek NT INT+（e-Sword）：研究 KJV 與現代譯本背後希臘文的最佳單一工具。
- Greek NT TR+ 與 WH+（e-Sword）：另外兩種附 Strong's 編號與文法的希臘文文本。
- Greek OT+ 與 Hebrew OT+（e-Sword）：希臘文與希伯來文的舊約，附 Strong's 編號。

**註釋**

- Vincent's Word Studies（e-Sword）：逐節解說希臘文字詞的註釋。Robertson's Word Pictures（e-Sword）與之類似，但並非全部屬於公共領域：其最後兩冊在美國的著作權分別到 2028 年與 2029 年才到期。
- The Cambridge Bible、Bullinger 的 Companion Bible 與 MacLaren's Expositions（e-Sword）；Lange 與 Meyer（Bible Support）。

**書籍與靈修**

- The Ante-Nicene Fathers、加爾文的 Institutes 與 Schaff 的 History of the Christian Church（e-Sword）。
- Spurgeon 的 Faith's Checkbook 及其講道集（Bible Support）。

- 請自行下載每個模組：e-Sword 的模組不得轉送，因此請勿複製別人的模組。
- 受著作權保護的作品，例如現代譯本與註釋，可在 [eStudySource](https://estudysource.com/) 購買合法授權的高品質模組。
- 只有 EPUB 或純文字格式的書，必須先轉換成 `.refi`。

## 感謝 e-Sword

Rick Meyers 自 2000 年起免費提供 e-Sword，將神的話語，連同畢生累積的註釋、字典與詞典，送到數以百萬計的人手中。本應用程式能讀取 e-Sword X 的格式，以及（若您有 e-Sword X）它的書庫，都要歸功於他的工作。謝謝你，Rick。

- e-Sword 是免費的，但並不屬於我們，我們無權分享。它的授權不允許轉送其模組，因此本應用程式從不複製這些模組，也沒有內建任何來自 e-Sword 的內容。
- 若要支持他的工作，請參閱 [e-sword.net](https://www.e-sword.net/support.html)。
