<!-- source: library.md 2644b0a6e226 -->

# ライブラリ

<!-- mac -->
Macでは、アプリは3つの場所から聖書と書物を読み込み、それらを変更することはありません。

| フォルダー | 内容 |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | モジュールフォルダー：自分でコピーしたものと、自分で作成したモジュール |
| アプリの内部 | 内蔵モジュール（下記） |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | e-Sword Xのライブラリ（e-Sword Xをお持ちの場合） |

- 同じモジュールが複数の場所にある場合は、**e-Sword Xにも** でe-Sword Xのものを選ばない限り、この一覧で先にあるものが使われます。
- e-Sword Xは必須ではありません。ない場合、そのフォルダーは読み飛ばされます。
- e-Sword Xのライブラリを除外するには、ライブラリ画面で **e-Sword Xで読む** をオフにします。
<!-- /mac -->

<!-- windows -->
Windowsでは、アプリは2つの場所から聖書と書物を読み込み、それらを変更することはありません。

| フォルダー | 内容 |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | モジュールフォルダー：自分でコピーしたものと、自分で作成したモジュール |
| アプリの内部 | 内蔵モジュール（下記） |

同じモジュールが両方にある場合は、モジュールフォルダーのものが使われます。
<!-- /windows -->

<!-- github -->
**目次：** [ライブラリ画面](#the-library-screen) · [内蔵モジュール](#built-in-modules) · [形式](#formats) · [モジュールを追加する](#adding-modules) · [モジュールを作成する](#building-modules) · [入手する価値のある無料モジュール](#free-modules-worth-having) · [e-Swordへの感謝](#thanks-to-e-sword)
<!-- /github -->

## ライブラリ画面

- すべてのモジュールが、サイズと機能とともに一覧表示されます。横のⓘで、説明、利用条件（パブリックドメイン、オープンライセンス、非営利、個人利用）、どのフォルダーから来たかが表示されます。アプリが作成するモジュールには、その作業の簡単な経緯も載っています。
- **ピッカーに表示** で、聖書メニューに表示する聖書を選びます。メニューでは言語ごとにまとめられ、英語が最初、次にほかの言語、最後に原語の聖書が並びます。
- 既定の聖書と、[注解書](app:library#commentaries)と[辞書](app:library#dictionaries)の順番を設定します。
- **再スキャン** で、アプリ起動後に追加されたモジュールを読み込みます。
- **<!-- mac -->Finder<!-- /mac --><!-- github -->（Mac）または<!-- /github --><!-- windows -->エクスプローラー<!-- /windows --><!-- github -->（Windows）<!-- /github -->で表示** で、モジュールフォルダーを開きます。
<!-- mac -->
- **e-Sword Xで読む** で、e-Sword Xのライブラリのオン・オフを切り替えます。
- [e-Sword Xにも](app:library#copies)には、アプリとe-Sword Xの両方にあるモジュールと、それぞれどちらのものを読むかが表示されます。既定はアプリ自体のものです。各選択肢の横のⓘで説明が表示されます。
<!-- /mac -->

## 内蔵モジュール

アプリには次のモジュールが付属しているので、ほかに何もインストールしなくても使えます。表に記載がない限り、すべてパブリックドメインです。各モジュールのⓘでクレジットを確認できます。

| モジュール | 出典 |
|---|---|
| King James Version（KJV）、キリストのことばを赤で表示 | eBible.org、CrossWire |
| King James Version、ストロング番号付き（KJV+） | eBible.org、CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance（KJC） | KJV+から集計 |
| Treasury of Scripture Knowledge（TSK）、相互参照 | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire（Christian Classics Ethereal Libraryから） |
| Easton's Bible Dictionary | CrossWire（Christian Classics Ethereal Libraryから） |
| American Standard Version（ASV、1901年） | eBible.org |
| World English Bible（WEB）、キリストのことばを赤で表示 | eBible.org |
| Young's Literal Translation（YLT） | eBible.org |
| Darby Translation（1890年） | eBible.org |
| Webster's Bible（1833年） | eBible.org |
| Revised Version（RV、1885年） | eBible.org |
| Weymouth New Testament（1912年） | CrossWire |
| Brentonの英訳七十人訳（1844年）、外典付き | eBible.org |
| Brentonのギリシャ語七十人訳（1844年）、外典付き | eBible.org |
| Tyndale's Bible（1526–1534年） | CrossWire（Wikisourceから） |
| Geneva Bible（1599年） | CrossWire |
| Douay-Rheims Bible（Challonerによる改訂版） | CrossWire |
| ラテン語ウルガタ（クレメンス版、1592年） | Clementine Vulgate Project |
| シリア語ペシッタ新約聖書（1905年） | CrossWire |
| MurdockとEtheridgeによるペシッタ新約聖書の英訳 | CrossWire |
| Ginsburgのヘブライ語聖書（1894年）と、逐語版のGinsburg+ | Ginsburg Hebrew Bible project（Apache-2.0とGPL-3.0）。Ginsburg+の英語はWLC+から |
| Miqra according to the Masorah（MAM）：アレッポ写本のヘブライ語旧約聖書と、逐語版のMAM+ | ヘブライ語版Wikisource（CC BY-SA）。MAM+の英語はWLC+から |
| タルグーム（アラム語）：律法のオンケロス、預言書のヨナタン、諸書のタルグーム | Sefaria：Torat Emetのオンケロス、Mikraot Gedolot、Wikisourceの歴代志 |
| 偽ヨナタン・タルグーム（アラム語） | Sefaria（Torat Emetから） |
| 偽ヨナタン・タルグーム（英語）：Etheridgeの翻訳（1862年） | Sefaria。1節はそのCommunity Translation（CC0）から |
| Targum+とPs-Jon+：アラム語のタルグームと偽ヨナタン・タルグームの逐語版。ストロング番号と英語付き。**非営利目的のみ**（CC BY-NC） | 単語がヘブライ語と対応する場合、英語と番号はWLC+（STEPBible、CC BY）から。それ以外はJastrowの辞書（Sefariaによるデジタル化、CC BY-NC）から |
| LXX-Brenton+：ギリシャ語七十人訳の逐語版。外典、ストロング番号、英語付き | GLAUx（CC BY-SA）、STEPBible（CC BY） |
| Vulg-C+：クレメンス版ウルガタの逐語版。ストロング番号と英語付き。**非営利目的のみ**（CC BY-NC-SA） | PROIELツリーバンクで学習したStanzaのタガー（CC BY-NC-SA）、WhitakerのWORDS。番号はWLC+、Byz+、LXX-Brenton+から |
| Peshitta+：シリア語ペシッタの逐語版。英語とストロング番号はギリシャ語から | Byz+とSTEPBible（CC BY）、MurdockとEtheridgeの翻訳 |
| ギリシャ語新約聖書：ビザンチン多数派本文（Byz、2018年） | RobinsonとPierpont |
| Byz+：ビザンチン・ギリシャ語新約聖書の逐語版 | RobinsonとPierpont。英語はSTEPBible（CC BY）から |
| ウェストミンスター・レニングラード写本（WLC）、ヘブライ語旧約聖書と、逐語版のWLC+ | Open Scriptures。WLC+の英語はSTEPBible（CC BY）から |
| Webster's Bible、ストロング番号付き（Webster+） | eBible.org。番号はKJV+から移したもの |
| Berean Standard Bible（BSB）、キリストのことばを赤で表示 | berean.bible |
| Berean Standard Bible、ストロング番号付き（BSB+） | berean.bible（その翻訳表から） |
| Jamieson, Fausset & Brown Commentary（JFB） | CrossWire（Christian Classics Ethereal Libraryから） |
| Adam Clarke's Commentary on the Bible | CrossWire（Wikisourceから） |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes（1917年） | CrossWire（Wikisourceから） |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire（Wikisourceから） |
| Spurgeon's Treasury of David（詩篇） | CrossWire（Spurgeon Archiveから） |
| OpenBible.info Cross-References、読者が役に立つと投票したリンク | OpenBible.info（CC BY） |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire（Christian Classics Ethereal Libraryから） |
| International Standard Bible Encyclopedia（ISBE） | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire（Christian Classics Ethereal Libraryから） |
| Bible Places：各地の位置と、その地名が出てくる節 | OpenBible.info（CC BY） |
| Webster's Dictionary（1828年） | CrossWire、Akai Tsurugiによる版（CC BY-SA） |
| Brown-Driver-Briggs Hebrew Lexicon（BDB）、完全版 | Eliran Wongによる版 |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire（Christian Classics Ethereal Libraryから） |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps：15枚の地図。族長たち、出エジプト、諸部族から、ダビデの王国、分裂王国、アッシリア・バビロニア・ペルシアの諸帝国を経て、イエスの地と宣教、パウロの旅、七つの教会、ローマ帝国まで。旧約時代とイエスの時代のエルサレムの平面図付き | このアプリのために作成。OpenBible.info（CC BY）、NASAとUSGSの地形データ、Natural Earthから |
| The Works of Flavius Josephus（Whistonの翻訳）：自伝、ユダヤ古代誌、ユダヤ戦記、アピオーンへの反論 | Christian Classics Ethereal Library |
| EdersheimのThe Life and Times of Jesus the Messiah | Christian Classics Ethereal Library |
| Fox's Book of Martyrs（Forbushによる版、1926年） | Project Gutenberg |
| BunyanのThe Pilgrim's Progress（第1部・第2部） | Christian Classics Ethereal Library |
| Brother LawrenceのThe Practice of the Presence of God | Christian Classics Ethereal Library |
| Clarence LarkinのDispensational Truth（1920年）、The Book of Revelation（1919年）、The Book of Daniel（1929年）、The Second Coming of Christ（1918年）、The Spirit World（1921年）、Rightly Dividing the Word（1921年）。図表は画像として収録 | Internet Archiveによる印刷本のスキャン |
| E. M. Boundsの祈りについての著作：Power Through Prayer、Purpose in Prayer、Prayer and Praying Men、The Reality、The Essentials、The Necessity、The Weapon of Prayer | Christian Classics Ethereal Library |
| SheldonのIn His Steps（1896年） | Christian Classics Ethereal Library |
| StrongのSystematic Theology（1907年）、全3巻 | Project Gutenberg |

<!-- mac -->
e-Sword Xにもこれらのいずれかがある場合は、そちらを読むこともできます。ライブラリ画面の[e-Sword Xにも](app:library#copies)で、そのモジュールの横の **e-Sword X** を選びます。この一覧は、**e-Sword Xで読む** がオンのときだけ表示されます。
<!-- /mac -->

## 形式

アプリは、e-Sword XのMac用の形式を読みます。

| 拡張子 | 内容 |
|---|---|
| `.bbli` | 聖書 |
| `.cmti` | 注解書 |
| `.dcti` | 辞書 |
| `.lexi` | レキシコン |
| `.refi` | 参考書、地図、年表 |
| `.devi` | デボーション |

ライブラリ画面では、地図と年表、そしてタルムードの各篇にも、専用のカードがあります。

Windows版e-Swordの形式（`.bblx`、`.cmtx` など）、EPUB、SWORDのモジュールは読めません。両方の形式で提供されているモジュールは、WindowsでもMac用のものを入手してください。Windows版e-Swordはモジュールの本文を暗号化しているため、アプリでは読めません。

## モジュールを追加する

<!-- mac -->
- **e-Swordから**：e-Sword Xの「Download」ウィンドウでダウンロードします。e-Sword Xのライブラリに入り、アプリはそれを読みます。
<!-- /mac -->
- **ほかの場所から**：ファイルをモジュールフォルダー（サブフォルダーではなく）にコピーします。ライブラリ画面の **<!-- mac -->Finder<!-- /mac --><!-- github -->（Mac）または<!-- /github --><!-- windows -->エクスプローラー<!-- /windows --><!-- github -->（Windows）<!-- /github -->で表示** でフォルダーが開きます。

その後、**再スキャン** を押します。

スマートフォンやタブレットでは、☰ › Library を開きます。

- **To download** にほかのモジュールが並びます。モジュールの横のダウンロードボタンをタップします。
- **Add from Files** で、デバイスにあるモジュールファイルを追加します。
- ダウンロードまたは追加したモジュールの横のごみ箱で、そのモジュールを削除します。

## モジュールを作成する

e-Swordでダウンロードできない本文もあります。アプリのソースコード（アプリ本体ではありません）にあるスクリプトで、無料の資料からそれらを作成できます。MacでもWindowsでも、Python 3が必要です。作成したモジュールをモジュールフォルダーに置くと、**再スキャン** の後に表示されます。節番号はKJVと同じ付け方なので、「比較」でKJVと並べてそろいます。

| 本文 | 出典 |
|---|---|
| タルグーム（英語）、バビロニア・タルムード。アラム語のタルグームと偽ヨナタンは内蔵されています。Sefariaの統合本文を使いたい場合だけ作成してください | Sefaria |
| Bezaのギリシャ語新約聖書（1598年）と、逐語版のBeza 1598+ | textus-receptus.com、STEPBible |
| Latin+：ヒエロニムスのウルガタの逐語版。ストロング番号付き（e-SwordのLatin Vulgateが必要） | Stanza、WhitakerのWORDS、STEPBible |
| Targum+とPs-Jon+の逐語版。どちらも内蔵されています。Sefariaの統合本文から作成したい場合だけ作成してください | Sefaria、Jastrow |
| Peshitta SEDRA：ペシッタの逐語版。SEDRAのシリア語の語釈と文法付き | ETCBC、SEDRA |
| ランス新約聖書（1582年）。スキャンした書物から読み取ったもの | Internet Archive |
| Stephanusの公認本文（Textus Receptus、1550年）、逐語版のTR 1550+、GreenのModern King James Versionの1993年版（MKJV 1993として。e-SwordのMKJVは1998年の改訂版）。それぞれにKJVとの違いの一覧があります | CrossWire、STEPBible |

すべてパブリックドメインまたはオープンライセンスです。ただし、Sefariaの一部の翻訳、SEDRAの語釈、Jastrowの辞書、公認本文は非営利目的のみで、Modern King James Versionは著作権が存続しています。個人の研究に使うのは問題ありません。

## 入手する価値のある無料モジュール

これらはパブリックドメインです。e-Swordと記したものはe-Sword Xの「Download」ウィンドウから、それ以外は[Bible Support](https://www.biblesupport.com)（無料のサインインが必要）から入手できます。

**聖書**

- Greek NT INT+（e-Sword）：KJVと現代訳の背後にあるギリシャ語を調べるのに、最も優れたツールです。
- Greek NT TR+ and WH+（e-Sword）：ストロング番号と文法付きの、さらに2つのギリシャ語本文。
- Greek OT+とHebrew OT+（e-Sword）：ギリシャ語とヘブライ語の旧約聖書。ストロング番号付き。

**注解書**

- Vincent's Word Studies（e-Sword）：ギリシャ語のことばについての節ごとの注。Robertson's Word Pictures（e-Sword）も似ていますが、すべてがパブリックドメインではありません。最後の2巻は、米国では2028年と2029年まで著作権が存続します。
- The Cambridge Bible、BullingerのCompanion Bible、MacLarenのExpositions（e-Sword）。LangeとMeyer（Bible Support）。

**書物とデボーション**

- The Ante-Nicene Fathers、Calvin's Institutes、SchaffのHistory of the Christian Church（e-Sword）。
- SpurgeonのFaith's Checkbookと説教集（Bible Support）。

- 各モジュールは自分でダウンロードしてください。e-Swordのモジュールは譲り渡すことができないため、ほかの人のものをコピーしないでください。
- 現代訳や注解書など著作権のある作品は、[eStudySource](https://estudysource.com/)でライセンス済みの高品質なモジュールが販売されています。
- EPUBやプレーンテキストしかない書物は、まず `.refi` に変換する必要があります。

## e-Swordへの感謝

Rick Meyers氏は2000年からe-Swordを無料で提供しており、e-Swordは神のみことばを、生涯をかけても読み切れないほどの注解書、辞書、レキシコンとともに、何百万もの人の手に届けてきました。このアプリはe-Sword Xの形式と、e-Sword Xをお持ちならそのライブラリを読みます。それは彼の働きのおかげです。Rickさん、ありがとうございます。

- e-Swordは無料ですが、私たちが共有してよいものではありません。そのライセンスはモジュールの譲渡を認めていないため、アプリがモジュールをコピーすることはなく、e-Swordのものは何もアプリに組み込まれていません。
- 彼の働きを支援するには、[e-sword.net](https://www.e-sword.net/support.html)をご覧ください。
