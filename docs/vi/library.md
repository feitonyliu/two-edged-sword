<!-- source: library.md 2644b0a6e226 -->

# Thư viện

<!-- mac -->
Trên máy Mac, ứng dụng đọc Kinh Thánh và sách từ ba nơi, và không bao giờ thay đổi chúng:

| Thư mục | Nội dung |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | Thư mục mô-đun của bạn: những gì bạn sao chép vào, và các mô-đun bạn tự tạo |
| Bên trong ứng dụng | Các mô-đun tích hợp (bên dưới) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | Thư viện của e-Sword X, nếu bạn có e-Sword X |

- Khi có nhiều nơi cùng có một mô-đun, nơi đứng đầu trong danh sách này được dùng, trừ khi bạn chọn bản của e-Sword X trong **Cả trong e-Sword X**.
- Không cần có e-Sword X. Nếu không có, thư mục đó sẽ được bỏ qua.
- Để không dùng thư viện của e-Sword X, hãy tắt **Đọc bằng e-Sword X** trên màn hình Thư viện.
<!-- /mac -->

<!-- windows -->
Trên Windows, ứng dụng đọc Kinh Thánh và sách từ hai nơi, và không bao giờ thay đổi chúng:

| Thư mục | Nội dung |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | Thư mục mô-đun của bạn: những gì bạn sao chép vào, và các mô-đun bạn tự tạo |
| Bên trong ứng dụng | Các mô-đun tích hợp (bên dưới) |

Khi cả hai nơi cùng có một mô-đun, bản trong thư mục mô-đun của bạn được dùng.
<!-- /windows -->

<!-- github -->
**Mục lục:** [Màn hình Thư viện](#the-library-screen) · [Các mô-đun tích hợp](#built-in-modules) · [Định dạng](#formats) · [Thêm mô-đun](#adding-modules) · [Tạo mô-đun](#building-modules) · [Các mô-đun miễn phí đáng có](#free-modules-worth-having) · [Cảm ơn e-Sword](#thanks-to-e-sword)
<!-- /github -->

## Màn hình Thư viện

- Màn hình liệt kê mọi mô-đun, kèm dung lượng và tính năng. Nút ⓘ bên cạnh một mô-đun cho biết mô tả, điều khoản (phạm vi công cộng, giấy phép mở, phi thương mại hoặc dùng cá nhân) và thư mục chứa nó. Các mô-đun do ứng dụng tạo còn có một đoạn ngắn về lịch sử của tác phẩm.
- **Trong ô chọn** chọn những bản Kinh Thánh nào xuất hiện trong menu Kinh Thánh. Menu nhóm chúng theo ngôn ngữ: tiếng Anh trước, rồi các ngôn ngữ khác, rồi các nguyên ngữ.
- Đặt bản Kinh Thánh mặc định, và thứ tự của [các sách chú giải](app:library#commentaries) và [các từ điển](app:library#dictionaries).
- **Quét lại** nhận các mô-đun được thêm vào sau khi ứng dụng khởi động.
- **Hiển thị trong <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) hoặc <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** mở thư mục mô-đun của bạn.
<!-- mac -->
- **Đọc bằng e-Sword X** bật hoặc tắt thư viện của e-Sword X.
- [Cả trong e-Sword X](app:library#copies) liệt kê các mô-đun mà cả ứng dụng và e-Sword X đều có, và bản nào được đọc cho mỗi mô-đun. Bản của chính ứng dụng là mặc định. Nút ⓘ bên cạnh mỗi lựa chọn giải thích lựa chọn đó.
<!-- /mac -->

## Các mô-đun tích hợp

Ứng dụng đi kèm các mô-đun sau, nên dùng được ngay mà không cần cài thêm gì. Tất cả đều thuộc phạm vi công cộng, trừ khi bảng ghi khác. Nút ⓘ của mỗi mô-đun cho biết phần ghi công của nó.

| Mô-đun | Nguồn |
|---|---|
| King James Version (KJV), lời của Đấng Christ bằng chữ đỏ | eBible.org và CrossWire |
| King James Version có số Strong's (KJV+) | eBible.org và CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | Đếm từ KJV+ |
| Treasury of Scripture Knowledge (TSK), các tham chiếu chéo | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, từ Christian Classics Ethereal Library |
| Easton's Bible Dictionary | CrossWire, từ Christian Classics Ethereal Library |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), lời của Đấng Christ bằng chữ đỏ | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Brenton's English Septuagint (1844), có Ngụy Kinh | eBible.org |
| Brenton's Greek Septuagint (1844), có Ngụy Kinh | eBible.org |
| Tyndale's Bible (1526–1534) | CrossWire, từ Wikisource |
| Geneva Bible (1599) | CrossWire |
| Douay-Rheims Bible (bản hiệu đính của Challoner) | CrossWire |
| Latin Vulgate (Clementine, 1592) | Clementine Vulgate Project |
| Syriac Peshitta New Testament (1905) | CrossWire |
| Các bản dịch tiếng Anh của Murdock và Etheridge cho Tân Ước Peshitta | CrossWire |
| Ginsburg's Hebrew Bible (1894), và Ginsburg+ từng chữ | Dự án Ginsburg Hebrew Bible (Apache-2.0 và GPL-3.0); phần tiếng Anh của Ginsburg+ lấy từ WLC+ |
| Miqra according to the Masorah (MAM): Cựu Ước tiếng Hê-bơ-rơ của Aleppo Codex, và MAM+ từng chữ | Hebrew Wikisource (CC BY-SA); phần tiếng Anh của MAM+ lấy từ WLC+ |
| Targum (tiếng A-ram): Onkelos cho Torah, Jonathan cho các sách Tiên Tri, các bản Targum của các sách Văn Thơ | Sefaria: Onkelos của Torat Emet, Mikraot Gedolot, sách Sử Ký của Wikisource |
| Targum Pseudo-Jonathan (tiếng A-ram) | Sefaria, từ Torat Emet |
| Targum Pseudo-Jonathan (tiếng Anh): bản dịch của Etheridge (1862) | Sefaria; một câu từ Community Translation của Sefaria (CC0) |
| Targum+ và Ps-Jon+: Targum tiếng A-ram và Targum Pseudo-Jonathan từng chữ, có số Strong's và tiếng Anh. **Chỉ dùng phi thương mại** (CC BY-NC) | Tiếng Anh và số lấy từ WLC+ (STEPBible, CC BY) ở chỗ một từ khớp với tiếng Hê-bơ-rơ, nếu không thì từ từ điển Jastrow (bản số hóa của Sefaria, CC BY-NC) |
| LXX-Brenton+: bản Bảy Mươi tiếng Hy Lạp từng chữ, có Ngụy Kinh, số Strong's và tiếng Anh | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: bản Clementine Vulgate từng chữ, có số Strong's và tiếng Anh. **Chỉ dùng phi thương mại** (CC BY-NC-SA) | Bộ gắn nhãn của Stanza, được huấn luyện trên PROIEL treebank (CC BY-NC-SA); Whitaker's WORDS; số lấy từ WLC+, Byz+ và LXX-Brenton+ |
| Peshitta+: bản Peshitta tiếng Syriac từng chữ, phần tiếng Anh và số Strong's lấy từ bản tiếng Hy Lạp | Byz+ và STEPBible (CC BY), các bản dịch của Murdock và Etheridge |
| Greek NT: Byzantine Majority Text (Byz, 2018) | Robinson và Pierpont |
| Byz+: Tân Ước tiếng Hy Lạp Byzantine từng chữ | Robinson và Pierpont; tiếng Anh từ STEPBible (CC BY) |
| The Westminster Leningrad Codex (WLC), Cựu Ước tiếng Hê-bơ-rơ, và WLC+ từng chữ | Open Scriptures; phần tiếng Anh của WLC+ từ STEPBible (CC BY) |
| Webster's Bible có số Strong's (Webster+) | eBible.org; số được chuyển sang từ KJV+ |
| Berean Standard Bible (BSB), lời của Đấng Christ bằng chữ đỏ | berean.bible |
| Berean Standard Bible có số Strong's (BSB+) | berean.bible, từ các bảng dịch của bản này |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, từ Christian Classics Ethereal Library |
| Adam Clarke's Commentary on the Bible | CrossWire, từ Wikisource |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, từ Wikisource |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, từ Wikisource |
| Spurgeon's Treasury of David (sách Thi Thiên) | CrossWire, từ Spurgeon Archive |
| OpenBible.info Cross-References, những liên kết được người đọc bình chọn là hữu ích | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, từ Christian Classics Ethereal Library |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, từ Christian Classics Ethereal Library |
| Bible Places: vị trí của mỗi địa danh, và các câu nhắc đến nó | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, ấn bản của Akai Tsurugi (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), bản đầy đủ | Ấn bản của Eliran Wong |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, từ Christian Classics Ethereal Library |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: mười lăm bản đồ, từ các tộc trưởng, cuộc Xuất Ê-díp-tô và các chi phái, qua vương quốc của Đa-vít, hai vương quốc chia đôi và các đế quốc A-si-ri, Ba-by-lôn và Ba Tư, đến xứ sở và chức vụ của Chúa Giê-xu, các hành trình của Phao-lô, bảy hội thánh và Đế quốc La Mã, cùng sơ đồ thành Giê-ru-sa-lem thời Cựu Ước và thời Chúa Giê-xu | Vẽ cho ứng dụng, từ OpenBible.info (CC BY), địa hình của NASA và USGS, và Natural Earth |
| The Works of Flavius Josephus (bản dịch của Whiston): Life, Antiquities, Wars of the Jews, Against Apion | Christian Classics Ethereal Library |
| The Life and Times of Jesus the Messiah của Edersheim | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (ấn bản của Forbush, 1926) | Project Gutenberg |
| The Pilgrim's Progress của Bunyan, cả hai phần | Christian Classics Ethereal Library |
| The Practice of the Presence of God của Brother Lawrence | Christian Classics Ethereal Library |
| Của Clarence Larkin: Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) và Rightly Dividing the Word (1921), kèm các biểu đồ dưới dạng hình ảnh | Bản quét sách in của Internet Archive |
| E. M. Bounds về sự cầu nguyện: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity và The Weapon of Prayer | Christian Classics Ethereal Library |
| In His Steps của Sheldon (1896) | Christian Classics Ethereal Library |
| Strong's Systematic Theology (1907), cả ba tập | Project Gutenberg |

<!-- mac -->
Nếu e-Sword X cũng có một trong các mô-đun này, bạn có thể đọc bản của e-Sword X thay vào đó: chọn **e-Sword X** bên cạnh mô-đun đó trong [Cả trong e-Sword X](app:library#copies) trên màn hình Thư viện. Danh sách đó chỉ hiện khi **Đọc bằng e-Sword X** đang bật.
<!-- /mac -->

## Định dạng

Ứng dụng đọc các định dạng Mac của e-Sword X:

| Phần mở rộng | Nội dung |
|---|---|
| `.bbli` | Kinh Thánh |
| `.cmti` | Sách chú giải |
| `.dcti` | Từ điển |
| `.lexi` | Từ điển nguyên ngữ |
| `.refi` | Sách tham khảo, bản đồ và niên biểu |
| `.devi` | Bài suy nguyện |

Màn hình Thư viện dành cho bản đồ và niên biểu một thẻ riêng, và cả các luận khảo của Talmud cũng vậy.

Ứng dụng không đọc các định dạng của e-Sword cho Windows (`.bblx`, `.cmtx` và các định dạng tương tự), EPUB hoặc mô-đun SWORD. Khi một mô-đun có cả hai định dạng, hãy lấy bản Mac, kể cả trên Windows: e-Sword cho Windows mã hóa văn bản của các mô-đun, nên ứng dụng không đọc được.

## Thêm mô-đun

<!-- mac -->
- **Từ e-Sword**: tải về trong cửa sổ Download của e-Sword X. Chúng được đưa vào thư viện của e-Sword X, nơi ứng dụng đọc.
<!-- /mac -->
- **Từ nơi khác**: sao chép tệp vào thư mục mô-đun của bạn (không phải thư mục con). **Hiển thị trong <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) hoặc <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** trên màn hình Thư viện sẽ mở thư mục đó.

Sau đó nhấn **Quét lại**.

Trên điện thoại hoặc máy tính bảng, mở ☰ › Library:

- **To download** liệt kê thêm các mô-đun: chạm vào nút tải về bên cạnh một mô-đun.
- **Add from Files** thêm một tệp mô-đun bạn có trên thiết bị.
- Biểu tượng thùng rác bên cạnh một mô-đun bạn đã tải về hoặc đã thêm sẽ xóa mô-đun đó.

## Tạo mô-đun

Một số văn bản không có sẵn để tải từ e-Sword. Các script trong mã nguồn của ứng dụng (không có trong bản thân ứng dụng) tạo chúng từ các nguồn miễn phí. Các script cần Python 3, trên máy Mac hoặc Windows. Đặt mô-đun đã tạo vào thư mục mô-đun của bạn và nó sẽ hiện sau khi **Quét lại**. Các câu của chúng được đánh số như bản KJV, nên chúng thẳng hàng bên cạnh bản KJV trong So sánh.

| Văn bản | Nguồn |
|---|---|
| Targum (tiếng Anh), Talmud Ba-by-lôn. Targum tiếng A-ram và Pseudo-Jonathan đã được tích hợp sẵn; chỉ tạo chúng nếu bạn muốn dùng văn bản gộp của Sefaria thay vào đó | Sefaria |
| Tân Ước tiếng Hy Lạp của Beza (1598), và Beza 1598+ từng chữ | textus-receptus.com, STEPBible |
| Latin+, bản Vulgate của Jerome từng chữ, có số Strong's (cần bản Latin Vulgate của e-Sword) | Stanza, Whitaker's WORDS, STEPBible |
| Targum+ và Ps-Jon+, từng chữ. Cả hai đã được tích hợp sẵn; chỉ tạo chúng nếu bạn muốn lấy từ văn bản gộp của Sefaria thay vào đó | Sefaria, Jastrow |
| Peshitta SEDRA: bản Peshitta từng chữ, có phần chú nghĩa tiếng Syriac và ngữ pháp của SEDRA | ETCBC, SEDRA |
| The Rheims New Testament (1582), đọc từ bản quét của sách | Internet Archive |
| Textus Receptus của Stephanus (1550), TR 1550+ từng chữ, và Modern King James Version của Green theo văn bản năm 1993, dưới tên MKJV 1993 (MKJV của e-Sword là bản hiệu đính năm 1998 của ông); mỗi bản có danh sách khác biệt riêng so với bản KJV | CrossWire, STEPBible |

Tất cả đều thuộc phạm vi công cộng hoặc có giấy phép mở, ngoại trừ một số bản dịch của Sefaria, phần chú nghĩa của SEDRA, từ điển Jastrow và Textus Receptus, chỉ được dùng phi thương mại, và Modern King James Version, vẫn còn bản quyền. Dùng để học tập cá nhân thì không sao.

## Các mô-đun miễn phí đáng có

Các mô-đun này thuộc phạm vi công cộng. Những mô-đun ghi e-Sword lấy từ cửa sổ Download của e-Sword X; số còn lại có trên [Bible Support](https://www.biblesupport.com) (đăng nhập miễn phí).

**Các bản Kinh Thánh**

- Greek NT INT+ (e-Sword): công cụ tốt nhất để xem tiếng Hy Lạp đằng sau bản KJV và các bản dịch hiện đại.
- Greek NT TR+ và WH+ (e-Sword): thêm hai văn bản tiếng Hy Lạp có số Strong's và ngữ pháp.
- Greek OT+ và Hebrew OT+ (e-Sword): Cựu Ước bằng tiếng Hy Lạp và Hê-bơ-rơ, có số Strong's.

**Các sách chú giải**

- Vincent's Word Studies (e-Sword): ghi chú về các từ tiếng Hy Lạp, từng câu một. Robertson's Word Pictures (e-Sword) cũng tương tự, nhưng không hoàn toàn thuộc phạm vi công cộng: hai tập cuối vẫn còn bản quyền tại Hoa Kỳ cho đến năm 2028 và 2029.
- The Cambridge Bible, Companion Bible của Bullinger và Expositions của MacLaren (e-Sword); Lange và Meyer (Bible Support).

**Sách và bài suy nguyện**

- The Ante-Nicene Fathers, Institutes của Calvin và History of the Christian Church của Schaff (e-Sword).
- Faith's Checkbook của Spurgeon và các bài giảng của ông (Bible Support).

- Hãy tự tải về từng mô-đun: không được chuyển các mô-đun của e-Sword cho người khác, nên đừng sao chép mô-đun của người khác.
- Với các tác phẩm có bản quyền, như các bản dịch và sách chú giải hiện đại, [eStudySource](https://estudysource.com/) bán các mô-đun có giấy phép, chất lượng cao.
- Một cuốn sách chỉ có dưới dạng EPUB hoặc văn bản thuần phải được chuyển sang `.refi` trước.

## Cảm ơn e-Sword

Rick Meyers đã tặng miễn phí e-Sword từ năm 2000, và phần mềm này đã đặt Lời Đức Chúa Trời, cùng với kho sách chú giải, từ điển và từ điển nguyên ngữ của cả một đời người, vào tay hàng triệu người. Ứng dụng này đọc các định dạng của e-Sword X và, nếu bạn có e-Sword X, thư viện của nó. Ứng dụng có được điều đó là nhờ công sức của ông. Cảm ơn ông, Rick.

- e-Sword miễn phí, nhưng không phải của chúng tôi để chia sẻ. Giấy phép của e-Sword không cho phép chuyển các mô-đun cho người khác, nên ứng dụng không bao giờ sao chép chúng, và không có gì từ e-Sword được tích hợp vào ứng dụng.
- Để ủng hộ công việc của ông, xem [e-sword.net](https://www.e-sword.net/support.html).
