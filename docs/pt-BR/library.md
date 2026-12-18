<!-- source: library.md 2644b0a6e226 -->

# Biblioteca

<!-- mac -->
No Mac, o app lê Bíblias e livros de três lugares e nunca os altera:

| Pasta | O quê |
|---|---|
| `~/Library/Application Support/Two-edged Sword/Modules/` | Sua pasta de módulos: o que você copia para ela e os módulos que você cria |
| Dentro do app | Os módulos integrados (abaixo) |
| `~/Library/Containers/net.e-sword.e-Sword-X/Data/Library/Application Support/` | A biblioteca do e-Sword X, se você tem o e-Sword X |

- Quando mais de um lugar tem um módulo, é usado o primeiro desta lista, a não ser que você escolha a cópia do e-Sword X em **No e-Sword X também**.
- O e-Sword X não é necessário. Sem ele, essa pasta é ignorada.
- Para deixar a biblioteca do e-Sword X de fora, desative **Ler o e-Sword X** na tela Biblioteca.
<!-- /mac -->

<!-- windows -->
No Windows, o app lê Bíblias e livros de dois lugares e nunca os altera:

| Pasta | O quê |
|---|---|
| `%APPDATA%\Two-edged Sword\Modules` | Sua pasta de módulos: o que você copia para ela e os módulos que você cria |
| Dentro do app | Os módulos integrados (abaixo) |

Quando os dois têm um módulo, é usada a cópia da sua pasta de módulos.
<!-- /windows -->

<!-- github -->
**Conteúdo:** [A tela Biblioteca](#the-library-screen) · [Módulos integrados](#built-in-modules) · [Formatos](#formats) · [Adicionar módulos](#adding-modules) · [Criar módulos](#building-modules) · [Módulos gratuitos que valem a pena](#free-modules-worth-having) · [Obrigado ao e-Sword](#thanks-to-e-sword)
<!-- /github -->

## A tela Biblioteca

- Ela lista todos os módulos, com o tamanho e os recursos de cada um. O ⓘ ao lado de um mostra a descrição, os termos (domínio público, licença aberta, uso não comercial ou pessoal) e de que pasta ele veio. Os módulos que o app cria também têm um breve histórico do trabalho.
- **No seletor** escolhe quais Bíblias aparecem no menu da Bíblia. O menu as agrupa por idioma: primeiro o inglês, depois outros idiomas, depois os idiomas originais.
- Defina a Bíblia padrão e a ordem dos [comentários](app:library#commentaries) e dos [dicionários](app:library#dictionaries).
- **Reescanear** encontra módulos adicionados desde que o app foi aberto.
- **Mostrar no <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) ou <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->** abre a sua pasta de módulos.
<!-- mac -->
- **Ler o e-Sword X** ativa ou desativa a biblioteca do e-Sword X.
- [No e-Sword X também](app:library#copies) lista os módulos que tanto o app quanto o e-Sword X têm e qual cópia é lida para cada um. A cópia do próprio app é o padrão. O ⓘ ao lado de cada opção a explica.
<!-- /mac -->

## Módulos integrados

O app vem com estes, então funciona sem instalar mais nada. Todos são de domínio público, a não ser que a tabela diga o contrário. O ⓘ de cada módulo mostra os créditos.

| Módulo | Origem |
|---|---|
| King James Version (KJV), com as palavras de Cristo em vermelho | eBible.org e CrossWire |
| King James Version com números Strong's (KJV+) | eBible.org e CrossWire |
| Strong's Hebrew and Greek Dictionaries | Open Scriptures |
| King James Concordance (KJC) | Contada a partir da KJV+ |
| Treasury of Scripture Knowledge (TSK), as referências cruzadas | CrossWire |
| Matthew Henry's Commentary on the Whole Bible | CrossWire, a partir da Christian Classics Ethereal Library |
| Easton's Bible Dictionary | CrossWire, a partir da Christian Classics Ethereal Library |
| American Standard Version (ASV, 1901) | eBible.org |
| World English Bible (WEB), com as palavras de Cristo em vermelho | eBible.org |
| Young's Literal Translation (YLT) | eBible.org |
| Darby Translation (1890) | eBible.org |
| Webster's Bible (1833) | eBible.org |
| Revised Version (RV, 1885) | eBible.org |
| Weymouth New Testament (1912) | CrossWire |
| Septuaginta inglesa de Brenton (1844), com os Apócrifos | eBible.org |
| Septuaginta grega de Brenton (1844), com os Apócrifos | eBible.org |
| Bíblia de Tyndale (1526–1534) | CrossWire, a partir do Wikisource |
| Bíblia de Genebra (1599) | CrossWire |
| Bíblia Douay-Rheims (revisão de Challoner) | CrossWire |
| Vulgata latina (Clementina, 1592) | Clementine Vulgate Project |
| Novo Testamento da Peshitta siríaca (1905) | CrossWire |
| Traduções inglesas de Murdock e de Etheridge do Novo Testamento da Peshitta | CrossWire |
| Bíblia hebraica de Ginsburg (1894), e Ginsburg+ palavra por palavra | Projeto Ginsburg Hebrew Bible (Apache-2.0 e GPL-3.0); o inglês da Ginsburg+ vem da WLC+ |
| Miqra segundo a Massorá (MAM): o Antigo Testamento hebraico do Códice de Alepo, e MAM+ palavra por palavra | Wikisource hebraico (CC BY-SA); o inglês da MAM+ vem da WLC+ |
| Targum (aramaico): Onkelos sobre a Torá, Jônatas sobre os Profetas, os Targuns dos Escritos | Sefaria: o Onkelos do Torat Emet, as Mikraot Gedolot, o Crônicas do Wikisource |
| Targum Pseudo-Jônatas (aramaico) | Sefaria, a partir do Torat Emet |
| Targum Pseudo-Jônatas (inglês): a tradução de Etheridge (1862) | Sefaria; um versículo da sua Community Translation (CC0) |
| Targum+ e Ps-Jon+: o Targum aramaico e o Targum Pseudo-Jônatas palavra por palavra, com números Strong's e inglês. **Somente para uso não comercial** (CC BY-NC) | Inglês e números da WLC+ (STEPBible, CC BY) onde uma palavra corresponde ao hebraico; senão, do dicionário de Jastrow (digitalização do Sefaria, CC BY-NC) |
| LXX-Brenton+: a Septuaginta grega palavra por palavra, com os Apócrifos, números Strong's e inglês | GLAUx (CC BY-SA), STEPBible (CC BY) |
| Vulg-C+: a Vulgata Clementina palavra por palavra, com números Strong's e inglês. **Somente para uso não comercial** (CC BY-NC-SA) | O etiquetador do Stanza, treinado no treebank PROIEL (CC BY-NC-SA); Whitaker's WORDS; números da WLC+, da Byz+ e da LXX-Brenton+ |
| Peshitta+: a Peshitta siríaca palavra por palavra, com o inglês e os números Strong's tirados do grego | Byz+ e STEPBible (CC BY), traduções de Murdock e de Etheridge |
| NT grego: Texto Majoritário Bizantino (Byz, 2018) | Robinson e Pierpont |
| Byz+: o NT grego bizantino palavra por palavra | Robinson e Pierpont; inglês do STEPBible (CC BY) |
| O Códice de Leningrado de Westminster (WLC), o Antigo Testamento hebraico, e WLC+ palavra por palavra | Open Scriptures; o inglês da WLC+ vem do STEPBible (CC BY) |
| Webster's Bible com números Strong's (Webster+) | eBible.org; os números foram trazidos da KJV+ |
| Berean Standard Bible (BSB), com as palavras de Cristo em vermelho | berean.bible |
| Berean Standard Bible com números Strong's (BSB+) | berean.bible, a partir das suas tabelas de tradução |
| Jamieson, Fausset & Brown Commentary (JFB) | CrossWire, a partir da Christian Classics Ethereal Library |
| Adam Clarke's Commentary on the Bible | CrossWire, a partir do Wikisource |
| Barnes' Notes on the New Testament | CrossWire |
| Wesley's Explanatory Notes | CrossWire |
| Scofield Reference Notes (1917) | CrossWire, a partir do Wikisource |
| Keil & Delitzsch, Commentary on the Old Testament | CrossWire, a partir do Wikisource |
| Spurgeon's Treasury of David (os Salmos) | CrossWire, a partir do Spurgeon Archive |
| OpenBible.info Cross-References, as referências que os leitores votaram como úteis | OpenBible.info (CC BY) |
| Smith's Bible Dictionary | CrossWire |
| Nave's Topical Bible | CrossWire, a partir da Christian Classics Ethereal Library |
| International Standard Bible Encyclopedia (ISBE) | CrossWire |
| Torrey's Topical Textbook | CrossWire |
| Hitchcock's Bible Names | CrossWire, a partir da Christian Classics Ethereal Library |
| Bible Places: onde fica cada lugar e os versículos que o citam | OpenBible.info (CC BY) |
| Webster's Dictionary (1828) | CrossWire, edição de Akai Tsurugi (CC BY-SA) |
| Brown-Driver-Briggs Hebrew Lexicon (BDB), completo | Edição de Eliran Wong |
| Abbott-Smith's Manual Greek Lexicon | CrossWire |
| Spurgeon's Morning and Evening | CrossWire, a partir da Christian Classics Ethereal Library |
| Daily Light on the Daily Path | CrossWire |
| Bible Maps: quinze mapas, dos patriarcas, do Êxodo e das tribos, passando pelo reino de Davi, pelos reinos divididos e pelos impérios assírio, babilônico e persa, até a terra e o ministério de Jesus, as viagens de Paulo, as sete igrejas e o Império Romano, com plantas de Jerusalém no Antigo Testamento e no tempo de Jesus | Desenhados para o app, a partir do OpenBible.info (CC BY), do relevo da NASA e do USGS e do Natural Earth |
| As obras de Flávio Josefo (tradução de Whiston): a Vida, as Antiguidades, a Guerra dos Judeus, Contra Ápion | Christian Classics Ethereal Library |
| The Life and Times of Jesus the Messiah, de Edersheim | Christian Classics Ethereal Library |
| Fox's Book of Martyrs (edição de Forbush, 1926) | Project Gutenberg |
| The Pilgrim's Progress, de Bunyan, as duas partes | Christian Classics Ethereal Library |
| The Practice of the Presence of God, do Irmão Lourenço | Christian Classics Ethereal Library |
| De Clarence Larkin: Dispensational Truth (1920), The Book of Revelation (1919), The Book of Daniel (1929), The Second Coming of Christ (1918), The Spirit World (1921) e Rightly Dividing the Word (1921), com os gráficos como imagens | As digitalizações dos livros impressos feitas pelo Internet Archive |
| E. M. Bounds sobre a oração: Power Through Prayer, Purpose in Prayer, Prayer and Praying Men, The Reality, The Essentials, The Necessity e The Weapon of Prayer | Christian Classics Ethereal Library |
| In His Steps, de Sheldon (1896) | Christian Classics Ethereal Library |
| Systematic Theology, de Strong (1907), os três volumes | Project Gutenberg |

<!-- mac -->
Se o e-Sword X também tiver um destes, você pode ler a cópia dele: escolha **e-Sword X** ao lado do módulo em [No e-Sword X também](app:library#copies), na tela Biblioteca. Essa lista só aparece enquanto **Ler o e-Sword X** estiver ativado.
<!-- /mac -->

## Formatos

O app lê os formatos do e-Sword X para Mac:

| Extensão | O quê |
|---|---|
| `.bbli` | Bíblias |
| `.cmti` | Comentários |
| `.dcti` | Dicionários |
| `.lexi` | Léxicos |
| `.refi` | Livros de referência, mapas e linhas do tempo |
| `.devi` | Devocionais |

A tela Biblioteca dá a mapas e linhas do tempo um cartão próprio, e também aos tratados do Talmude.

Ele não lê os formatos do e-Sword para Windows (`.bblx`, `.cmtx` etc.), EPUB nem módulos SWORD. Quando um módulo existe nos dois formatos, pegue o do Mac, inclusive no Windows: o e-Sword para Windows criptografa o texto dos módulos, então o app não consegue lê-lo.

## Adicionar módulos

<!-- mac -->
- **Do e-Sword**: baixe-os na janela Download do e-Sword X. Eles vão para a biblioteca dele, que o app lê.
<!-- /mac -->
- **De outros lugares**: copie o arquivo para a sua pasta de módulos (não para uma subpasta). **Mostrar no <!-- mac -->Finder<!-- /mac --><!-- github --> (Mac) ou <!-- /github --><!-- windows -->File Explorer<!-- /windows --><!-- github --> (Windows)<!-- /github -->**, na tela Biblioteca, a abre.

Depois pressione **Reescanear**.

Em um celular ou tablet, abra ☰ › Biblioteca:

- **Para baixar** lista mais módulos: toque no botão de download ao lado de um.
- **Adicionar de Arquivos** adiciona um arquivo de módulo que você tem no aparelho.
- A lixeira ao lado de um módulo que você baixou ou adicionou o remove.

## Criar módulos

Alguns textos não estão entre os downloads do e-Sword. Scripts no código-fonte do app (não no próprio app) os criam a partir de fontes gratuitas. Eles precisam do Python 3, no Mac ou no Windows. Coloque um módulo criado na sua pasta de módulos e ele aparece depois de **Reescanear**. Os versículos deles são numerados como os da KJV, então ficam alinhados ao lado dela em Comparar.

| Texto | Origem |
|---|---|
| Targum (inglês), o Talmude Babilônico. O Targum aramaico e o Pseudo-Jônatas já vêm integrados; crie-os só se quiser o texto mesclado do Sefaria | Sefaria |
| Novo Testamento grego de Beza (1598), e Beza 1598+ palavra por palavra | textus-receptus.com, STEPBible |
| Latin+, a Vulgata de Jerônimo palavra por palavra, com números Strong's (precisa da Latin Vulgate do e-Sword) | Stanza, Whitaker's WORDS, STEPBible |
| Targum+ e Ps-Jon+, palavra por palavra. Os dois já vêm integrados; crie-os só se quiser tirá-los do texto mesclado do Sefaria | Sefaria, Jastrow |
| Peshitta SEDRA: a Peshitta palavra por palavra, com as glosas siríacas e a gramática do SEDRA | ETCBC, SEDRA |
| O Novo Testamento de Reims (1582), lido do livro digitalizado | Internet Archive |
| O Textus Receptus de Stephanus (1550), TR 1550+ palavra por palavra, e a Modern King James Version de Green no texto de 1993, como MKJV 1993 (a MKJV do e-Sword é a revisão dele de 1998); cada uma tem a própria lista de diferenças em relação à KJV | CrossWire, STEPBible |

Todos são de domínio público ou têm licença aberta, exceto algumas traduções do Sefaria, as glosas do SEDRA, o dicionário de Jastrow e o Textus Receptus, que são só para uso não comercial, e a Modern King James Version, que é protegida por direitos autorais. O estudo pessoal é permitido.

## Módulos gratuitos que valem a pena

Estes são de domínio público. Os marcados com e-Sword vêm da janela Download do e-Sword X; os outros estão no [Bible Support](https://www.biblesupport.com) (cadastro gratuito).

**Bíblias**

- Greek NT INT+ (e-Sword): a melhor ferramenta para ver o grego por trás da KJV e das versões modernas.
- Greek NT TR+ e WH+ (e-Sword): mais dois textos gregos com números Strong's e gramática.
- Greek OT+ e Hebrew OT+ (e-Sword): o Antigo Testamento em grego e em hebraico, com números Strong's.

**Comentários**

- Vincent's Word Studies (e-Sword): notas sobre as palavras gregas, versículo por versículo. O Robertson's Word Pictures (e-Sword) é parecido, mas não é todo de domínio público: os dois últimos volumes estão protegidos por direitos autorais nos EUA até 2028 e 2029.
- A Cambridge Bible, a Companion Bible de Bullinger e as Expositions de MacLaren (e-Sword); Lange e Meyer (Bible Support).

**Livros e devocionais**

- Os Pais Antenicenos (Ante-Nicene Fathers), as Institutas de Calvino e a History of the Christian Church de Schaff (e-Sword).
- O Faith's Checkbook de Spurgeon e os sermões dele (Bible Support).

- Baixe cada módulo você mesmo: os módulos do e-Sword não podem ser repassados, então não copie os de outra pessoa.
- Para obras protegidas por direitos autorais, como traduções e comentários modernos, a [eStudySource](https://estudysource.com/) vende módulos licenciados e de alta qualidade.
- Um livro que só existe em EPUB ou em texto simples precisa primeiro ser convertido para `.refi`.

## Obrigado ao e-Sword

Rick Meyers distribui o e-Sword gratuitamente desde 2000, e ele colocou a Palavra de Deus, com uma vida inteira de comentários, dicionários e léxicos, nas mãos de milhões de pessoas. Este app lê os formatos do e-Sword X e, se você tiver o e-Sword X, a biblioteca dele. Ele deve isso ao trabalho de Rick. Obrigado, Rick.

- O e-Sword é gratuito, mas não cabe a nós compartilhá-lo. A licença dele não permite repassar os módulos, então o app nunca os copia, e nada do e-Sword vem embutido nele.
- Para apoiar o trabalho dele, visite [e-sword.net](https://www.e-sword.net/support.html).
