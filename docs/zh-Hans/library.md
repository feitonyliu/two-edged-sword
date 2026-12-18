<!-- source: library.md 2644b0a6e226 -->

# 图书馆

<!-- mac -->
在 Mac 上，应用从三个位置读取圣经和书籍，并且从不修改它们：

| 文件夹 | 内容 |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | 您的模块文件夹：您复制进去的模块，以及您制作的模块 |
| 应用内部 | 内置模块（见下文） |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | e-Sword X 的图书馆（如果您有 e-Sword X） |

- 当多个位置都有同一个模块时，使用此列表中靠前的那个，除非您在 **在 e-Sword X 中也有** 下选择了 e-Sword X 的副本。
- 不需要 e-Sword X。没有它时，会跳过那个文件夹。
- 要排除 e-Sword X 的图书馆，请在图书馆页面上关闭 **读取 e-Sword X**。
<!-- /mac -->

<!-- windows -->
在 Windows 上，应用从两个位置读取圣经和书籍，并且从不修改它们：

| 文件夹 | 内容 |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | 您的模块文件夹：您复制进去的模块，以及您制作的模块 |
| 应用内部 | 内置模块（见下文） |

当两处都有同一个模块时，使用您模块文件夹中的副本。
<!-- /windows -->

<!-- github -->
**目录：** [图书馆页面](#the-library-screen) · [内置模块](#built-in-modules) · [格式](#formats) · [添加模块](#adding-modules) · [制作模块](#building-modules) · [值得拥有的免费模块](#free-modules-worth-having) · [感谢 e-Sword](#thanks-to-e-sword)
<!-- /github -->

## 图书馆页面

- 它列出每个模块，以及模块的大小和功能。模块旁的 ⓘ 显示其说明、条款（公有领域、开放许可、非商业用途或个人使用）以及它来自哪个文件夹。应用制作的模块还附有这项工作的简短历史。
- **在选择器中** 用于选择哪些圣经出现在圣经菜单中。菜单按语言分组：先是英语，然后是其他语言，最后是原文。
- 设置默认圣经，以及[注释](app:library#commentaries)和[词典](app:library#dictionaries)的顺序。
- **重新扫描** 会载入应用启动后新添加的模块。
- **在 <!-- mac -->Finder<!-- /mac --><!-- github -->（Mac）或<!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github -->（Windows）<!-- /github --> 中显示** 会打开您的模块文件夹。
<!-- mac -->
- **读取 e-Sword X** 用于开启或关闭 e-Sword X 的图书馆。
- [在 e-Sword X 中也有](app:library#copies)列出应用和 e-Sword X 都有的模块，以及每个模块读取的是哪一份副本。默认使用应用自己的副本。每个选项旁的 ⓘ 会加以说明。
<!-- /mac -->

## 内置模块

应用自带以下模块，所以无需另外安装任何东西就能使用。除非表中另有说明，它们都属于公有领域。每个模块的 ⓘ 显示其致谢信息。

| 模块 | 来源 |
|---|---|
| King James Version (KJV)，基督的话以红字显示 | eBible.org 和 CrossWire |
| 带 Strong's 编号的 King James Version (KJV+) | eBible.org 和 CrossWire |
| Strong's 希伯来文和希腊文词典 | Open Scriptures |
| King James Concordance (KJC) | 根据 KJV+ 统计 |
| Treasury of Scripture Knowledge (TSK)，串珠 | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire，源自 Christian Classics Ethereal Library |
| Easton's Bible Dictionary | CrossWire，源自 Christian Classics Ethereal Library |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB)，基督的话以红字显示 | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Brenton 英文七十士译本 (1844)，含次经 | eBible.org |
| Brenton 希腊文七十士译本 (1844)，含次经 | eBible.org |
| Tyndale's Bible (1526–1534) | CrossWire，源自维基文库 |
| Geneva Bible (1599) | CrossWire |
| Douay-Rheims Bible（Challoner 修订版） | CrossWire |
| 拉丁文武加大译本（Clementine 版，1592） | Clementine Vulgate Project |
| 叙利亚文 Peshitta 新约 (1905) | CrossWire |
| Murdock 和 Etheridge 的 Peshitta 新约英译本 | CrossWire |
| Ginsburg 希伯来文圣经 (1894)，以及逐字对照的 Ginsburg+ | Ginsburg Hebrew Bible project（Apache-2.0 和 GPL-3.0）；Ginsburg+ 的英文取自 WLC+ |
| Miqra according to the Masorah (MAM)：阿勒颇抄本的希伯来文旧约，以及逐字对照的 MAM+ | 希伯来文维基文库（CC BY-SA）；MAM+ 的英文取自 WLC+ |
| Targum（亚兰文）：摩西五经的 Onkelos、先知书的 Jonathan、圣录的 Targum | Sefaria：Torat Emet 的 Onkelos、Mikraot Gedolot、维基文库的历代志 |
| Targum Pseudo-Jonathan（亚兰文） | Sefaria，源自 Torat Emet |
| Targum Pseudo-Jonathan（英文）：Etheridge 译本 (1862) | Sefaria；一节经文取自其 Community Translation（CC0） |
| Targum+ 和 Ps-Jon+：亚兰文 Targum 和 Targum Pseudo-Jonathan 的逐字对照，附 Strong's 编号和英文。**仅限非商业用途**（CC BY-NC） | 英文和编号在词语与希伯来文对应时取自 WLC+（STEPBible，CC BY），否则取自 Jastrow 词典（Sefaria 的数字化版本，CC BY-NC） |
| LXX-Brenton+：希腊文七十士译本逐字对照，含次经、Strong's 编号和英文 | GLAUx（CC BY-SA）、STEPBible（CC BY） |
| Vulg-C+：Clementine 武加大译本逐字对照，附 Strong's 编号和英文。**仅限非商业用途**（CC BY-NC-SA） | Stanza 的标注器，以 PROIEL 树库训练（CC BY-NC-SA）；Whitaker's WORDS；编号取自 WLC+、Byz+ 和 LXX-Brenton+ |
| Peshitta+：叙利亚文 Peshitta 逐字对照，其英文和 Strong's 编号取自希腊文 | Byz+ 和 STEPBible（CC BY）、Murdock 和 Etheridge 的译本 |
| 希腊文新约：拜占庭多数文本（Byz，2018） | Robinson 和 Pierpont |
| Byz+：拜占庭希腊文新约逐字对照 | Robinson 和 Pierpont；英文取自 STEPBible（CC BY） |
| Westminster Leningrad Codex (WLC)，希伯来文旧约，以及逐字对照的 WLC+ | Open Scriptures；WLC+ 的英文取自 STEPBible（CC BY） |
| 带 Strong's 编号的 Webster's Bible (Webster+) | eBible.org；编号沿用自 KJV+ |
| Berean Standard Bible (BSB)，基督的话以红字显示 | berean.bible |
| 带 Strong's 编号的 Berean Standard Bible (BSB+) | berean.bible，源自其翻译对照表 |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire，源自 Christian Classics Ethereal Library |
| Adam Clarke's Commentary on the Bible | CrossWire，源自维基文库 |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire，源自维基文库 |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire，源自维基文库 |
| Spurgeon's Treasury of David（诗篇） | CrossWire，源自 Spurgeon Archive |
| OpenBible.info Cross-References，读者投票认为有帮助的串珠 | OpenBible.info（CC BY） |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire，源自 Christian Classics Ethereal Library |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire，源自 Christian Classics Ethereal Library |
| Bible Places：每个地点的位置，以及提到它的经文 | OpenBible.info（CC BY） |
| Webster's Dictionary (1828) | CrossWire，Akai Tsurugi 的版本（CC BY-SA） |
| Brown-Driver-Briggs Hebrew Lexicon (BDB)，完整版 | Eliran Wong 的版本 |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire，源自 Christian Classics Ethereal Library |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps：十五幅地图，从先祖、出埃及和各支派，到大卫的王国、分裂的王国以及亚述、巴比伦和波斯帝国，再到耶稣的地方与事工、保罗的旅程、七个教会和罗马帝国，并附旧约时代和耶稣时代的耶路撒冷平面图 | 为本应用绘制，依据 OpenBible.info（CC BY）、NASA 和 USGS 地形数据以及 Natural Earth |
| The Works of Flavius Josephus（Whiston 译本）：他的自传、《犹太古史》、《犹太战记》、《驳阿皮安》 | Christian Classics Ethereal Library |
| Edersheim 的 The Life and Times of Jesus the Messiah | Christian Classics Ethereal Library |
| Fox's Book of Martyrs（Forbush 版，1926） | Project Gutenberg |
| Bunyan 的 The Pilgrim's Progress，上下两部 | Christian Classics Ethereal Library |
| Brother Lawrence 的 The Practice of the Presence of God | Christian Classics Ethereal Library |
| Clarence Larkin 的 Dispensational Truth (1920)、The Book of Revelation (1919)、The Book of Daniel (1929)、The Second Coming of Christ (1918)、The Spirit World (1921) 和 Rightly Dividing the Word (1921)，其中的图表以图片形式收录 | Internet Archive 对印刷本的扫描 |
| E. M. Bounds 论祷告：Power Through Prayer、Purpose in Prayer、Prayer and Praying Men、The Reality、The Essentials、The Necessity 和 The Weapon of Prayer | Christian Classics Ethereal Library |
| Sheldon 的 In His Steps (1896) | Christian Classics Ethereal Library |
| Strong's Systematic Theology (1907)，全三卷 | Project Gutenberg |

<!-- mac -->
如果 e-Sword X 也有其中某个模块，您可以改为读取它的副本：在图书馆页面的[在 e-Sword X 中也有](app:library#copies)下，选择该模块旁的 **e-Sword X**。只有当 **读取 e-Sword X** 开启时，才会显示那个列表。
<!-- /mac -->

## 格式

应用可以读取 e-Sword X 的 Mac 格式：

| 扩展名 | 内容 |
|---|---|
| `.bbli` | 圣经 |
| `.cmti` | 注释 |
| `.dcti` | 词典 |
| `.lexi` | 原文词典 |
| `.refi` | 参考书，以及地图和年表 |
| `.devi` | 灵修 |

图书馆页面会为地图和年表单独提供一张卡片，塔木德的各篇也是如此。

它不读取 Windows 版 e-Sword 的格式（`.bblx`、`.cmtx` 等）、EPUB 或 SWORD 模块。如果一个模块同时有两种格式，请下载 Mac 版，在 Windows 上也是如此：Windows 版 e-Sword 会加密其模块的文本，所以应用无法读取。

## 添加模块

<!-- mac -->
- **来自 e-Sword**：在 e-Sword X 的“下载”窗口中下载。它们会进入 e-Sword X 的图书馆，而应用会读取那里。
<!-- /mac -->
- **来自其他地方**：把文件复制到您的模块文件夹中（不要放进子文件夹）。图书馆页面上的 **在 <!-- mac -->Finder<!-- /mac --><!-- github -->（Mac）或<!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github -->（Windows）<!-- /github --> 中显示** 会打开它。

然后按 **重新扫描**。

在手机或平板上，打开 ☰ › Library：

- **To download** 列出更多模块：轻点其中一个旁边的下载按钮。
- **Add from Files** 添加设备上已有的模块文件。
- 您下载或添加的模块旁边的垃圾桶用于移除它。

## 制作模块

有些文本并不能从 e-Sword 下载。应用源代码中（而非应用本身）的脚本可以从免费来源制作这些模块。它们需要 Python 3，在 Mac 或 Windows 上均可。把制作好的模块放进您的模块文件夹，**重新扫描** 后就会显示。它们的节号与 KJV 一致，所以在“对比”中可以与 KJV 并排对齐。

| 文本 | 来源 |
|---|---|
| Targum（英文）、巴比伦塔木德。亚兰文 Targum 和 Pseudo-Jonathan 已内置；只有当您想改用 Sefaria 的合并文本时才需要制作 | Sefaria |
| Beza 希腊文新约 (1598)，以及逐字对照的 Beza 1598+ | textus-receptus.com、STEPBible |
| Latin+：耶柔米的武加大译本逐字对照，附 Strong's 编号（需要 e-Sword 的 Latin Vulgate） | Stanza、Whitaker's WORDS、STEPBible |
| Targum+ 和 Ps-Jon+，逐字对照。两者都已内置；只有当您想改用 Sefaria 的合并文本制作时才需要制作 | Sefaria、Jastrow |
| Peshitta SEDRA：Peshitta 逐字对照，附 SEDRA 的叙利亚文释义和语法 | ETCBC、SEDRA |
| Rheims New Testament (1582)，从扫描的书中读取 | Internet Archive |
| Stephanus 的 Textus Receptus (1550)、逐字对照的 TR 1550+，以及 Green 的 Modern King James Version 1993 年文本，名为 MKJV 1993（e-Sword 的 MKJV 是他 1998 年的修订版）；每个都有各自与 KJV 的差异列表 | CrossWire、STEPBible |

它们都属于公有领域或采用开放许可，但以下除外：部分 Sefaria 译本、SEDRA 的释义、Jastrow 词典和 Textus Receptus 仅限非商业用途，Modern King James Version 仍受版权保护。用于个人研读没有问题。

## 值得拥有的免费模块

以下模块属于公有领域。标有 e-Sword 的可在 e-Sword X 的“下载”窗口中获取；其余的在 [Bible Support](https://www.biblesupport.com) 上（需免费登录）。

**圣经**

- Greek NT INT+ (e-Sword)：研究 KJV 和现代译本背后希腊文的最佳单一工具。
- Greek NT TR+ and WH+ (e-Sword)：另外两种附 Strong's 编号和语法的希腊文文本。
- Greek OT+ and Hebrew OT+ (e-Sword)：希腊文和希伯来文的旧约，附 Strong's 编号。

**注释**

- Vincent's Word Studies (e-Sword)：逐节解释希腊文词语。Robertson's Word Pictures (e-Sword) 与之类似，但并非全部属于公有领域：其最后两卷在美国的版权分别到 2028 年和 2029 年才到期。
- The Cambridge Bible、Bullinger 的 Companion Bible 和 MacLaren's Expositions (e-Sword)；Lange 和 Meyer (Bible Support)。

**书籍和灵修**

- The Ante-Nicene Fathers、Calvin's Institutes 和 Schaff's History of the Christian Church (e-Sword)。
- Spurgeon 的 Faith's Checkbook 及其讲道集 (Bible Support)。

- 请自己下载每个模块：e-Sword 的模块不得转给他人，所以不要复制别人的。
- 对于受版权保护的作品，例如现代译本和注释，[eStudySource](https://estudysource.com/) 出售有授权的高质量模块。
- 只有 EPUB 或纯文本格式的书，必须先转换为 `.refi`。

## 感谢 e-Sword

Rick Meyers 自 2000 年起一直免费提供 e-Sword，把神的话语连同够人读一辈子的注释、词典和原文词典，交到了数以百万计的人手中。本应用能读取 e-Sword X 的格式，以及（如果您有 e-Sword X）它的图书馆，都要归功于他的工作。谢谢您，Rick。

- e-Sword 是免费的，但并不属于我们，我们无权分享。它的许可不允许将其模块转给他人，所以应用从不复制它们，也没有内置任何来自 e-Sword 的内容。
- 如需支持他的工作，请访问 [e-sword.net](https://www.e-sword.net/support.html)。
