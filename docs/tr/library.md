<!-- source: library.md 2644b0a6e226 -->

# Kütüphane

<!-- mac -->
Mac'te uygulama, Kutsal Kitapları ve kitapları üç yerden okur ve onları asla değiştirmez:

| Klasör | Ne |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | Modül klasörünüz: içine kopyaladıklarınız ve oluşturduğunuz modüller |
| Uygulamanın içinde | Yerleşik modüller (aşağıda) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | e-Sword X varsa, e-Sword X'in kütüphanesi |

- Bir modül birden fazla yerde varsa, bu listede ilk sıradaki kullanılır; **e-Sword X içinde de** altında e-Sword X'in nüshasını seçmediğiniz sürece.
- e-Sword X gerekli değildir. O yoksa bu klasör atlanır.
- e-Sword X'in kütüphanesini dışarıda bırakmak için Kütüphane ekranında **e-Sword X oku**'yu kapatın.
<!-- /mac -->

<!-- windows -->
Windows'ta uygulama, Kutsal Kitapları ve kitapları iki yerden okur ve onları asla değiştirmez:

| Klasör | Ne |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | Modül klasörünüz: içine kopyaladıklarınız ve oluşturduğunuz modüller |
| Uygulamanın içinde | Yerleşik modüller (aşağıda) |

Bir modül her iki yerde de varsa, modül klasörünüzdeki nüsha kullanılır.
<!-- /windows -->

<!-- github -->
**İçindekiler:** [Kütüphane ekranı](#the-library-screen) · [Yerleşik modüller](#built-in-modules) · [Biçimler](#formats) · [Modül ekleme](#adding-modules) · [Modül oluşturma](#building-modules) · [Edinmeye değer ücretsiz modüller](#free-modules-worth-having) · [e-Sword'a teşekkürler](#thanks-to-e-sword)
<!-- /github -->

## Kütüphane ekranı

- Her modülü boyutu ve özellikleriyle listeler. Birinin yanındaki ⓘ açıklamasını, koşullarını (kamu malı, açık lisans, ticari olmayan veya kişisel kullanım) ve hangi klasörden geldiğini gösterir. Uygulamanın oluşturduğu modüllerde ayrıca yapılan işin kısa bir geçmişi bulunur.
- **Seçicide**, Kutsal Kitap menüsünde hangi Kutsal Kitapların görüneceğini seçer. Menü onları dile göre gruplar: önce İngilizce, sonra diğer diller, sonra özgün diller.
- Varsayılan Kutsal Kitabı ve [yorumların](app:library#commentaries) ve [sözlüklerin](app:library#dictionaries) sırasını belirleyin.
- **Yeniden tara**, uygulama başladığından beri eklenen modülleri bulur.
- **<!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) veya <!-- /github --><!-- windows -->Dosya Gezgini<!-- /windows --><!-- github --> (Windows)<!-- /github --> içinde göster** modül klasörünüzü açar.
<!-- mac -->
- **e-Sword X oku**, e-Sword X'in kütüphanesini açar veya kapatır.
- [e-Sword X içinde de](app:library#copies), hem uygulamada hem de e-Sword X'te bulunan modülleri ve her biri için hangi nüshanın okunduğunu listeler. Varsayılan, uygulamanın kendi nüshasıdır. Her seçeneğin yanındaki ⓘ onu açıklar.
<!-- /mac -->

## Yerleşik modüller

Uygulama bunlarla gelir, bu yüzden başka hiçbir şey yüklemeden çalışır. Tablo aksini söylemedikçe hepsi kamu malıdır. Her modülün ⓘ simgesi emeği geçenleri gösterir.

| Modül | Kaynak |
|---|---|
| King James Version (KJV), Mesih'in sözleri kırmızı | eBible.org ve CrossWire |
| Strong numaralı King James Version (KJV+) | eBible.org ve CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | KJV+'tan sayılarak |
| Treasury of Scripture Knowledge (TSK), çapraz referanslar | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, Christian Classics Ethereal Library'den |
| Easton's Bible Dictionary | CrossWire, Christian Classics Ethereal Library'den |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), Mesih'in sözleri kırmızı | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Brenton's English Septuagint (1844), Apokrifa ile | eBible.org |
| Brenton's Greek Septuagint (1844), Apokrifa ile | eBible.org |
| Tyndale's Bible (1526–1534) | CrossWire, Vikikaynak'tan |
| Geneva Bible (1599) | CrossWire |
| Douay-Rheims Bible (Challoner'ın revizyonu) | CrossWire |
| Latince Vulgata (Clementina, 1592) | Clementine Vulgate Project |
| Süryanice Peşitta Yeni Ahit (1905) | CrossWire |
| Murdock'un ve Etheridge'in Peşitta Yeni Ahit'in İngilizce çevirileri | CrossWire |
| Ginsburg'un İbranice Kutsal Kitabı (1894) ve kelime kelime Ginsburg+ | Ginsburg Hebrew Bible projesi (Apache-2.0 ve GPL-3.0); Ginsburg+'ın İngilizcesi WLC+'tan |
| Masora'ya göre Mikra (MAM): Halep Kodeksi'nin İbranice Eski Ahit'i ve kelime kelime MAM+ | İbranice Vikikaynak (CC BY-SA); MAM+'ın İngilizcesi WLC+'tan |
| Targum (Aramice): Tevrat üzerine Onkelos, Peygamberler üzerine Yonatan, Yazılar'ın Targumları | Sefaria: Torat Emet'in Onkelos'u, Mikraot Gedolot, Vikikaynak'ın Tarihler'i |
| Targum Pseudo-Jonathan (Aramice) | Sefaria, Torat Emet'ten |
| Targum Pseudo-Jonathan (İngilizce): Etheridge'in çevirisi (1862) | Sefaria; bir ayet Community Translation'dan (CC0) |
| Targum+ ve Ps-Jon+: Aramice Targum ve Targum Pseudo-Jonathan kelime kelime, Strong numaraları ve İngilizcesiyle. **Yalnızca ticari olmayan kullanım** (CC BY-NC) | İngilizce ve numaralar, kelimenin İbranice ile eşleştiği yerde WLC+'tan (STEPBible, CC BY), aksi halde Jastrow sözlüğünden (Sefaria'nın sayısallaştırması, CC BY-NC) |
| LXX-Brenton+: Yunanca Septuaginta kelime kelime, Apokrifa, Strong numaraları ve İngilizcesiyle | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: Clementina Vulgata kelime kelime, Strong numaraları ve İngilizcesiyle. **Yalnızca ticari olmayan kullanım** (CC BY-NC-SA) | PROIEL ağaç bankası üzerinde eğitilmiş Stanza etiketleyicisi (CC BY-NC-SA); Whitaker's WORDS; numaralar WLC+, Byz+ ve LXX-Brenton+'tan |
| Peshitta+: Süryanice Peşitta kelime kelime, İngilizcesi ve Strong numaraları Yunancadan | Byz+ ve STEPBible (CC BY), Murdock'un ve Etheridge'in çevirileri |
| Yunanca YA: Bizans Çoğunluk Metni (Byz, 2018) | Robinson ve Pierpont |
| Byz+: Bizans Yunanca YA kelime kelime | Robinson ve Pierpont; İngilizcesi STEPBible'dan (CC BY) |
| Westminster Leningrad Kodeksi (WLC), İbranice Eski Ahit ve kelime kelime WLC+ | Open Scriptures; WLC+'ın İngilizcesi STEPBible'dan (CC BY) |
| Strong numaralı Webster's Bible (Webster+) | eBible.org; numaralar KJV+'tan aktarılmıştır |
| Berean Standard Bible (BSB), Mesih'in sözleri kırmızı | berean.bible |
| Strong numaralı Berean Standard Bible (BSB+) | berean.bible, çeviri tablolarından |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, Christian Classics Ethereal Library'den |
| Adam Clarke's Commentary on the Bible | CrossWire, Vikikaynak'tan |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, Vikikaynak'tan |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, Vikikaynak'tan |
| Spurgeon's Treasury of David (Mezmurlar) | CrossWire, Spurgeon Archive'dan |
| OpenBible.info Cross-References, okuyucuların yararlı bulduğu bağlantılar | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, Christian Classics Ethereal Library'den |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, Christian Classics Ethereal Library'den |
| Bible Places: her yerin nerede olduğu ve onu anan ayetler | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, Akai Tsurugi'nin baskısı (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), kısaltılmamış | Eliran Wong'un baskısı |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, Christian Classics Ethereal Library'den |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: atalardan, Mısır'dan Çıkış'tan ve oymaklardan başlayıp Davut'un krallığı, bölünmüş krallıklar ve Asur, Babil ve Pers imparatorlukları üzerinden İsa'nın ülkesine ve hizmetine, Pavlus'un yolculuklarına, yedi kiliseye ve Roma İmparatorluğu'na uzanan on beş harita; Eski Ahit'te ve İsa'nın zamanında Yeruşalim'in planlarıyla | Uygulama için çizilmiştir; OpenBible.info (CC BY), NASA ve USGS arazi verileri ve Natural Earth'ten |
| The Works of Flavius Josephus (Whiston'ın çevirisi): Life, Antiquities, Wars of the Jews, Against Apion | Christian Classics Ethereal Library |
| Edersheim'ın The Life and Times of Jesus the Messiah'sı | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (Forbush'un baskısı, 1926) | Project Gutenberg |
| Bunyan'ın The Pilgrim's Progress'i, iki bölümü de | Christian Classics Ethereal Library |
| Brother Lawrence'ın The Practice of the Presence of God'u | Christian Classics Ethereal Library |
| Clarence Larkin'in Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) ve Rightly Dividing the Word (1921) kitapları, çizelgeleri resim olarak | Basılı kitapların Internet Archive taramaları |
| E. M. Bounds'un dua üzerine kitapları: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity ve The Weapon of Prayer | Christian Classics Ethereal Library |
| Sheldon'ın In His Steps'i (1896) | Christian Classics Ethereal Library |
| Strong's Systematic Theology (1907), üç cildin tümü | Project Gutenberg |

<!-- mac -->
e-Sword X'te de bunlardan biri varsa, bunun yerine onun nüshasını okuyabilirsiniz: Kütüphane ekranında [e-Sword X içinde de](app:library#copies) altında yanındaki **e-Sword X**'i seçin. Bu liste yalnızca **e-Sword X oku** açıkken görünür.
<!-- /mac -->

## Biçimler

Uygulama e-Sword X'in Mac biçimlerini okur:

| Uzantı | Ne |
|---|---|
| `.bbli` | Kutsal Kitaplar |
| `.cmti` | Yorumlar |
| `.dcti` | Sözlükler |
| `.lexi` | Lügatler |
| `.refi` | Başvuru kitapları, haritalar ve zaman çizelgeleri |
| `.devi` | Günlük ruhsal okumalar |

Kütüphane ekranı haritalara ve zaman çizelgelerine, Talmud'un risalelerine de kendi kartlarını verir.

Windows için e-Sword'un biçimlerini (`.bblx`, `.cmtx` vb.), EPUB'u veya SWORD modüllerini okumaz. Bir modül her iki biçimde de varsa, Windows'ta da Mac olanını edinin: Windows için e-Sword, modüllerinin metnini şifreler, bu yüzden uygulama onu okuyamaz.

## Modül ekleme

<!-- mac -->
- **e-Sword'dan**: onları e-Sword X'in İndirme penceresinden indirin. Uygulamanın okuduğu e-Sword X kütüphanesine giderler.
<!-- /mac -->
- **Başka bir yerden**: dosyayı modül klasörünüze (bir alt klasöre değil) kopyalayın. Kütüphane ekranındaki **<!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) veya <!-- /github --><!-- windows -->Dosya Gezgini<!-- /windows --><!-- github --> (Windows)<!-- /github --> içinde göster** onu açar.

Ardından **Yeniden tara**'ya basın.

Telefonda veya tablette ☰ › Kütüphane'yi açın:

- **İndirilecekler** daha fazla modül listeler: birinin yanındaki indirme düğmesine dokunun.
- **Dosyalar'dan ekle** cihazda bulunan bir modül dosyasını ekler.
- İndirdiğiniz veya eklediğiniz bir modülün yanındaki çöp kutusu onu kaldırır.

## Modül oluşturma

Bazı metinler e-Sword indirmesi değildir. Uygulamanın kaynak kodundaki (uygulamanın kendisinde değil) betikler onları ücretsiz kaynaklardan oluşturur. Mac'te veya Windows'ta Python 3 gerektirirler. Oluşturulan bir modülü modül klasörünüze koyun; **Yeniden tara**'dan sonra görünür. Ayetleri KJV'ninki gibi numaralanır, bu yüzden Karşılaştır'da onun yanında hizalanırlar.

| Metin | Kaynak |
|---|---|
| Targum (İngilizce), Babil Talmudu. Aramice Targum ve Pseudo-Jonathan yerleşiktir; onları yalnızca bunun yerine Sefaria'nın birleştirilmiş metnini istiyorsanız oluşturun | Sefaria |
| Beza'nın Yunanca Yeni Ahit'i (1598) ve kelime kelime Beza 1598+ | textus-receptus.com, STEPBible |
| Latin+, Hieronymus'un Vulgata'sı kelime kelime, Strong numaralarıyla (e-Sword'un Latin Vulgate'ini gerektirir) | Stanza, Whitaker's WORDS, STEPBible |
| Targum+ ve Ps-Jon+, kelime kelime. İkisi de yerleşiktir; onları yalnızca Sefaria'nın birleştirilmiş metninden istiyorsanız oluşturun | Sefaria, Jastrow |
| Peshitta SEDRA: Peşitta kelime kelime, SEDRA'nın Süryanice açıklamaları ve dil bilgisiyle | ETCBC, SEDRA |
| Rheims Yeni Ahit'i (1582), taranmış kitaptan okunmuş | Internet Archive |
| Stephanus'un Textus Receptus'u (1550), kelime kelime TR 1550+ ve Green'in Modern King James Version'ının 1993 metni, MKJV 1993 olarak (e-Sword'un MKJV'si onun 1998 revizyonudur); her birinin KJV'den kendi farkları vardır | CrossWire, STEPBible |

Hepsi kamu malıdır veya açık lisanslıdır; yalnızca ticari olmayan kullanım için olan bazı Sefaria çevirileri, SEDRA'nın açıklamaları, Jastrow sözlüğü ve Textus Receptus ile telif hakkı süren Modern King James Version hariç. Kişisel çalışma için sorun yoktur.

## Edinmeye değer ücretsiz modüller

Bunlar kamu malıdır. e-Sword işaretli olanlar e-Sword X'in İndirme penceresinden gelir; geri kalanlar [Bible Support](https://www.biblesupport.com)'tadır (ücretsiz kayıt).

**Kutsal Kitaplar**

- Greek NT INT+ (e-Sword): KJV'nin ve modern çevirilerin ardındaki Yunanca için tek başına en iyi araç.
- Greek NT TR+ ve WH+ (e-Sword): Strong numaraları ve dil bilgisiyle iki Yunanca metin daha.
- Greek OT+ ve Hebrew OT+ (e-Sword): Strong numaralarıyla Yunanca ve İbranice Eski Ahit.

**Yorumlar**

- Vincent's Word Studies (e-Sword): Yunanca kelimeler üzerine ayet ayet notlar. Robertson's Word Pictures (e-Sword) benzerdir, ama tamamı kamu malı değildir: son iki cildi ABD'de 2028 ve 2029'a kadar telif hakkı altındadır.
- The Cambridge Bible, Bullinger'ın Companion Bible'ı ve MacLaren's Expositions (e-Sword); Lange ve Meyer (Bible Support).

**Kitaplar ve ruhsal okumalar**

- The Ante-Nicene Fathers, Calvin's Institutes ve Schaff's History of the Christian Church (e-Sword).
- Spurgeon'ın Faith's Checkbook'u ve vaazları (Bible Support).

- Her modülü kendiniz indirin: e-Sword'un modülleri başkasına verilemez, bu yüzden başkasınınkini kopyalamayın.
- Modern çeviriler ve yorumlar gibi telif hakkıyla korunan eserler için [eStudySource](https://estudysource.com/) lisanslı, yüksek kaliteli modüller satar.
- Yalnızca EPUB veya düz metin olarak bulunan bir kitap önce `.refi` biçimine dönüştürülmelidir.

## e-Sword'a teşekkürler

Rick Meyers 2000 yılından beri e-Sword'u ücretsiz dağıtıyor ve e-Sword, Tanrı'nın sözünü bir ömür boyu yetecek yorumlar, sözlükler ve lügatlerle birlikte milyonlarca kişinin eline ulaştırdı. Bu uygulama e-Sword X'in biçimlerini ve e-Sword X'iniz varsa onun kütüphanesini okur. Bunu onun emeğine borçludur. Teşekkürler, Rick.

- e-Sword ücretsizdir, ama paylaşmak bize düşmez. Lisansı modüllerinin başkasına verilmesine izin vermez; bu yüzden uygulama onları asla kopyalamaz ve uygulamaya e-Sword'dan hiçbir şey yerleşik olarak konmamıştır.
- Onun çalışmasını desteklemek için [e-sword.net](https://www.e-sword.net/support.html) adresine bakın.
